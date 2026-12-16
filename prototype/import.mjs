import { DatabaseSync } from 'node:sqlite'
import { createReadStream, mkdirSync, renameSync, unlinkSync } from 'node:fs'
import { createGunzip } from 'node:zlib'
import { createInterface } from 'node:readline'
import { pipeline } from 'node:stream/promises'

const headers = { 'User-Agent': 'MTGInventoryPrototype/0.1', Accept: 'application/json' }
async function download(url) {
  const response = await fetch(url, { headers })
  if (!response.ok) throw new Error(url + ' returned HTTP ' + response.status)
  return response
}

const file = process.argv[2]
const source = file ? { updated_at: process.argv[3] ?? 'local file' }
  : await (await download('https://api.scryfall.com/bulk-data/all-cards')).json()
const input = file ? createReadStream(file) : (await download(source.jsonl_download_uri)).body
mkdirSync('.catalog', { recursive: true })
const temp = '.catalog/' + process.pid + '.tmp'
const db = new DatabaseSync(temp)
let count = 0

function reduceFace(face) {
  return { name: face.name, printed_name: face.printed_name, image: face.image_uris?.normal }
}

try {
  db.exec(`
    PRAGMA journal_mode=OFF;
    BEGIN;
    CREATE TABLE cards (id INTEGER PRIMARY KEY, code TEXT, number TEXT, lang TEXT, data TEXT);
    CREATE TABLE titles (title TEXT, card INTEGER);
    CREATE TABLE info (total INTEGER, updated TEXT);
  `)
  const insert = db.prepare('INSERT INTO cards VALUES (?, ?, ?, ?, ?)')
  const index = db.prepare('INSERT INTO titles VALUES (?, ?)')
  await pipeline(input, createGunzip(), async stream => {
    for await (const line of createInterface({ input: stream, crlfDelay: Infinity })) {
      if (!line.trim()) continue
      const card = JSON.parse(line)
      if (!card.games.includes('paper') || card.layout === 'art_series') continue
      const { id, set, collector_number, lang } = card
      const faces = card.card_faces?.map(reduceFace)
      const row = { id, set, collector_number, lang, ...reduceFace(card), faces }
      insert.run(++count, set, collector_number.toLowerCase(), lang, JSON.stringify(row))
      const names = [row, ...faces ?? []].flatMap(face => [face.name, face.printed_name])
      for (const name of new Set(names.filter(Boolean).map(n => n.trim().toLowerCase()))) {
        index.run(name, count)
      }
    }
  })
  if (!count) throw new Error('Empty paper catalog')
  db.exec(`
    CREATE INDEX by_title ON titles(title, card);
    CREATE INDEX by_set ON cards(code, number, lang);
    COMMIT;
  `)
  db.prepare('INSERT INTO info VALUES (?, ?)').run(count, source.updated_at)
  db.close()
  renameSync(temp, '.catalog/cards.sqlite')
  console.log(count, 'paper records indexed for', source.updated_at)
} catch (error) {
  if (db.isOpen) db.close()
  unlinkSync(temp)
  throw error
}

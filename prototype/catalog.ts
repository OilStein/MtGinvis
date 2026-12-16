import { existsSync } from 'node:fs'
import { DatabaseSync } from 'node:sqlite'
import type { Connect } from 'vite'

export function catalog(server: { middlewares: Connect.Server }) {
  const path = '.catalog/cards.sqlite'
  const db = existsSync(path)
    ? new DatabaseSync(path, { readOnly: true }) : null
  server.middlewares.use('/catalog', (request, response) => {
    response.setHeader('Content-Type', 'application/json')
    response.setHeader('Cache-Control', 'no-store')
    const params = new URL(request.url!, 'http://localhost').searchParams
    if (!db || params.has('info')) {
      response.end(JSON.stringify(db?.prepare('SELECT * FROM info').get() ?? null))
      return
    }
    const get = (key: string) => params.get(key)?.trim().toLowerCase() ?? ''
    const title = get('title')
    const values: (string | number)[] = []
    const clauses: string[] = []
    if (title) {
      clauses.push(params.has('exact') ? 'title = ?' : 'title >= ? AND title < ?')
      values.push(title)
      if (!params.has('exact')) values.push(title + '\u{10ffff}')
    }
    for (const column of ['code', 'number', 'lang']) {
      if (get(column)) {
        clauses.push(column + ' = ?')
        values.push(get(column))
      }
    }
    if (!title && !get('code')) return response.end('[]')
    const query = 'SELECT DISTINCT cards.id, data FROM cards ' +
      (title ? 'JOIN titles ON cards.id = titles.card ' : '') +
      'WHERE ' + clauses.join(' AND ') +
      (params.has('exact') ? '' : ' ORDER BY cards.id LIMIT 41 OFFSET ?')
    if (!params.has('exact')) values.push(Math.max(0, Number.parseInt(get('offset')) || 0))
    const rows = db.prepare(query).all(...values)
    response.end('[' + rows.map(row => row.data).join(',') + ']')
  })
}

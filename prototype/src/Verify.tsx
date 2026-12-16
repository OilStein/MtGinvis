import { useEffect, useState } from 'react'
import { details, query } from './catalog'
import type { Printing } from './matcher'

export function Verify({ candidate, save }: { candidate: Printing | null; save: (card: Printing) => void }) {
  const [search, setSearch] = useState(!candidate)
  const [fields, setFields] = useState({ title: '', code: '', number: '', lang: '' })
  const [offset, setOffset] = useState(0)
  const [rows, setRows] = useState<Printing[]>([])
  const [message, setMessage] = useState('')
  useEffect(() => {
    setRows([])
    if (!fields.title.trim() && !fields.code.trim()) {
      setMessage('Enter the start of a name or an exact set code.')
      return
    }
    const controller = new AbortController()
    setMessage('Searching…')
    const timer = setTimeout(async () => {
      try {
        const results = await query<Printing[]>({ ...fields, offset: String(offset) }, controller.signal)
        if (!controller.signal.aborted) {
          setMessage(results.length ? '' : 'No matches. Check the spelling or remove a filter.')
          setRows(results)
        }
      } catch {
        if (!controller.signal.aborted) setMessage('Catalog unavailable. Check the local server and retry.')
      }
    }, 200)
    return () => { clearTimeout(timer); controller.abort() }
  }, [fields, offset])

  return <section className="panel">
    <h2>Verify this scan</h2>
    <p className="muted">Compare the name, set, number and language with the physical card.</p>
    {candidate && <>
      <button className="primary" onClick={() => save(candidate)}>Correct</button>
      <button className="secondary mt-2 w-full" onClick={() => setSearch(!search)}>
        {search ? 'Hide search' : 'Wrong card or printing · Search'}
      </button>
    </>}
    {search && <>
      <div className="mt-3 grid grid-cols-3 gap-2">
        {(['title', 'code', 'number', 'lang'] as const).map((field, i) => {
          const label = ['Name or face', 'Set code', 'Number', 'Language'][i]
          return <input key={field} aria-label={label} placeholder={label} autoComplete="off"
            className={'min-w-0 rounded-lg bg-zinc-900 p-3 ' + (i ? '' : 'col-span-3')}
            value={fields[field]} onChange={event => {
              setFields({ ...fields, [field]: event.target.value })
              setOffset(0)
            }}/>
        })}
      </div>
      <p className="muted">{message || 'Select the actual printing to save your answer.'}</p>
      <div key={offset} className="max-h-60 overflow-y-auto">
        {rows.slice(0, 40).map(card =>
          <button key={card.id} className="secondary mt-2 w-full flex-col !gap-0 py-2" onClick={() => save(card)}>
            {card.printed_name ?? card.name}
            <span className="muted">{details(card)}</span>
          </button>)}
      </div>
      <div className="mt-2 flex justify-between">
        {offset > 0 && <button className="secondary" onClick={() => setOffset(offset - 40)}>Previous</button>}
        {rows.length > 40 && <button className="secondary" onClick={() => setOffset(offset + 40)}>Next</button>}
      </div>
      <details className="mt-3 text-sm">
        <summary className="cursor-pointer">Printing missing from search?</summary>
        <p className="muted">Fill all four fields above with the full English name, set code, collector number and language. Check the physical copy before saving.</p>
        <button className="secondary mt-2" disabled={!Object.values(fields).every(value => value.trim())}
          onClick={() => save({ name: fields.title.trim(), set: fields.code.trim().toLowerCase(),
            collector_number: fields.number.trim(), lang: fields.lang.trim().toLowerCase() })}>
          Save manual answer
        </button>
      </details>
    </>}
  </section>
}

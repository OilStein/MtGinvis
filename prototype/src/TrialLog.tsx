import { Download, NotebookText, Trash2 } from 'lucide-react'
import { useState } from 'react'
import { summarize, type Attempt } from './trial'

const key = 'mtg-ocr-trial-v1'

export function useTrialLog() {
  const [log, setLog] = useState<{ attempts: Attempt[], temporary: boolean }>(() => {
    try {
      return { attempts: JSON.parse(localStorage.getItem(key) ?? '[]'), temporary: false }
    } catch {
      return { attempts: [], temporary: true }
    }
  })

  function save(attempts: Attempt[]) {
    try {
      localStorage.setItem(key, JSON.stringify(attempts))
      setLog({ attempts, temporary: false })
    } catch {
      setLog({ attempts, temporary: true })
    }
  }

  function verify(expected: NonNullable<Attempt['expected']>) {
    const last = log.attempts.at(-1)
    if (!last || last.expected) return
    save([...log.attempts.slice(0, -1), { ...last, expected }])
  }

  return { ...log, verify, append: (attempt: Attempt) => save([...log.attempts, attempt]), clear: () => save([]) }
}

export function TrialLog({ attempts, temporary, clear }: ReturnType<typeof useTrialLog>) {
  const stats = summarize(attempts)
  function download() {
    const link = document.createElement('a')
    link.href = URL.createObjectURL(new Blob([JSON.stringify(attempts, null, 2)], { type: 'application/json' }))
    link.download = 'mtg-trial.json'
    link.click()
    setTimeout(() => URL.revokeObjectURL(link.href), 1000)
  }

  return <section className="panel flex flex-wrap items-center gap-3">
    <NotebookText size={20} />
    <h2>Trial log</h2>
    <span className="muted">{attempts.length} {attempts.length === 1 ? 'attempt' : 'attempts'}</span>
    <div className="ml-auto flex gap-2">
      <button className="secondary" disabled={!attempts.length} onClick={download}>
        <Download size={17} /> Export JSON
      </button>
      {attempts.length > 0 && <button className="secondary" aria-label="Clear trial log"
        onClick={() => { if (confirm('Delete all saved trial attempts on this device?')) clear() }}>
        <Trash2 size={16} />
      </button>}
    </div>
    {attempts.length > 0 && <div className="grid w-full grid-cols-2 gap-3 text-sm sm:grid-cols-4">
      <strong>{stats.verified} / 100 verified</strong>
      <span>Names {stats.names}/{stats.verified}</span>
      <span>Printings {stats.printings}/{stats.verified}</span>
      <span className={stats.wrongAccepted ? 'text-orange-300' : ''}>Wrong accepts {stats.wrongAccepted}</span>
      <span>Review {stats.referrals}</span><span>Over 2 s {stats.slow}</span>
      <span>Mean {stats.average} ms</span><span>95th percentile {stats.p95} ms</span>
    </div>}
    {temporary && <p role="alert">Storage unavailable. Export before leaving this page.</p>}
  </section>
}

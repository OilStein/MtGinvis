import { useCallback, useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { Camera, CameraOff, CheckCircle2, Clock3, Focus, Play, ScanLine, ShieldCheck } from 'lucide-react'
import { snapshot, startCamera, stopCamera } from './camera'
import { readFrame, resetEngine } from './ocr'
import { drawSample, samples, type Sample } from './samples'
import { scan, type Attempt } from './trial'
import { TrialLog, useTrialLog } from './TrialLog'
import type { Printing } from './matcher'
import printings from './printings.json'
import './style.css'

function details(card: Printing) {
  return `${card.set.toUpperCase()} · #${card.collector_number} · ${card.lang.toUpperCase()}`
}

function Result({ attempt, busy }: { attempt?: Attempt; busy: boolean }) {
  const observed = attempt?.observed
  const state = observed?.state
  const card = observed?.candidate
  const labels: Record<Attempt['observed']['state'], string> = {
    accepted: 'Accepted', review: 'Needs review', unreadable: 'Unreadable · Needs review',
    timeout: 'Timed out · Needs review', error: 'OCR failed · Needs review',
  }
  return <section className="panel result" role="status" aria-live="polite">
    <div className="flex items-center justify-between">
      <h2>Scan result</h2>
      <span className="muted flex items-center gap-2"><Clock3 size={15}/>
        {attempt ? `${attempt.elapsedMs} ms` : '— ms'}
      </span>
    </div>
    {observed && state ? <>
      <div className={state === 'accepted' ? 'accepted' : 'review'}>
        {state === 'accepted' && <CheckCircle2 size={15}/>} {labels[state]}
      </div>
      <h3>{observed.name ?? 'No match'}</h3>
      <p className="muted">{card ? details(card) : state === 'error'
        ? 'Check the local OCR files and try again.' : observed.name
        ? 'Check the set, collector number and language.' : 'Check focus, glare and card alignment.'}</p>
      {attempt.expected && <p className="mt-3 text-sm">Logged against {attempt.expected.name} · {details(attempt.expected)}</p>}
    </> : <div className="placeholder">
      <Focus size={32} strokeWidth={1.5} />
      <p>{busy ? 'Reading the card on this device…' : 'Waiting for a scan'}</p>
    </div>}
  </section>
}

function Scanner() {
  const canvas = useRef<HTMLCanvasElement>(null)
  const video = useRef<HTMLVideoElement>(null)
  const [attempt, setAttempt] = useState<Attempt>()
  const [busy, setBusy] = useState(false)
  const [sample, setSample] = useState<Sample>('Clear')
  const [live, setLive] = useState(false)
  const [opening, setOpening] = useState(false)
  const [error, setError] = useState('')
  const [expectedIndex, setExpectedIndex] = useState('')
  const log = useTrialLog()

  useEffect(() => { drawSample(canvas.current!, sample) }, [sample])

  const closeCamera = useCallback(() => {
    stopCamera(video.current!)
    setLive(false)
    setExpectedIndex('')
  }, [])

  useEffect(() => {
    const preview = video.current!
    window.addEventListener('pagehide', closeCamera)
    return () => {
      window.removeEventListener('pagehide', closeCamera)
      stopCamera(preview)
    }
  }, [closeCamera])

  async function toggleCamera() {
    setError('')
    setAttempt(undefined)
    if (live) return closeCamera()
    setOpening(true)
    try {
      await startCamera(video.current!)
      setLive(true)
    } catch (failure) {
      setError((failure as Error).message)
    } finally {
      setOpening(false)
    }
  }

  async function capture() {
    setBusy(true)
    setAttempt(undefined)
    const expected = live && expectedIndex ? printings[Number(expectedIndex)] : null
    const result = await scan(expected, () => readFrame(live ? snapshot(video.current!) : canvas.current!))
    if (['timeout', 'error'].includes(result.observed.state)) resetEngine()
    if (expected) {
      log.append(result)
      setExpectedIndex('')
    }
    setAttempt(result)
    setBusy(false)
  }

  return <main className="mx-auto max-w-5xl px-4 sm:px-8">
    <header className="flex items-center justify-between gap-3">
      <div className="flex items-center gap-3 font-semibold"><ScanLine className="accent" size={28}/>MTG Inventory</div>
      <span className="muted flex items-center gap-2"><ShieldCheck size={17}/>On-device OCR</span>
    </header>
    <div className="heading flex flex-wrap items-center justify-between gap-3">
      <h1>Card scanner</h1>
      <button className="secondary" disabled={busy || opening} onClick={toggleCamera}>
        {live ? <CameraOff size={18}/> : <Camera size={18}/>}
        {opening ? 'Opening…' : live ? 'Stop camera' : 'Start camera'}
      </button>
    </div>
    {error && <p role="alert" className="mb-4">{error}</p>}
    <div className="grid gap-4 md:grid-cols-[1.14fr_1fr]">
      <section className="viewfinder">
        <span className="tag">{live ? 'Live camera' : 'Sample frame'}</span>
        <div className="frame">
          <video ref={video} muted playsInline hidden={!live && !opening} />
          <canvas width="750" height="1050" ref={canvas} hidden={live || opening}
            aria-label={`${sample} sample card`} />
        </div>
        {busy && <div className="scan-line" />}
      </section>
      <div className="flex min-w-0 flex-col gap-4">
        <section className="panel">
          {live ? <>
            <label htmlFor="expected">Expected printing</label>
            <p className="muted">Select a printing to log this scan. Fit the card edge to edge inside the guides.</p>
            <select id="expected" disabled={busy} value={expectedIndex} onChange={event => setExpectedIndex(event.target.value)}>
              <option value="">Practice only · skip logging</option>
              {printings.map((card, index) => <option key={index} value={index}>{card.name} · {details(card)}</option>)}
            </select>
          </> : <>
            <h2>Replay a sample</h2>
            <p className="muted">Try the scanner without a camera. Samples stay out of the trial log.</p>
            <div className="choices">
              {samples.map(item => <button key={item} disabled={busy || opening} aria-pressed={item === sample}
                onClick={() => { setSample(item); setAttempt(undefined) }}>{item}</button>)}
            </div>
          </>}
          <button className="primary" disabled={busy || opening} onClick={capture}>
            {live ? <ScanLine size={21}/> : <Play size={18} fill="currentColor"/>}
            {busy ? 'Scanning…' : live ? 'Scan card' : 'Run sample'}
          </button>
        </section>
        <Result attempt={attempt} busy={busy} />
      </div>
    </div>
    <fieldset className="mt-4" disabled={busy}><TrialLog {...log} /></fieldset>
    <footer className="muted">Recognition prototype · {printings.length} Scryfall records · Camera frames stay on your device</footer>
  </main>
}

createRoot(document.getElementById('root')!).render(<Scanner />)

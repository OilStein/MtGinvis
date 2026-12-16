import { match, type Match, type Printing } from './matcher'

type Evidence = { title: string; footer: string }

export type Attempt = {
  timestamp: string
  expected: Printing | null
  observed: Match | { state: 'timeout' | 'error'; name: null; candidate: null }
  elapsedMs: number
}

export async function scan(
  expected: Printing | null,
  read: () => Promise<Evidence>,
  timeoutMs = 15000,
): Promise<Attempt> {
  const started = performance.now()
  const timestamp = new Date().toISOString()
  const answer = expected && { ...expected }
  let timer: ReturnType<typeof setTimeout> | undefined
  const deadline = new Promise<null>(resolve => {
    timer = setTimeout(() => resolve(null), timeoutMs)
  })
  let observed: Attempt['observed']
  try {
    const evidence = await Promise.race([read(), deadline])
    observed = evidence
      ? match(evidence.title, evidence.footer)
      : { state: 'timeout', name: null, candidate: null }
  } catch {
    observed = { state: 'error', name: null, candidate: null }
  } finally {
    clearTimeout(timer)
  }
  return { timestamp, expected: answer, observed, elapsedMs: Math.round(performance.now() - started) }
}

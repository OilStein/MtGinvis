import { match, type Match, type Printing } from './matcher'

type Evidence = { title: string; footer: string }

export type Attempt = {
  timestamp: string
  catalogDate?: string
  expected: Printing | null
  observed: Match | { state: 'timeout' | 'error'; name: null; candidate: null }
  elapsedMs: number
}

export async function scan(
  expected: Printing | null,
  read: () => Promise<Evidence>,
  timeoutMs = 15000,
  lookup?: (title: string) => Promise<Printing[]>,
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
    const recognition = read().then(async ({ title, footer }) => match(title, footer, await lookup?.(title)))
    const evidence = await Promise.race([recognition, deadline])
    observed = evidence
      ? evidence
      : { state: 'timeout', name: null, candidate: null }
  } catch {
    observed = { state: 'error', name: null, candidate: null }
  } finally {
    clearTimeout(timer)
  }
  return { timestamp, expected: answer, observed, elapsedMs: Math.round(performance.now() - started) }
}

export function summarize(attempts: Attempt[]) {
  const verified = attempts.filter(a => a.expected)
  const correctPrinting = ({ expected, observed: { candidate } }: Attempt) =>
    candidate && candidate.set === expected?.set && candidate.collector_number === expected.collector_number
  const times = attempts.map(a => a.elapsedMs).sort((a, b) => a - b)
  return {
    verified: verified.length,
    names: verified.filter(a => a.observed.name === a.expected?.name).length,
    printings: verified.filter(correctPrinting).length,
    wrongAccepted: verified.filter(a => a.observed.state === 'accepted' &&
      (!correctPrinting(a) || a.observed.candidate?.lang !== a.expected?.lang)).length,
    referrals: attempts.filter(a => a.observed.state !== 'accepted').length,
    slow: times.filter(t => t > 2000).length,
    average: Math.round(times.reduce((sum, t) => sum + t, 0) / times.length) || 0,
    p95: times[Math.ceil(times.length * .95) - 1] ?? 0,
  }
}

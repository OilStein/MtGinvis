import { match, type Printing } from './matcher'

type Evidence = { title: string; footer: string }

export async function scan(expected: Printing | null, read: () => Promise<Evidence>, timeoutMs = 15000) {
  const started = performance.now()
  const timestamp = new Date().toISOString()
  const answer = expected && { ...expected }
  let timer: ReturnType<typeof setTimeout> | undefined
  const deadline = new Promise<null>(resolve => {
    timer = setTimeout(() => resolve(null), timeoutMs)
  })
  try {
    const evidence = await Promise.race([read(), deadline])
    const observed = evidence
      ? match(evidence.title, evidence.footer)
      : { state: 'timeout', name: null, candidate: null }
    return { timestamp, expected: answer, observed, elapsedMs: Math.round(performance.now() - started) }
  } catch {
    const observed = { state: "error", name: null, candidate: null }
    return { timestamp, expected: answer, observed, elapsedMs: Math.round(performance.now() - started) }
  } finally {
    clearTimeout(timer)
  }
}

export type Attempt = Awaited<ReturnType<typeof scan>>

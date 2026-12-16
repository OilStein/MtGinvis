import { expect, test } from 'vitest'
import { scan, summarize } from './trial'

test('records an incorrect automatic match independently of the expected printing', async () => {
  const expected = { name: 'Sol Ring', set: 'c21', collector_number: '263', lang: 'en' }
  const attempt = await scan(expected, async () => ({ title: 'Sol Ring', footer: 'U 0410 CMM EN' }))
  expected.set = 'cmr'
  expect(attempt).toMatchObject({
    expected: { set: 'c21' },
    observed: { state: 'accepted', candidate: { set: 'cmm' } },
    elapsedMs: expect.any(Number),
  })
})

test('keeps a timed-out attempt in the trial with no proposed printing', async () => {
  const attempt = await scan(null, () => new Promise(() => {}), 5)
  expect(attempt.observed).toEqual({ state: 'timeout', name: null, candidate: null })
})

test('keeps OCR failures distinct from timeouts and unreadable cards', async () => {
  const attempt = await scan(null, async () => { throw new Error('worker failed') })
  expect(attempt.observed.state).toBe('error')
})

test('reports pending timing separately from verified accuracy and flags false accepts', async () => {
  const card = { name: 'Sol Ring', set: 'cmm', collector_number: '410', lang: 'en' }
  const attempt = await scan(card, async () => ({ title: 'Sol Ring', footer: 'U 0410 CMM EN' }))
  expect(summarize([
    { ...attempt, elapsedMs: 2000 },
    { ...attempt, expected: { ...card, set: 'c21' }, elapsedMs: 1000 },
    { ...attempt, expected: null, elapsedMs: 3000 },
  ])).toEqual({ verified: 2, names: 2, printings: 1, wrongAccepted: 1, referrals: 0,
    average: 2000, p95: 3000, slow: 1 })
})

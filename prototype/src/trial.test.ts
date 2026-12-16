import { expect, test } from 'vitest'
import { scan } from './trial'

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

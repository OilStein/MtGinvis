import { expect, test } from 'vitest'
import { match } from './matcher'

test('identifies a printing from a title and a modern two-line footer', () => {
  expect(match('Sol Ring', 'U 0410\nCMM • EN')).toMatchObject({
    state: 'accepted',
    candidate: { name: 'Sol Ring', set: 'cmm', collector_number: '410', lang: 'en' },
  })
})

test('keeps the name but proposes no specific printing without distinguishing evidence', () => {
  expect(match('Sol Ring', '')).toMatchObject({
    state: 'review', name: 'Sol Ring', candidate: null,
  })
})

test('unreadable titles cannot be accepted from the footer alone', () => {
  expect(match('??', '0410 CMM EN')).toEqual({
    state: 'unreadable', name: null, candidate: null,
  })
})

test('offers a localized printing for review when the language code is missing', () => {
  expect(match('Sonnenring', 'U 0410 CMM')).toMatchObject({
    state: 'review', name: 'Sol Ring', candidate: { set: 'cmm', lang: 'de' },
  })
})

test('conflicting set codes require review even when one matches all fields', () => {
  expect(match('Sol Ring', '410 CMM EN C21')).toMatchObject({ state: 'review' })
})

test('uses the language code when localized titles are identical', () => {
  const versions = ['en', 'de'].map(lang =>
    ({ name: 'Example', set: 'abc', collector_number: '12', lang }))
  expect(match('Example', '012/200 ABC DE', versions)).toMatchObject({
    state: 'accepted', candidate: { lang: 'de' },
  })
})

test('conflicting evidence outside the sample catalog still requires review', () => {
  expect(match('Sol Ring', '410 CMM EN JA').state).toBe('review')
})

test('a set code beginning with a digit is distinct from the collector number', () => {
  const card = { name: 'Example', set: '2xm', collector_number: '1', lang: 'en' }
  expect(match('Example', '001 2XM EN', [card])).toMatchObject({ state: 'accepted', candidate: card })
})

test('a localized back face resolves to its physical printing', () => {
  const card = { name: 'Front // Back', faces: [{ name: 'Back', printed_name: 'Rückseite' }],
    lang: 'de', set: 'abc', collector_number: '13a' }
  expect(match('Rückseite', '013A ABC DE', [card])).toMatchObject({ state: 'accepted', candidate: card })
})

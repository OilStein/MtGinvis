import printings from './printings.json'

export type Printing = {
  id?: string
  image?: string
  faces?: { name: string; printed_name?: string; image?: string }[]
  name: string
  printed_name?: string
  set: string
  collector_number: string
  lang: string
}

export type Match = {
  state: 'accepted' | 'review' | 'unreadable'
  name: string | null
  candidate: Printing | null
}

export function match(title: string, footer: string, catalog: Printing[] = printings): Match {
  const tokens: string[] = footer.toLowerCase().replace(/\/\d+/g, '').match(/[a-z0-9]+/g) ?? []
  const sets = new Set(catalog.map(card => card.set))
  const numbers = tokens.filter(token => /^\d/.test(token) && !sets.has(token))
    .map(token => token.replace(/^0+(?=\d)/, ''))
  const named = catalog.filter(card =>
    [card, ...card.faces ?? []].some(face =>
      (face.printed_name ?? face.name).toLowerCase() === title.trim().toLowerCase()))
  if (!named.length) return { state: 'unreadable', name: null, candidate: null }

  const matches = named.filter(card => tokens.includes(card.set) && numbers.includes(card.collector_number.toLowerCase()))
  const localized = matches.filter(card => tokens.includes(card.lang))
  const candidates = localized.length ? localized : matches
  const candidate = candidates.length === 1 ? candidates[0] : null
  // Treat extra short codes as conflicting evidence even outside the sample catalog.
  const codes = tokens.filter(token => sets.has(token) || /^[a-z][a-z0-9]{1,2}$/.test(token))
  const accepted = candidate && tokens.includes(candidate.lang)
    && numbers.every(number => number === candidate.collector_number.toLowerCase())
    && codes.every(code => code === candidate.set || code === candidate.lang)
  return { state: accepted ? 'accepted' : 'review', name: candidate?.name ?? (named.every(c => c.name === named[0].name) ? named[0].name : null), candidate }
}

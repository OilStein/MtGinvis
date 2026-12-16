import printings from './printings.json'

export type Printing = {
  name: string
  printed_name?: string
  set: string
  collector_number: string
  lang: string
}

export function match(title: string, footer: string, catalog: Printing[] = printings) {
  const tokens: string[] = footer.toLowerCase().replace(/\/\d+/g, '').match(/[a-z0-9]+/g) ?? []
  const numbers = tokens.filter(token => /^\d/.test(token)).map(token => token.replace(/^0+(?=\d)/, ''))
  const named = catalog.filter(card =>
    (card.printed_name ?? card.name).toLowerCase() === title.trim().toLowerCase())
  if (!named.length) return { state: 'unreadable', name: null, candidate: null }

  const matches = named.filter(card => tokens.includes(card.set) && numbers.includes(card.collector_number))
  const candidate = matches.length === 1 ? matches[0] : null
  const accepted = candidate && tokens.includes(candidate.lang)
    && numbers.every(number => number === candidate.collector_number)
    && !catalog.some(card => (card.set !== candidate.set && tokens.includes(card.set))
      || (card.lang !== candidate.lang && tokens.includes(card.lang)))
  return { state: accepted ? 'accepted' : 'review', name: named[0].name, candidate }
}

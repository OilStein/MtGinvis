import type { Printing } from './matcher'

export type Catalog = { total: number; updated: string }

export async function query<T>(params: Record<string, string>, signal?: AbortSignal): Promise<T> {
  const response = await fetch('/catalog?' + new URLSearchParams(params), { signal })
  if (!response.ok) throw new Error('Catalog unavailable')
  return response.json()
}

export async function lookup(title: string) {
  const cards = await query<Printing[]>({ title, exact: '1' })
  if (!Array.isArray(cards)) throw new Error('Catalog unavailable')
  return cards
}

export function details(card: Printing) {
  return `${card.set.toUpperCase()} · #${card.collector_number} · ${card.lang.toUpperCase()}`
}

import { home, lengthRanges, priceRanges, sorts } from '../content'
import { addDays, isIso, today } from '../shared/dates'
import type { Search } from './store'

export type Filters = Search & { guests: number; length: string; features: string[]; sort: string }

export function defaultSearch(): Search {
  return { location: home.defaults.location, type: home.defaults.type, price: home.defaults.price, from: addDays(today(), 14), to: addDays(today(), 17) }
}

const pick = (v: string | null, ok: readonly string[], fallback: string) => (v && ok.includes(v) ? v : fallback)

/** Reads collection filters from the URL; anything unknown falls back to "any". */
export function readFilters(params: URLSearchParams): Filters {
  const from = params.get('from') ?? ''
  const to = params.get('to') ?? ''
  const guests = Number(params.get('guests') ?? 1)
  return {
    location: params.get('location') ?? 'any',
    type: params.get('type') ?? 'any',
    price: pick(params.get('price'), priceRanges.map((p) => p.id), 'any'),
    from: isIso(from) ? from : '',
    to: isIso(to) && to > from ? to : '',
    guests: Number.isInteger(guests) && guests > 0 && guests <= 40 ? guests : 1,
    length: pick(params.get('length'), lengthRanges.map((l) => l.id), 'any'),
    features: (params.get('features') ?? '').split(',').filter(Boolean),
    sort: pick(params.get('sort'), sorts.map((s) => s.id), 'recommended'),
  }
}

export function toQuery(f: Partial<Filters>) {
  const p = new URLSearchParams()
  if (f.location && f.location !== 'any') p.set('location', f.location)
  if (f.from) p.set('from', f.from)
  if (f.to) p.set('to', f.to)
  if (f.type && f.type !== 'any') p.set('type', f.type)
  if (f.price && f.price !== 'any') p.set('price', f.price)
  if (f.guests && f.guests > 1) p.set('guests', String(f.guests))
  if (f.length && f.length !== 'any') p.set('length', f.length)
  if (f.features?.length) p.set('features', f.features.join(','))
  if (f.sort && f.sort !== 'recommended') p.set('sort', f.sort)
  const s = p.toString()
  return s ? `?${s}` : ''
}

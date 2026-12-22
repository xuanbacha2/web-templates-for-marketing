import { LISTINGS, LOCATIONS, MODES, PRICE_BANDS, PROPERTY_TYPES, ROOMS, SORTS, type Listing, type Mode } from '../content'

// A search is a handful of ids. It lives in the URL (so a reload or a shared
// link keeps it) and can be saved to localStorage as a saved search.

export type Search = {
  mode: Mode
  location: string
  price: string
  type: string
  rooms: string
  sort: string
  q: string
}

export const DEFAULT_SEARCH: Search = { mode: 'buy', location: 'any', price: 'any', type: 'any', rooms: 'any', sort: 'new', q: '' }

export function parseSearch(params: URLSearchParams): Search {
  const pick = <T extends { id: string }>(list: readonly T[], v: string | null, fallback: string) => (v && list.some((o) => o.id === v) ? v : fallback)
  const mode = pick(MODES, params.get('mode'), 'buy') as Mode
  return {
    mode,
    location: pick(LOCATIONS, params.get('location'), 'any'),
    price: pick(PRICE_BANDS[mode], params.get('price'), 'any'),
    type: pick(PROPERTY_TYPES, params.get('type'), 'any'),
    rooms: pick(ROOMS, params.get('rooms'), 'any'),
    sort: pick(SORTS, params.get('sort'), 'new'),
    q: (params.get('q') ?? '').slice(0, 60),
  }
}

export function toParams(s: Search) {
  const p = new URLSearchParams()
  for (const [k, v] of Object.entries(s) as [keyof Search, string][]) {
    if (v && v !== DEFAULT_SEARCH[k]) p.set(k, v)
  }
  return p
}

export function searchHref(s: Partial<Search>) {
  const q = toParams({ ...DEFAULT_SEARCH, ...s }).toString()
  return q ? `/search?${q}` : '/search'
}

export function runSearch(s: Search, listings: Listing[] = LISTINGS) {
  const band = PRICE_BANDS[s.mode].find((b) => b.id === s.price) ?? PRICE_BANDS[s.mode][0]
  const rooms = ROOMS.find((r) => r.id === s.rooms) ?? ROOMS[0]
  const q = s.q.trim().toLowerCase()
  const out = listings.filter(
    (l) =>
      l.mode === s.mode &&
      (s.location === 'any' || l.location === s.location) &&
      l.price >= band.min &&
      l.price <= band.max &&
      (s.type === 'any' || l.type === s.type || (s.type === 'waterfront' && l.features.some((f) => /waterfront/i.test(f)))) &&
      (s.rooms === 'any' || l.mode === 'commercial' || (l.beds >= rooms.min && l.beds <= rooms.max)) &&
      (!q || `${l.title} ${l.area} ${l.address}`.toLowerCase().includes(q)),
  )
  const sorters: Record<string, (a: Listing, b: Listing) => number> = {
    new: (a, b) => b.listed.localeCompare(a.listed),
    'price-asc': (a, b) => a.price - b.price,
    'price-desc': (a, b) => b.price - a.price,
    size: (a, b) => b.sqft - a.sqft,
  }
  return out.sort(sorters[s.sort] ?? sorters.new)
}

/** "Buy · Townhouses in Vancouver, 3–5 rooms" style summary, without dot separators. */
export function describeSearch(s: Search) {
  const mode = MODES.find((m) => m.id === s.mode)!.label
  const type = s.type === 'any' ? 'Homes' : PROPERTY_TYPES.find((t) => t.id === s.type)!.label
  const loc = s.location === 'any' ? 'all of BC' : LOCATIONS.find((l) => l.id === s.location)!.label
  const parts = [`${mode}: ${type} in ${loc}`]
  if (s.price !== 'any') parts.push(PRICE_BANDS[s.mode].find((b) => b.id === s.price)!.label)
  if (s.rooms !== 'any') parts.push(`${ROOMS.find((r) => r.id === s.rooms)!.label} rooms`)
  if (s.q) parts.push(`“${s.q}”`)
  return parts.join(', ')
}

import type { Listing } from '../content'

const cad = new Intl.NumberFormat('en-CA', { style: 'currency', currency: 'CAD', currencyDisplay: 'narrowSymbol', maximumFractionDigits: 0 })
const num = new Intl.NumberFormat('en-CA')

export const money = (n: number) => cad.format(n)
export const count = (n: number) => num.format(n)

/** $1.29M, $895K */
export function shortMoney(n: number) {
  if (n >= 1_000_000) return `$${(n / 1_000_000).toFixed(2).replace(/\.?0+$/, '')}M`
  if (n >= 1000) return `$${(n / 1000).toFixed(n < 10_000 ? 1 : 0).replace(/\.0$/, '')}K`
  return `$${n}`
}

export function listingPrice(l: Pick<Listing, 'price' | 'mode'>) {
  return l.mode === 'rent' ? `${money(l.price)}/mo` : money(l.price)
}

export function pinPrice(l: Pick<Listing, 'price' | 'mode'>) {
  return l.mode === 'rent' ? `${shortMoney(l.price)}/mo` : shortMoney(l.price)
}

export function formatDate(iso: string) {
  return new Date(`${iso.slice(0, 10)}T12:00:00`).toLocaleDateString('en-CA', { day: 'numeric', month: 'short', year: 'numeric' })
}

export function plural(n: number, one: string, many = `${one}s`) {
  return `${count(n)} ${n === 1 ? one : many}`
}

export function todayIso(offsetDays = 0) {
  const d = new Date()
  d.setDate(d.getDate() + offsetDays)
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

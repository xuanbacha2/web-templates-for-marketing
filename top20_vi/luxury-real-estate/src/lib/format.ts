import type { Listing } from '../content'

const cad = new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND', currencyDisplay: 'narrowSymbol', maximumFractionDigits: 0 })
const num = new Intl.NumberFormat('vi-VN')

export const money = (n: number) => cad.format(n)
export const count = (n: number) => num.format(n)

/** $1.29M, $895K */
export function shortMoney(n: number) {
  if (n >= 1_000_000_000) return `${(n / 1_000_000_000).toFixed(1).replace(/\.0$/, '')} tỷ`
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(0)} tr`
  return `${n.toLocaleString('vi-VN')}`
}

export function listingPrice(l: Pick<Listing, 'price' | 'mode'>) {
  return l.mode === 'rent' ? `${money(l.price)}/tháng` : money(l.price)
}

export function pinPrice(l: Pick<Listing, 'price' | 'mode'>) {
  return l.mode === 'rent' ? `${shortMoney(l.price)}/th` : shortMoney(l.price)
}

export function formatDate(iso: string) {
  return new Date(`${iso.slice(0, 10)}T12:00:00`).toLocaleDateString('vi-VN', { day: 'numeric', month: 'short', year: 'numeric' })
}

export function plural(n: number, one: string, many = `${one}s`) {
  return `${count(n)} ${n === 1 ? one : many}`
}

export function todayIso(offsetDays = 0) {
  const d = new Date()
  d.setDate(d.getDate() + offsetDays)
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

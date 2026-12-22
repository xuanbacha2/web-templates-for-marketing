export const money = (n: number) => `${n.toLocaleString('vi-VN')}đ`

/** "17:30" or 1050 minutes -> "17:30". */
export function time12(t: string | number) {
  const m = typeof t === 'number' ? t : Number(t.slice(0, 2)) * 60 + Number(t.slice(3, 5))
  const hh = Math.floor(m / 60) % 24
  const mm = m % 60
  return `${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}`
}

/** "2026-11-22" -> "CN, 22 thg 11". */
export function shortDate(iso: string, opts: Intl.DateTimeFormatOptions = { weekday: 'short', day: 'numeric', month: 'short' }) {
  const [y, m, d] = iso.split('-').map(Number)
  return new Date(y, m - 1, d).toLocaleDateString('vi-VN', opts)
}

export const longDate = (iso: string) => shortDate(iso, { weekday: 'long', day: 'numeric', month: 'long' })
export const nowMinutes = (d = new Date()) => d.getHours() * 60 + d.getMinutes()

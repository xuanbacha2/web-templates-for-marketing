import { DAYS, type Hours, type Location } from '../content'

export const money = (n: number) => (n === 0 ? 'Miễn phí' : `${n.toLocaleString('vi-VN')} đ`)

/** "17:30" or 1050 minutes → "5:30pm". */
export function time12(t: string | number) {
  const m = typeof t === 'number' ? t : Number(t.slice(0, 2)) * 60 + Number(t.slice(3, 5))
  if (m >= 1439) return '24:00'
  const hh = Math.floor(m / 60) % 24
  const mm = m % 60
  return `${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}`
}

export function hoursLabel(day: Hours[number]) {
  return day ? `${time12(day[0])} – ${time12(day[1])}` : 'Nghỉ'
}

export type OpenState = { open: boolean; label: string }

export function openState(loc: Location, now = new Date()): OpenState {
  const day = now.getDay()
  const minutes = now.getHours() * 60 + now.getMinutes()
  const today = loc.hours[day]
  if (today && minutes >= today[0] && minutes < today[1]) return { open: true, label: `Mở đến ${time12(today[1])}` }
  if (today && minutes < today[0]) return { open: false, label: `Mở lúc ${time12(today[0])}` }
  for (let i = 1; i <= 7; i++) {
    const d = (day + i) % 7
    const next = loc.hours[d]
    if (next) return { open: false, label: `Mở ${i === 1 ? 'ngày mai' : DAYS[d]} ${time12(next[0])}` }
  }
  return { open: false, label: 'Đang nghỉ' }
}

/** "2026-11-22" → "Sun, Nov 22". */
export function shortDate(iso: string, opts: Intl.DateTimeFormatOptions = { weekday: 'short', day: 'numeric', month: 'short' }) {
  const [y, m, d] = iso.split('-').map(Number)
  return new Date(y, m - 1, d).toLocaleDateString('vi-VN', opts)
}

export function longDate(iso: string) {
  return shortDate(iso, { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })
}

/** "2026-11-22" → "Sunday, November". */
export function weekdayMonth(iso: string, weekday: 'long' | 'short' = 'long') {
  return `${shortDate(iso, { weekday })}, ${shortDate(iso, { month: 'long' })}`
}

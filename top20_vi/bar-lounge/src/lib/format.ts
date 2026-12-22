const money = new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND', maximumFractionDigits: 0 })

export const formatPrice = (n: number) => (n === 0 ? 'Miễn phí' : money.format(n))
export const formatMoney = (n: number) => money.format(n)

function toDate(iso: string) {
  return new Date(iso + 'T12:00:00')
}

export function formatDate(iso: string, opts: Intl.DateTimeFormatOptions = { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' }) {
  return new Intl.DateTimeFormat('vi-VN', opts).format(toDate(iso))
}

export const formatShortDate = (iso: string) => formatDate(iso, { weekday: 'short', month: 'short', day: 'numeric' })

export function formatTime(hhmm: string) {
  return hhmm
}

export const formatRange = (start: string, end: string) => `${formatTime(start)} – ${formatTime(end)}`

export function dayParts(iso: string) {
  const d = toDate(iso)
  return {
    day: String(d.getDate()),
    month: `Th${d.getMonth() + 1}`,
    weekday: new Intl.DateTimeFormat('vi-VN', { weekday: 'short' }).format(d),
  }
}

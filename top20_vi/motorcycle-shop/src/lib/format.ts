export const money = (n: number) => `${new Intl.NumberFormat('vi-VN').format(Math.round(n))}đ`

export const moneyExact = (n: number) => `${new Intl.NumberFormat('vi-VN').format(Math.round(n))}đ`

/** Làm tròn khoản trả góp hàng tháng ra triệu đồng dễ đọc (vd: 6,4 triệu/tháng). */
export function moneyMillions(n: number) {
  const rounded = Math.round(n / 100_000) / 10
  return `${rounded.toLocaleString('vi-VN', { minimumFractionDigits: rounded % 1 ? 1 : 0, maximumFractionDigits: 1 })} triệu`
}

export const longDate = (iso: string) =>
  new Date(iso.length === 10 ? iso + 'T12:00:00' : iso).toLocaleDateString('vi-VN', { weekday: 'short', day: '2-digit', month: '2-digit', year: 'numeric' })

export const shortDate = (iso: string) =>
  new Date(iso.length === 10 ? iso + 'T12:00:00' : iso).toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit' })

/** yyyy-mm-dd cho <input type="date"> min/max. */
export function isoDay(offsetDays = 0, from = new Date()) {
  const d = new Date(from.getFullYear(), from.getMonth(), from.getDate() + offsetDays)
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

/** Khoản trả góp hàng tháng theo dư nợ giảm dần / trả đều (lãi suất %/năm). */
export function monthly(principal: number, aprPct: number, months: number) {
  const r = aprPct / 100 / 12
  if (r === 0) return principal / months
  return (principal * r) / (1 - Math.pow(1 + r, -months))
}

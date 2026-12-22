// Lịch khởi hành được tính động từ ngày hôm nay để trang demo không bao giờ
// hiển thị ngày cũ. Cả form đặt tour lẫn Worker đều dùng chung hàm này.
import type { Tour } from '../data'

export type Departure = {
  /** Ngày định dạng ISO, YYYY-MM-DD. */
  date: string
  price: number
  seatsLeft: number
  season: 'Cao điểm' | 'Tiêu chuẩn' | 'Thấp điểm'
}

const DAY = 86_400_000

function iso(d: Date) {
  return d.toISOString().slice(0, 10)
}

function hash(s: string) {
  let h = 2166136261
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619)
  return h >>> 0
}

function seasonOf(month: number): Departure['season'] {
  // Mùa khô & săn mây Tây Bắc, Tây Nguyên, biển đảo: tháng 10 đến tháng 3.
  if (month >= 9 || month <= 2) return 'Cao điểm'
  // Mùa mưa cao điểm vùng núi phía Bắc và Tây Nguyên: tháng 6 đến tháng 8.
  if (month >= 5 && month <= 7) return 'Thấp điểm'
  return 'Tiêu chuẩn'
}

const SEASON_FACTOR: Record<Departure['season'], number> = {
  'Cao điểm': 1.08,
  'Tiêu chuẩn': 1,
  'Thấp điểm': 0.92,
}

export function departuresFor(tour: Pick<Tour, 'slug' | 'price' | 'groupMax' | 'departs'>, today = new Date(), count = 10): Departure[] {
  const start = new Date(Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), today.getUTCDate()) + 14 * DAY)
  const offset = (tour.departs.weekday - start.getUTCDay() + 7) % 7
  const first = start.getTime() + offset * DAY
  const out: Departure[] = []
  for (let i = 0; i < count; i++) {
    const d = new Date(first + i * tour.departs.every * DAY)
    const date = iso(d)
    const season = seasonOf(d.getUTCMonth())
    const h = hash(tour.slug + date)
    // Khoảng 1/7 chuyến đã đủ khách; các chuyến còn lại trống từ 1 tới groupMax chỗ.
    const seatsLeft = h % 7 === 3 ? 0 : 1 + (h % tour.groupMax)
    out.push({ date, season, seatsLeft, price: Math.round((tour.price * SEASON_FACTOR[season]) / 50000) * 50000 })
  }
  return out
}

export function formatDate(date: string, opts: Intl.DateTimeFormatOptions = { day: '2-digit', month: '2-digit', year: 'numeric' }) {
  return new Date(date + 'T12:00:00Z').toLocaleDateString('vi-VN', { timeZone: 'UTC', ...opts })
}

export function addDays(date: string, days: number) {
  return iso(new Date(new Date(date + 'T00:00:00Z').getTime() + days * DAY))
}

export const money = (n: number) => `${n.toLocaleString('vi-VN')}đ`

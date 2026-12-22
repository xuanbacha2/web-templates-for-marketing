// Một công thức tính giá duy nhất dùng chung cho trang đặt tàu và Worker,
// đảm bảo con số khách thấy trên giao diện khớp hoàn toàn với kết quả xác nhận.
import { extras, type Yacht } from '../content'

export type Selection = {
  nights: number
  guests: number
  crew: string[]
  toys: string[]
  services: string[]
  catering: string
}

export type QuoteLine = { label: string; amount: number }
export type Quote = {
  charter: number
  lines: QuoteLine[]
  extras: number
  apa: number
  total: number
  deposit: number
}

export const APA_RATE = 0.2
export const DEPOSIT_RATE = 0.5

export const nightly = (y: Yacht) => y.daily

function pick<T extends { id: string; label: string; price: number; unit: string }>(list: readonly T[], ids: string[], nights: number): QuoteLine[] {
  return list.filter((x) => ids.includes(x.id)).map((x) => ({ label: x.label, amount: x.unit === 'day' ? x.price * nights : x.price }))
}

export function quote(y: Yacht, s: Selection): Quote {
  const charter = y.daily * s.nights
  const lines = [...pick(extras.crew, s.crew, s.nights), ...pick(extras.toys, s.toys, s.nights), ...pick(extras.services, s.services, s.nights)]
  const cat = extras.catering.find((c) => c.id === s.catering)
  if (cat && cat.perGuestDay !== 0) lines.push({ label: cat.label, amount: cat.perGuestDay * s.guests * s.nights })
  const extrasTotal = lines.reduce((a, l) => a + l.amount, 0)
  const apa = Math.round(charter * APA_RATE)
  return { charter, lines, extras: extrasTotal, apa, total: charter + extrasTotal + apa, deposit: Math.round((charter + extrasTotal) * DEPOSIT_RATE) }
}

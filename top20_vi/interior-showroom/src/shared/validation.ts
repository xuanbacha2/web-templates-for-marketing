// Validation shared by the forms (instant feedback) and the Worker (the
// authority). Each validator returns a map of field -> message; empty = valid.
import { CONSULT, PRODUCTS, QUOTE } from '../content'

export type FieldErrors = Record<string, string>

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const PHONE = /^[+()\d\s-]{7,20}$/
const DATE = /^\d{4}-\d{2}-\d{2}$/
const TIME = /^\d{2}:\d{2}$/

const str = (v: unknown) => (typeof v === 'string' ? v.trim() : '')
const oneOf = (v: unknown, list: readonly string[]) => list.includes(str(v))

function person(input: Record<string, unknown>, errors: FieldErrors) {
  const name = str(input.name)
  if (name.length < 2) errors.name = 'Nhập họ tên đầy đủ.'
  else if (name.length > 120) errors.name = 'Họ tên tối đa 120 ký tự.'
  if (!EMAIL.test(str(input.email))) errors.email = 'Nhập email hợp lệ.'
  const phone = str(input.phone)
  if (phone && !PHONE.test(phone)) errors.phone = 'Nhập số điện thoại hợp lệ.'
}

/** Days we open for bookings: Tuesday (2) to Saturday (6). */
export const isOpenDay = (iso: string) => {
  const d = new Date(iso + 'T12:00:00Z').getUTCDay()
  return d >= 1 && d <= 6
}

export const todayIso = () => new Date().toISOString().slice(0, 10)

export function validateConsultStep(step: number, input: Record<string, unknown>, today = todayIso()): FieldErrors {
  const errors: FieldErrors = {}
  if (step === 0) {
    if (!CONSULT.types.some((t) => t.id === str(input.type))) errors.type = 'Chọn hình thức hẹn.'
    if (!oneOf(input.room, CONSULT.rooms)) errors.room = 'Chọn không gian bạn đang làm.'
    if (!oneOf(input.budget, CONSULT.budgets)) errors.budget = 'Chọn khoảng ngân sách.'
  }
  if (step === 1) {
    const date = str(input.date)
    if (!DATE.test(date) || Number.isNaN(Date.parse(date))) errors.date = 'Chọn ngày.'
    else if (date <= today) errors.date = 'Chọn ngày từ mai trở đi.'
    else if (!isOpenDay(date)) errors.date = 'Chúng tôi nhận lịch từ thứ 2 đến chủ nhật.'
    if (!TIME.test(str(input.time))) errors.time = 'Chọn giờ.'
  }
  if (step === 2) {
    person(input, errors)
    if (str(input.notes).length > 2000) errors.notes = 'Ghi chú tối đa 2.000 ký tự.'
  }
  return errors
}

export function validateConsultation(input: Record<string, unknown>, today?: string): FieldErrors {
  return { ...validateConsultStep(0, input, today), ...validateConsultStep(1, input, today), ...validateConsultStep(2, input, today) }
}

export function validateQuote(input: Record<string, unknown>): FieldErrors {
  const errors: FieldErrors = {}
  person(input, errors)
  const items = Array.isArray(input.items) ? input.items : []
  const valid = items.every((it) => {
    if (!it || typeof it !== 'object') return false
    const { slug, finish, qty } = it as Record<string, unknown>
    const p = PRODUCTS.find((x) => x.slug === slug)
    return !!p && p.finishes.some((f) => f.name === finish) && Number.isInteger(qty) && (qty as number) >= 1 && (qty as number) <= 20
  })
  if (!items.length) errors.items = 'Thêm ít nhất một món vào danh sách báo giá.'
  else if (items.length > 40 || !valid) errors.items = 'Có món trong danh sách không còn sẵn.'
  const postcode = str(input.postcode)
  if (postcode.length < 3 || postcode.length > 12) errors.postcode = 'Nhập mã bưu chính / quận giao hàng.'
  if (!oneOf(input.timeline, QUOTE.timelines)) errors.timeline = 'Chọn thời điểm cần hàng.'
  if (str(input.notes).length > 2000) errors.notes = 'Ghi chú tối đa 2.000 ký tự.'
  return errors
}

export function validateSubscribe(input: Record<string, unknown>): FieldErrors {
  return EMAIL.test(str(input.email)) ? {} : { email: 'Nhập email hợp lệ.' }
}

/** Deterministic showroom availability for a day: same answer for client and Worker. */
export function slotsFor(iso: string): { time: string; available: boolean }[] {
  if (!DATE.test(iso) || !isOpenDay(iso)) return []
  const isSaturday = new Date(iso + 'T12:00:00Z').getUTCDay() === 6
  const times = isSaturday ? ['10:00', '11:30', '13:00', '14:30'] : ['10:00', '11:30', '13:00', '14:30', '16:00', '17:00']
  const seed = iso.split('-').reduce((a, n) => a * 31 + Number(n), 7)
  return times.map((time, i) => ({ time, available: ((seed >> i) & 3) !== 0 }))
}

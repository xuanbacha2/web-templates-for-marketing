// Validation dùng chung cho biểu mẫu trình duyệt và Worker route.
export type FieldErrors = Record<string, string>

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const ISO = /^\d{4}-\d{2}-\d{2}$/
const str = (v: unknown) => (typeof v === 'string' ? v.trim() : '')

export const CONSULT_TYPES = ['video', 'studio'] as const
export const SLOT_TIMES = ['10:00', '11:30', '13:30', '15:00', '16:30', '17:30'] as const

/** Các ngày mở lịch tư vấn: 10 ngày làm việc kế tiếp từ Thứ Ba đến Thứ Bảy, tính từ ngày mai. */
export function bookableDays(from = new Date()): string[] {
  const days: string[] = []
  const d = new Date(from.getFullYear(), from.getMonth(), from.getDate() + 1, 12)
  while (days.length < 10) {
    const wd = d.getDay()
    if (wd >= 2 && wd <= 6) days.push(`${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`)
    d.setDate(d.getDate() + 1)
  }
  return days
}

/** Trạng thái khung giờ cố định theo ngày để bản demo ổn định. */
export function slotsFor(date: string): Array<{ time: string; available: boolean }> {
  let h = 0
  for (const c of date) h = (h * 31 + c.charCodeAt(0)) >>> 0
  return SLOT_TIMES.map((time, i) => ({ time, available: ((h >> i) & 3) !== 0 }))
}

export function validateConsultation(b: Record<string, unknown>): FieldErrors {
  const e: FieldErrors = {}
  if (!CONSULT_TYPES.includes(b.type as (typeof CONSULT_TYPES)[number])) e.type = 'Vui lòng chọn gọi video hoặc gặp trực tiếp tại văn phòng.'
  if (!str(b.interest)) e.interest = 'Hãy cho chúng tôi biết dịch vụ bạn đang quan tâm.'
  const date = str(b.date)
  if (!ISO.test(date)) e.date = 'Vui lòng chọn một ngày.'
  else if (!bookableDays().includes(date)) e.date = 'Ngày này đã qua hạn đặt lịch. Bạn chọn ngày khác nhé.'
  const time = str(b.time)
  if (!time) e.time = 'Vui lòng chọn khung giờ.'
  else if (ISO.test(date) && !slotsFor(date).some((s) => s.time === time && s.available)) e.time = 'Khung giờ này vừa kín chỗ. Bạn chọn khung giờ khác nhé.'
  if (str(b.name).length < 2) e.name = 'Vui lòng nhập tên hai bạn.'
  if (!EMAIL.test(str(b.email))) e.email = 'Nhập địa chỉ email hợp lệ, ví dụ minhanh@example.com.'
  const guests = Number(b.guests)
  if (b.guests !== undefined && b.guests !== '' && (!Number.isFinite(guests) || guests < 1 || guests > 1000)) e.guests = 'Số lượng khách dự kiến từ 1 đến 1.000 người.'
  const wd = str(b.weddingDate)
  if (wd && !ISO.test(wd)) e.weddingDate = 'Vui lòng nhập đúng định dạng ngày.'
  if (str(b.notes).length > 1000) e.notes = 'Ghi chú tối đa 1.000 ký tự.'
  return e
}

export function validateViewing(b: Record<string, unknown>): FieldErrors {
  const e: FieldErrors = {}
  if (!str(b.venue)) e.venue = 'Vui lòng chọn địa điểm.'
  if (str(b.name).length < 2) e.name = 'Vui lòng nhập tên của bạn.'
  if (!EMAIL.test(str(b.email))) e.email = 'Nhập địa chỉ email hợp lệ, ví dụ minhanh@example.com.'
  const guests = Number(b.guests)
  if (!Number.isFinite(guests) || guests < 1 || guests > 1000) e.guests = 'Số lượng khách dự kiến từ 1 đến 1.000 người.'
  return e
}

export function validateSubscribe(b: Record<string, unknown>): FieldErrors {
  return EMAIL.test(str(b.email)) ? {} : { email: 'Nhập địa chỉ email hợp lệ, ví dụ minhanh@example.com.' }
}

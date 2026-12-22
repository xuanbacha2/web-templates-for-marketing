// Bộ kiểm tra dữ liệu dùng chung cho form phía client và Worker phía server.
// Mỗi hàm trả về map field -> thông báo lỗi tiếng Việt; object rỗng nghĩa là hợp lệ.

import { ABOUT, bySlug } from '../data'

export type FieldErrors = Record<string, string>

export const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const PHONE = /^[+()\d\s.-]{9,15}$/

const str = (v: unknown) => (typeof v === 'string' ? v.trim() : '')

export const TIPS = [0, 5000, 10000, 20000] as const
export const SLOTS = ['asap', '11:00', '11:30', '12:00', '12:30', '17:30', '18:00', '18:30', '19:00', '19:30', '20:00'] as const
export const PAYMENTS = ['card', 'cash', 'wallet'] as const
export type Payment = (typeof PAYMENTS)[number]

export function validateContactDetails(input: Record<string, unknown>): FieldErrors {
  const errors: FieldErrors = {}
  const name = str(input.name)
  if (name.length < 2) errors.name = 'Vui lòng nhập họ tên người nhận.'
  else if (name.length > 80) errors.name = 'Họ tên không vượt quá 80 ký tự.'
  if (!EMAIL.test(str(input.email))) errors.email = 'Vui lòng nhập địa chỉ email hợp lệ.'
  if (!PHONE.test(str(input.phone))) errors.phone = 'Nhập số điện thoại để tài xế liên hệ khi giao.'
  return errors
}

export function validateAddress(input: Record<string, unknown>): FieldErrors {
  const errors: FieldErrors = {}
  if (str(input.street).length < 4) errors.street = 'Vui lòng nhập số nhà và tên đường.'
  if (str(input.district).length < 2) errors.district = 'Vui lòng chọn hoặc nhập Quận/Huyện.'
  if (str(input.city).length < 2) errors.city = 'Vui lòng nhập Tỉnh/Thành phố.'
  if (str(input.instructions).length > 200) errors.instructions = 'Ghi chú giao hàng không vượt quá 200 ký tự.'
  return errors
}

/** Kiểm tra thẻ demo ngay tại trình duyệt — bản demo không gửi thông tin thẻ ra ngoài. */
export function validateCard(input: Record<string, unknown>): FieldErrors {
  const errors: FieldErrors = {}
  if (!/^\d{16}$/.test(str(input.cardNumber).replace(/\s/g, ''))) errors.cardNumber = 'Nhập đủ 16 số thẻ demo.'
  if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(str(input.cardExpiry))) errors.cardExpiry = 'Nhập theo định dạng MM/YY.'
  if (!/^\d{3,4}$/.test(str(input.cardCvc))) errors.cardCvc = 'Nhập 3 hoặc 4 số.'
  return errors
}

export function validateLines(lines: unknown): string | undefined {
  if (!Array.isArray(lines) || lines.length === 0) return 'Giỏ hàng của bạn đang trống.'
  if (lines.length > 40) return 'Đơn số lượng lớn, vui lòng gọi hotline 1900 6552 để bếp chuẩn bị ưu tiên.'
  for (const raw of lines) {
    const l = (raw ?? {}) as Record<string, unknown>
    const dish = bySlug(str(l.slug))
    const qty = Number(l.quantity)
    if (!dish) return 'Một món trong giỏ hiện không còn trong thực đơn.'
    if (!Number.isInteger(qty) || qty < 1 || qty > 20) return 'Số lượng mỗi món từ 1 đến 20 phần.'
    if (l.size !== undefined && !dish.sizes?.some((s) => s.id === l.size)) return `Vui lòng chọn khẩu phần hợp lệ cho ${dish.name}.`
    if (l.extras !== undefined && (!Array.isArray(l.extras) || l.extras.some((e) => !dish.extras?.some((x) => x.id === e))))
      return `Một món thêm đã chọn cho ${dish.name} hiện không khả dụng.`
  }
  return undefined
}

export function validateOrder(input: Record<string, unknown>): FieldErrors {
  const errors: FieldErrors = { ...validateContactDetails(input) }
  const method = str(input.method)
  if (method !== 'delivery' && method !== 'pickup') errors.method = 'Chọn giao tận nơi hoặc đến lấy tại quán.'
  if (method === 'delivery') Object.assign(errors, validateAddress(input))
  if (!SLOTS.includes(str(input.slot) as (typeof SLOTS)[number])) errors.slot = 'Vui lòng chọn khung giờ nhận món.'
  const tip = Number(input.tip ?? 0)
  if (!TIPS.includes(tip as (typeof TIPS)[number])) errors.tip = 'Chọn mức thưởng tài xế hợp lệ.'
  if (!PAYMENTS.includes(str(input.payment) as Payment)) errors.payment = 'Chọn phương thức thanh toán.'
  const lines = validateLines(input.lines)
  if (lines) errors.lines = lines
  return errors
}

export function validateReview(input: Record<string, unknown>): FieldErrors {
  const errors: FieldErrors = {}
  const name = str(input.name)
  if (name.length < 2) errors.name = 'Vui lòng nhập tên của bạn.'
  else if (name.length > 60) errors.name = 'Tên không vượt quá 60 ký tự.'
  const rating = Number(input.rating)
  if (!Number.isInteger(rating) || rating < 1 || rating > 5) errors.rating = 'Chọn mức đánh giá từ 1 đến 5 sao.'
  if (!bySlug(str(input.dish))) errors.dish = 'Chọn món bạn đã thưởng thức.'
  const body = str(input.body)
  if (body.length < 10) errors.body = 'Chia sẻ thêm cảm nhận (tối thiểu 10 ký tự).'
  else if (body.length > 600) errors.body = 'Nội dung đánh giá tối đa 600 ký tự.'
  return errors
}

export function validateContact(input: Record<string, unknown>): FieldErrors {
  const errors: FieldErrors = {}
  if (str(input.name).length < 2) errors.name = 'Vui lòng nhập họ tên của bạn.'
  if (!EMAIL.test(str(input.email))) errors.email = 'Vui lòng nhập địa chỉ email hợp lệ.'
  if (!ABOUT.contactTopics.includes(str(input.topic))) errors.topic = 'Vui lòng chọn chủ đề cần hỗ trợ.'
  const message = str(input.message)
  if (message.length < 10) errors.message = 'Vui lòng mô tả chi tiết hơn (tối thiểu 10 ký tự).'
  else if (message.length > 2000) errors.message = 'Nội dung không vượt quá 2.000 ký tự.'
  return errors
}

export function validateSubscribe(input: Record<string, unknown>): FieldErrors {
  return EMAIL.test(str(input.email)) ? {} : { email: 'Vui lòng nhập địa chỉ email hợp lệ.' }
}

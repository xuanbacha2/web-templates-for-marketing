import { ADDONS, BODY_COLOURS, DEVICE, LED_COLOURS, type CartLine } from './catalog'

// Rules shared by the forms and the Worker.

/** Characters the 5x7 LED font can draw (lowercase is shown as capitals). */
export const LED_CHARSET = /^[A-Za-z0-9 :!?.,'\-+/&]*$/

export function messageError(message: string) {
  if (message.length > DEVICE.maxMessage) return `Tối đa ${DEVICE.maxMessage} ký tự.`
  if (!LED_CHARSET.test(message)) return 'Chỉ dùng chữ không dấu, số, khoảng trắng và : ! ? . , \' - + / &.'
  return undefined
}

export type FieldErrors = Record<string, string>

export function isEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim())
}

export type CheckoutInput = {
  name: string
  email: string
  address: string
  city: string
  postcode: string
  country: string
  shipping: string
  payment: string
}

export const COUNTRIES = ['Việt Nam'] as const

export function checkoutErrors(input: Partial<CheckoutInput>): FieldErrors {
  const e: FieldErrors = {}
  if (!input.name?.trim()) e.name = 'Nhập họ tên đầy đủ.'
  if (!input.email || !isEmail(input.email)) e.email = 'Nhập email hợp lệ.'
  if (!input.address?.trim() || input.address.trim().length < 5) e.address = 'Nhập địa chỉ nhà.'
  if (!input.city?.trim()) e.city = 'Nhập quận hoặc thành phố.'
  if (!input.postcode?.trim() || !/^[A-Za-z0-9 -]{3,10}$/.test(input.postcode.trim())) e.postcode = 'Nhập mã bưu chính hợp lệ.'
  if (!input.country || !(COUNTRIES as readonly string[]).includes(input.country)) e.country = 'Chọn quốc gia giao hàng.'
  if (input.shipping !== 'standard' && input.shipping !== 'express') e.shipping = 'Chọn tốc độ giao.'
  if (input.payment !== 'card' && input.payment !== 'invoice') e.payment = 'Chọn hình thức thanh toán.'
  return e
}

export function lineErrors(lines: unknown): string | undefined {
  if (!Array.isArray(lines) || lines.length === 0) return 'Giỏ hàng đang trống.'
  if (lines.length > 10) return 'Một đơn tối đa 10 dòng sản phẩm.'
  for (const raw of lines as Partial<CartLine>[]) {
    if (!BODY_COLOURS.some((c) => c.id === raw.colour)) return 'Màu vỏ không hợp lệ.'
    if (!LED_COLOURS.some((c) => c.id === raw.led)) return 'Màu LED không hợp lệ.'
    if (typeof raw.message !== 'string' || messageError(raw.message)) return 'Lời nhắn không hiện được trên màn hình.'
    if (!Array.isArray(raw.addons) || raw.addons.some((a) => !ADDONS.some((x) => x.id === a))) return 'Phụ kiện không hợp lệ.'
    if (!Number.isInteger(raw.qty) || (raw.qty ?? 0) < 1 || (raw.qty ?? 0) > DEVICE.maxQty) return `Số lượng từ 1 tới ${DEVICE.maxQty}.`
  }
  return undefined
}

export type SupportInput = { name: string; email: string; topic: string; serial: string; message: string }

export const SUPPORT_TOPICS = ['Cài đặt và Wi-Fi', 'Ứng dụng và kết nối', 'Đơn hàng và giao nhận', 'Đổi trả và bảo hành', 'API cho lập trình viên', 'Vấn đề khác'] as const

export function supportErrors(input: Partial<SupportInput>): FieldErrors {
  const e: FieldErrors = {}
  if (!input.name?.trim()) e.name = 'Nhập tên của bạn.'
  if (!input.email || !isEmail(input.email)) e.email = 'Nhập email hợp lệ.'
  if (!input.topic || !(SUPPORT_TOPICS as readonly string[]).includes(input.topic)) e.topic = 'Chọn chủ đề.'
  if (input.serial && !/^TB-[0-9A-Z]{6}$/i.test(input.serial.trim())) e.serial = 'Số serial có dạng LB-4F7K2Q.'
  if (!input.message?.trim() || input.message.trim().length < 20) e.message = 'Kể thêm một chút (từ 20 ký tự).'
  return e
}

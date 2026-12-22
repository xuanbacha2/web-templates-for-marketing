// Bộ kiểm tra dữ liệu dùng chung cho form trên trình duyệt và Worker.
// Mỗi hàm trả về bảng lỗi theo tên trường.
import { CATERING_PACKAGES, MENU, REWARDS, STORES } from '../data'
import { resolveBuild, type CartLine, type Fulfilment } from './pricing'

export type FieldErrors = Record<string, string>

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const str = (v: unknown) => (typeof v === 'string' ? v.trim() : '')

export function checkName(v: unknown, errors: FieldErrors, field = 'name') {
  const s = str(v)
  if (s.length < 2) errors[field] = 'Vui lòng nhập họ tên.'
  else if (s.length > 60) errors[field] = 'Họ tên tối đa 60 ký tự.'
}
export function checkEmail(v: unknown, errors: FieldErrors, field = 'email') {
  if (!EMAIL.test(str(v))) errors[field] = 'Vui lòng nhập địa chỉ email hợp lệ.'
}
export function checkPhone(v: unknown, errors: FieldErrors, field = 'phone') {
  const digits = str(v).replace(/\D/g, '')
  if (digits.length < 9 || digits.length > 15) errors[field] = 'Vui lòng nhập số điện thoại hợp lệ.'
}

// ---------------------------------------------------------------------------
// Đơn hàng

export interface OrderInput {
  fulfilment: Fulfilment
  storeId: string
  name: string
  phone: string
  email: string
  street?: string
  district?: string
  time: string
  tip: number
  promoCode?: string
  payment: 'card' | 'store'
  lines: CartLine[]
}

function validLine(l: unknown): l is CartLine {
  if (!l || typeof l !== 'object') return false
  const line = l as Record<string, unknown>
  if (typeof line.key !== 'string') return false
  if (line.kind === 'reward') return REWARDS.some((r) => r.id === line.rewardId) && line.qty === 1
  if (!Number.isInteger(line.qty) || (line.qty as number) < 1 || (line.qty as number) > 20) return false
  if (line.kind === 'item') return MENU.some((m) => m.id === line.itemId) && typeof line.combo === 'boolean' && typeof line.extraPatty === 'boolean'
  if (line.kind === 'build') {
    const b = line.build as Record<string, unknown> | undefined
    if (!b || !Array.isArray(b.toppings) || typeof line.name !== 'string') return false
    return resolveBuild(b as never) !== null
  }
  return false
}

export function validateOrder(input: Partial<OrderInput>): FieldErrors {
  const e: FieldErrors = {}
  if (input.fulfilment !== 'pickup' && input.fulfilment !== 'delivery') e.fulfilment = 'Chọn nhận tại quán hoặc giao tận nơi.'
  const store = STORES.find((s) => s.id === input.storeId)
  if (!store) e.storeId = 'Vui lòng chọn chi nhánh.'
  else if (input.fulfilment === 'delivery' && !store.features.includes('delivery')) e.storeId = `${store.name} chưa hỗ trợ giao hàng. Chọn chi nhánh khác hoặc đến lấy.`
  checkName(input.name, e)
  checkPhone(input.phone, e)
  checkEmail(input.email, e)
  if (input.fulfilment === 'delivery') {
    if (str(input.street).length < 5) e.street = 'Vui lòng nhập số nhà và tên đường.'
    if (str(input.district).length < 2) e.district = 'Vui lòng nhập phường / quận.'
  }
  if (input.time !== 'asap' && !/^([01]\d|2[0-3]):[0-5]\d$/.test(str(input.time))) e.time = 'Vui lòng chọn khung giờ nhận.'
  if (typeof input.tip !== 'number' || input.tip < 0 || input.tip > 500000) e.tip = 'Tiền tip tài xế từ 0đ đến 500.000đ.'
  if (input.payment !== 'card' && input.payment !== 'store') e.payment = 'Chọn phương thức thanh toán.'
  const lines = Array.isArray(input.lines) ? input.lines : []
  if (!lines.length) e.lines = 'Giỏ hàng của bạn đang trống.'
  else if (lines.length > 30 || !lines.every(validLine)) e.lines = 'Có món trong giỏ không còn trong thực đơn. Xóa món đó rồi thử lại.'
  else if (lines.filter((l) => l.kind === 'reward').length > 1) e.lines = 'Mỗi đơn hàng áp dụng tối đa 1 quà đổi điểm.'
  else if (lines.every((l) => l.kind === 'reward')) e.lines = 'Thêm ít nhất 1 món thường để sử dụng quà đổi điểm.'
  return e
}

// ---------------------------------------------------------------------------
// Tiệc công ty (Catering)

export interface CateringInput {
  name: string
  email: string
  phone: string
  company?: string
  date: string
  guests: number
  packageId: string
  storeId: string
  fulfilment: Fulfilment
  notes?: string
}

/** Ngày đặt tiệc sớm nhất được nhận: cách hiện tại ít nhất 2 ngày (YYYY-MM-DD). */
export function earliestCateringDate(now = new Date()) {
  const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 2)
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

export function validateCatering(input: Partial<CateringInput>, now = new Date()): FieldErrors {
  const e: FieldErrors = {}
  checkName(input.name, e)
  checkEmail(input.email, e)
  checkPhone(input.phone, e)
  if (str(input.company).length > 80) e.company = 'Tên công ty tối đa 80 ký tự.'
  const date = str(input.date)
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) e.date = 'Vui lòng chọn ngày tổ chức.'
  else if (date < earliestCateringDate(now)) e.date = 'Bếp cần thời gian chuẩn bị tối thiểu 2 ngày.'
  const pkg = CATERING_PACKAGES.find((p) => p.id === input.packageId)
  if (!pkg) e.packageId = 'Vui lòng chọn gói tiệc.'
  const guests = Number(input.guests)
  if (!Number.isInteger(guests) || guests < 1) e.guests = 'Nhập số lượng khách dự kiến.'
  else if (pkg && (guests < pkg.minGuests || guests > pkg.maxGuests)) e.guests = `${pkg.name} phục vụ từ ${pkg.minGuests} đến ${pkg.maxGuests} khách.`
  const store = STORES.find((s) => s.id === input.storeId)
  if (!store) e.storeId = 'Vui lòng chọn chi nhánh phụ trách.'
  else if (!store.features.includes('catering')) e.storeId = `${store.name} chưa nhận đặt tiệc. Vui lòng chọn chi nhánh khác.`
  if (input.fulfilment !== 'pickup' && input.fulfilment !== 'delivery') e.fulfilment = 'Chọn hình thức giao tiệc hoặc tự lấy.'
  if (str(input.notes).length > 500) e.notes = 'Ghi chú tối đa 500 ký tự.'
  return e
}

// ---------------------------------------------------------------------------
// Ví tích điểm & nhận bản tin

export interface JoinInput {
  name: string
  email: string
  birthMonth?: number | null
  storeId?: string
  terms: boolean
}

export function validateJoin(input: Partial<JoinInput>): FieldErrors {
  const e: FieldErrors = {}
  checkName(input.name, e)
  checkEmail(input.email, e)
  if (input.birthMonth != null && (!Number.isInteger(input.birthMonth) || input.birthMonth < 1 || input.birthMonth > 12)) e.birthMonth = 'Chọn tháng sinh hợp lệ.'
  if (input.storeId && !STORES.some((s) => s.id === input.storeId)) e.storeId = 'Chọn chi nhánh hợp lệ.'
  if (input.terms !== true) e.terms = 'Bạn cần đồng ý điều khoản tích điểm để đăng ký.'
  return e
}

export function validateEmailOnly(input: { email?: unknown }): FieldErrors {
  const e: FieldErrors = {}
  checkEmail(input.email, e)
  return e
}

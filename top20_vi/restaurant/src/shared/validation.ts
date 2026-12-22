// Kiểm tra dữ liệu dùng chung giữa biểu mẫu trình duyệt và các route Worker.
// Mỗi hàm trả về đối tượng lỗi theo tên trường; đối tượng rỗng nghĩa là hợp lệ.

import { ALL_DISHES, HOURS, PAIRINGS, PICKUP, RESERVE, TAKEAWAY } from '../content'

export type Errors = Record<string, string>

export const MAX_PARTY = 6
export const BOOKING_WINDOW_DAYS = 60

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const PHONE = /^[+()\-.\s\d]{7,20}$/
const DATE = /^\d{4}-\d{2}-\d{2}$/
const TIME = /^([01]\d|2[0-3]):[0-5]\d$/

const str = (v: unknown) => (typeof v === 'string' ? v.trim() : '')
const num = (v: unknown) => (typeof v === 'number' ? v : typeof v === 'string' && v.trim() !== '' ? Number(v) : NaN)

export function todayISO(now = new Date()) {
  const y = now.getFullYear()
  const m = String(now.getMonth() + 1).padStart(2, '0')
  const d = String(now.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

export function addDaysISO(iso: string, days: number) {
  const [y, m, d] = iso.split('-').map(Number)
  return todayISO(new Date(y, m - 1, d + days))
}

/** Thứ trong tuần (0 = Chủ Nhật) cho ngày ISO, không phụ thuộc múi giờ. */
export function weekday(iso: string) {
  const [y, m, d] = iso.split('-').map(Number)
  return new Date(Date.UTC(y, m - 1, d)).getUTCDay()
}

export const isEmail = (v: unknown) => EMAIL.test(str(v))

function checkName(e: Errors, key: string, v: unknown) {
  const s = str(v)
  if (s.length < 2) e[key] = 'Vui lòng nhập họ và tên.'
  else if (s.length > 80) e[key] = 'Tên không vượt quá 80 ký tự.'
}

function checkEmail(e: Errors, key: string, v: unknown) {
  if (!str(v)) e[key] = 'Vui lòng nhập địa chỉ email.'
  else if (!isEmail(v)) e[key] = 'Nhập email đúng định dạng, ví dụ ten@email.vn.'
}

function checkPhone(e: Errors, key: string, v: unknown) {
  if (!PHONE.test(str(v))) e[key] = 'Nhập số điện thoại để bếp liên hệ trong ngày.'
}

function checkMax(e: Errors, key: string, v: unknown, max: number) {
  if (str(v).length > max) e[key] = `Không vượt quá ${max} ký tự.`
}

function checkDate(e: Errors, key: string, v: unknown, today: string, windowDays = BOOKING_WINDOW_DAYS) {
  const s = str(v)
  if (!DATE.test(s)) e[key] = 'Vui lòng chọn ngày.'
  else if (s < today) e[key] = 'Vui lòng chọn ngày từ hôm nay trở đi.'
  else if (s > addDaysISO(today, windowDays)) e[key] = `Bếp nhận đặt trước tối đa ${windowDays} ngày.`
}

function checkInt(e: Errors, key: string, v: unknown, min: number, max: number, msg: string) {
  const n = num(v)
  if (!Number.isInteger(n) || n < min || n > max) e[key] = msg
}

export function validateAvailability(q: Record<string, unknown>, today = todayISO()): Errors {
  const e: Errors = {}
  checkDate(e, 'date', q.date, today)
  const party = num(q.party)
  if (!Number.isInteger(party) || party < 1) e.party = 'Chọn số lượng khách.'
  else if (party > MAX_PARTY) e.party = `Với nhóm trên ${MAX_PARTY} khách, vui lòng nhắn cho bếp để sắp xếp tiệc riêng.`
  return e
}

export function validateReservation(body: Record<string, unknown>, today = todayISO()): Errors {
  const e = validateAvailability(body, today)
  if (!e.date && !HOURS[weekday(str(body.date))]) e.date = RESERVE.closed
  if (!TIME.test(str(body.time))) e.time = 'Vui lòng chọn khung giờ.'
  if (!RESERVE.menus.some((m) => m.value === str(body.menu))) e.menu = 'Vui lòng chọn hình thức thực đơn.'
  if (!RESERVE.seatings.some((s) => s.value === str(body.seating))) e.seating = 'Vui lòng chọn khu vực chỗ ngồi.'
  if (!RESERVE.occasions.some((o) => o.value === str(body.occasion ?? ''))) e.occasion = 'Vui lòng chọn dịp dùng bữa.'
  checkName(e, 'name', body.name)
  checkEmail(e, 'email', body.email)
  checkPhone(e, 'phone', body.phone)
  checkMax(e, 'notes', body.notes, 400)
  if (body.policy !== true) e.policy = 'Vui lòng xác nhận chính sách đặt bàn.'
  return e
}

export function validateChefsTable(body: Record<string, unknown>, today = todayISO()): Errors {
  const e: Errors = {}
  checkDate(e, 'date', body.date, today)
  checkInt(e, 'seats', body.seats, 1, 8, 'Chọn từ 1 đến 8 ghế.')
  if (!PAIRINGS.some((p) => p.id === str(body.pairing))) e.pairing = 'Chọn gói đồ uống ghép món.'
  checkName(e, 'name', body.name)
  checkEmail(e, 'email', body.email)
  checkPhone(e, 'phone', body.phone)
  checkMax(e, 'notes', body.notes, 400)
  return e
}

export function validateEventBooking(body: Record<string, unknown>): Errors {
  const e: Errors = {}
  if (!str(body.event)) e.event = 'Vui lòng chọn sự kiện.'
  checkInt(e, 'seats', body.seats, 1, 8, 'Chọn từ 1 đến 8 chỗ.')
  checkName(e, 'name', body.name)
  checkEmail(e, 'email', body.email)
  return e
}

export type BagLine = { id: string; qty: number }

export function validateTakeaway(body: Record<string, unknown>, today = todayISO()): Errors {
  const e: Errors = {}
  const items = Array.isArray(body.items) ? (body.items as unknown[]) : []
  if (!items.length) e.items = 'Thêm ít nhất một món vào giỏ mang về.'
  else {
    let count = 0
    for (const raw of items) {
      const line = (raw ?? {}) as Record<string, unknown>
      const dish = ALL_DISHES.find((d) => d.id === line.id)
      const qty = num(line.qty)
      if (!dish || !dish.takeaway) e.items = 'Một món trong giỏ hiện không phục vụ mang về.'
      else if (!Number.isInteger(qty) || qty < 1 || qty > 20) e.items = 'Chọn từ 1 đến 20 phần cho mỗi món.'
      count += Number.isFinite(qty) ? qty : 0
    }
    if (!e.items && count > TAKEAWAY.maxItems) e.items = `Mỗi đơn đóng tối đa ${TAKEAWAY.maxItems} phần. Gọi hotline nếu bạn đặt tiệc đông hơn.`
  }
  checkDate(e, 'day', body.day, today, 7)
  if (!e.day && !HOURS[weekday(str(body.day))]) e.day = 'Quán nghỉ vào ngày này.'
  const t = str(body.time)
  if (!TIME.test(t)) e.time = 'Vui lòng chọn giờ nhận món.'
  else {
    const m = Number(t.slice(0, 2)) * 60 + Number(t.slice(3, 5))
    if (m < PICKUP[0] || m > PICKUP[1] || m % 15) e.time = 'Chọn giờ nhận từ 17:00 đến 20:45.'
  }
  checkName(e, 'name', body.name)
  checkPhone(e, 'phone', body.phone)
  checkEmail(e, 'email', body.email)
  checkMax(e, 'notes', body.notes, 300)
  return e
}

/** Tổng tiền giỏ hàng tính theo đơn giá VNĐ từ thực đơn gốc (không tin số từ trình duyệt). */
export function bagTotal(items: BagLine[]) {
  return items.reduce((sum, l) => sum + (ALL_DISHES.find((d) => d.id === l.id)?.price ?? 0) * l.qty, 0)
}

export function validateContact(body: Record<string, unknown>): Errors {
  const e: Errors = {}
  if (!str(body.topic)) e.topic = 'Vui lòng chọn chủ đề.'
  checkName(e, 'name', body.name)
  checkEmail(e, 'email', body.email)
  const m = str(body.message)
  if (m.length < 10) e.message = 'Vui lòng nhập ít nhất 10 ký tự.'
  else if (m.length > 2000) e.message = 'Lời nhắn không vượt quá 2000 ký tự.'
  return e
}

export function validateSubscribe(body: Record<string, unknown>): Errors {
  const e: Errors = {}
  checkEmail(e, 'email', body.email)
  return e
}

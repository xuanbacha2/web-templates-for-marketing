// Kiểm tra dữ liệu đầu vào dùng chung cho form phía trình duyệt và Worker.

import { ROOMS, TREATMENTS, VENUES } from '../content'
import { addDays, nightsBetween, parseISO, todayISO, weekday } from './dates'

export type FieldErrors = Record<string, string>

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const PHONE = /^\+?[\d\s()-]{7,20}$/

const str = (v: unknown) => (typeof v === 'string' ? v.trim() : '')
const int = (v: unknown) => (typeof v === 'number' && Number.isInteger(v) ? v : NaN)

function checkName(errors: FieldErrors, body: Record<string, unknown>) {
  const name = str(body.name)
  if (!name) errors.name = 'Vui lòng nhập họ tên của bạn.'
  else if (name.length > 80) errors.name = 'Họ tên không vượt quá 80 ký tự.'
}

function checkEmail(errors: FieldErrors, body: Record<string, unknown>) {
  const email = str(body.email)
  if (!email) errors.email = 'Vui lòng nhập email để nhận mã xác nhận.'
  else if (!EMAIL.test(email)) errors.email = 'Địa chỉ email chưa đúng định dạng.'
}

/** Ngày hợp lệ tính từ hôm nay (cho phép lệch 1 ngày do múi giờ) đến 2 năm tới. */
function checkFutureDate(errors: FieldErrors, key: string, value: unknown, label: string) {
  const iso = str(value)
  if (!iso) {
    errors[key] = `Vui lòng chọn ${label}.`
    return false
  }
  if (!parseISO(iso)) {
    errors[key] = `${label.charAt(0).toUpperCase() + label.slice(1)} không hợp lệ.`
    return false
  }
  const today = todayISO()
  if (iso < addDays(today, -1)) {
    errors[key] = `${label.charAt(0).toUpperCase() + label.slice(1)} đã qua.`
    return false
  }
  if (iso > addDays(today, 730)) {
    errors[key] = 'Nhà nhận đặt lịch trước tối đa 2 năm.'
    return false
  }
  return true
}

export function validateStay(body: Record<string, unknown>): FieldErrors {
  const errors: FieldErrors = {}
  const okIn = checkFutureDate(errors, 'checkIn', body.checkIn, 'ngày nhận phòng')
  const checkOut = str(body.checkOut)
  if (!checkOut) errors.checkOut = 'Vui lòng chọn ngày trả phòng.'
  else if (!parseISO(checkOut)) errors.checkOut = 'Ngày trả phòng không hợp lệ.'
  else if (okIn) {
    const nights = nightsBetween(str(body.checkIn), checkOut)
    if (nights < 1) errors.checkOut = 'Ngày trả phòng phải sau ngày nhận phòng.'
    else if (nights > 28) errors.checkOut = 'Với lịch ở trên 28 đêm, vui lòng gọi trực tiếp lễ tân.'
  }
  const adults = int(body.adults)
  const children = int(body.children ?? 0)
  if (!(adults >= 1 && adults <= 6)) errors.adults = 'Từ 1 đến 6 người lớn mỗi phòng.'
  if (!(children >= 0 && children <= 4)) errors.children = 'Tối đa 4 trẻ em.'
  return errors
}

export function validateBooking(body: Record<string, unknown>): FieldErrors {
  const errors = validateStay(body)
  const room = ROOMS.find((r) => r.slug === body.room)
  if (!room) errors.room = 'Vui lòng chọn hạng phòng.'
  else {
    const guests = int(body.adults) + (int(body.children ?? 0) || 0)
    if (guests > room.maxGuests) errors.room = `${room.name} ở tối đa ${room.maxGuests} khách.`
  }
  if (body.rate !== 'flexible' && body.rate !== 'advance') errors.rate = 'Vui lòng chọn gói giá.'
  checkName(errors, body)
  checkEmail(errors, body)
  const phone = str(body.phone)
  if (phone && !PHONE.test(phone)) errors.phone = 'Số điện thoại chỉ gồm chữ số, khoảng trắng và dấu +.'
  if (str(body.requests).length > 600) errors.requests = 'Ghi chú không vượt quá 600 ký tự.'
  if (body.terms !== true) errors.terms = 'Vui lòng đồng ý với điều kiện đặt phòng.'
  return errors
}

export function validateTable(body: Record<string, unknown>): FieldErrors {
  const errors: FieldErrors = {}
  const venue = VENUES.find((v) => v.id === body.venue)
  if (!venue) errors.venue = 'Vui lòng chọn khu vực dùng bữa.'
  const okDate = checkFutureDate(errors, 'date', body.date, 'ngày dùng bữa')
  if (venue && okDate && venue.closedDays.includes(weekday(str(body.date)))) {
    errors.date = `${venue.name} tạm nghỉ ngày này. ${venue.hours}.`
  }
  if (venue && !venue.times.includes(str(body.time))) errors.time = 'Vui lòng chọn khung giờ.'
  const party = int(body.party)
  if (!(party >= 1 && party <= 10)) errors.party = 'Đặt bàn trực tuyến từ 1 đến 10 khách; đoàn đông hơn vui lòng gọi hotline.'
  checkName(errors, body)
  checkEmail(errors, body)
  if (str(body.notes).length > 400) errors.notes = 'Ghi chú không vượt quá 400 ký tự.'
  return errors
}

export function validateTreatment(body: Record<string, unknown>, times: string[]): FieldErrors {
  const errors: FieldErrors = {}
  if (!TREATMENTS.some((t) => t.id === body.treatment)) errors.treatment = 'Vui lòng chọn liệu trình.'
  checkFutureDate(errors, 'date', body.date, 'ngày hẹn')
  if (!times.includes(str(body.time))) errors.time = 'Vui lòng chọn khung giờ.'
  checkName(errors, body)
  checkEmail(errors, body)
  return errors
}

export function validateContact(body: Record<string, unknown>, subjects: string[]): FieldErrors {
  const errors: FieldErrors = {}
  checkName(errors, body)
  checkEmail(errors, body)
  if (!subjects.includes(str(body.subject))) errors.subject = 'Vui lòng chọn chủ đề.'
  const message = str(body.message)
  if (message.length < 10) errors.message = 'Vui lòng viết thêm chi tiết (ít nhất 10 ký tự).'
  else if (message.length > 2000) errors.message = 'Nội dung không vượt quá 2.000 ký tự.'
  return errors
}

export function validateSubscribe(body: Record<string, unknown>): FieldErrors {
  const errors: FieldErrors = {}
  checkEmail(errors, body)
  return errors
}

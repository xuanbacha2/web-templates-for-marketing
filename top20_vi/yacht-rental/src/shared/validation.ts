// Validators shared by the forms (instant feedback) and the Worker (the
// source of truth). Each returns the cleaned value or a map of field errors.
import { about, bookedNights, contact, countries, extras, findDestination, findYacht, occasions, yachtTypes, destinations } from '../content'
import { isIso, nights, nightsBetween, today } from './dates'
import { quote, type Quote } from './pricing'

export type FieldErrors = Record<string, string>
export type Result<T> = { ok: true; value: T } | { ok: false; fields: FieldErrors }
type Input = Record<string, unknown>

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const str = (v: unknown) => (typeof v === 'string' ? v.trim() : typeof v === 'number' && Number.isFinite(v) ? String(v) : '')
const num = (v: unknown) => (typeof v === 'number' ? v : typeof v === 'string' && v.trim() !== '' ? Number(v) : NaN)
const ids = (v: unknown) => (Array.isArray(v) ? v.filter((x): x is string => typeof x === 'string') : [])

function need(e: FieldErrors, key: string, value: string, label: string, max = 120) {
  if (!value) e[key] = `Vui lòng nhập ${label}.`
  else if (value.length > max) e[key] = `Giữ ${label} dưới ${max} ký tự.`
}
function email(e: FieldErrors, value: string) {
  if (!value) e.email = 'Vui lòng nhập địa chỉ email.'
  else if (!EMAIL.test(value)) e.email = 'Nhập đúng định dạng email, ví dụ ten@domain.vn.'
}
function done<T>(e: FieldErrors, value: T): Result<T> {
  return Object.keys(e).length ? { ok: false, fields: e } : { ok: true, value }
}

export const tripFields = ['yacht', 'from', 'to', 'guests', 'port']
export const extrasFields = ['catering', 'crew', 'toys', 'services']
export const detailFields = ['firstName', 'lastName', 'email', 'phone', 'country', 'occasion', 'notes']

/** Kiểm tra khoảng ngày thuê tàu: hợp lệ, từ hôm nay trở đi, đủ số đêm tối thiểu và còn lịch. */
export function checkDates(slug: string, from: string, to: string): { from?: string; to?: string } {
  const y = findYacht(slug)
  if (!isIso(from)) return { from: 'Vui lòng chọn ngày lên tàu.' }
  if (from < today()) return { from: 'Chọn ngày lên tàu từ hôm nay trở đi.' }
  if (!isIso(to)) return { to: 'Vui lòng chọn ngày cập bến.' }
  if (to <= from) return { to: 'Ngày cập bến phải sau ngày lên tàu.' }
  const n = nightsBetween(from, to)
  if (y && n < y.minNights) return { to: `${y.name} nhận hải trình tối thiểu ${y.minNights} đêm.` }
  if (n > 28) return { to: 'Đặt trực tuyến tối đa 28 đêm. Liên hệ hotline cho hải trình dài hơn.' }
  if (y) {
    const booked = bookedNights(y)
    if (nights(from, to).some((d) => booked.has(d))) return { to: `${y.name} đã có lịch vào một số ngày bạn chọn.` }
  }
  return {}
}

export function validateBooking(input: Input) {
  const e: FieldErrors = {}
  const v = {
    yacht: str(input.yacht),
    from: str(input.from),
    to: str(input.to),
    guests: str(input.guests),
    port: str(input.port),
    catering: str(input.catering),
    crew: ids(input.crew),
    toys: ids(input.toys),
    services: ids(input.services),
    firstName: str(input.firstName),
    lastName: str(input.lastName),
    email: str(input.email),
    phone: str(input.phone),
    country: str(input.country),
    occasion: str(input.occasion),
    notes: str(input.notes),
    agree: input.agree === true,
  }
  const y = findYacht(v.yacht)
  if (!y) e.yacht = 'Không tìm thấy du thuyền này.'
  Object.assign(e, checkDates(v.yacht, v.from, v.to))
  const g = num(v.guests)
  if (!Number.isInteger(g) || g < 1) e.guests = 'Chọn ít nhất 1 khách.'
  else if (y && g > y.guests) e.guests = `${y.name} phục vụ tối đa ${y.guests} khách ngủ đêm.`
  const dest = y && findDestination(y.destination)
  if (dest && !dest.ports.includes(v.port)) e.port = 'Chọn bến xuất phát.'
  if (!extras.catering.some((c) => c.id === v.catering)) e.catering = 'Chọn gói ẩm thực trên tàu.'
  if (v.crew.some((id) => !extras.crew.some((x) => x.id === id))) e.crew = 'Bỏ tùy chọn nhân sự không hợp lệ.'
  if (v.toys.some((id) => !extras.toys.some((x) => x.id === id))) e.toys = 'Bỏ tùy chọn đồ chơi biển không hợp lệ.'
  if (v.services.some((id) => !extras.services.some((x) => x.id === id))) e.services = 'Bỏ tùy chọn dịch vụ không hợp lệ.'
  need(e, 'firstName', v.firstName, 'tên của bạn', 60)
  need(e, 'lastName', v.lastName, 'họ của bạn', 60)
  email(e, v.email)
  if (!/^\+?[\d\s().-]{7,20}$/.test(v.phone)) e.phone = 'Nhập số điện thoại hợp lệ (ví dụ 0938 660 888).'
  if (!(countries as readonly string[]).includes(v.country)) e.country = 'Chọn khu vực sinh sống.'
  if (!(occasions as readonly string[]).includes(v.occasion)) e.occasion = 'Chọn dịp tổ chức.'
  if (v.notes.length > 1000) e.notes = 'Giữ ghi chú dưới 1.000 ký tự.'
  if (!v.agree) e.agree = 'Vui lòng đồng ý điều khoản trước khi gửi yêu cầu.'
  let q: Quote | null = null
  if (y && !Object.keys(e).length) q = quote(y, { nights: nightsBetween(v.from, v.to), guests: g, crew: v.crew, toys: v.toys, services: v.services, catering: v.catering })
  return done(e, { ...v, guests: g, quote: q })
}

export function validateEnquiry(input: Input) {
  const e: FieldErrors = {}
  const v = {
    name: str(input.name),
    email: str(input.email),
    phone: str(input.phone),
    topic: str(input.topic),
    destination: str(input.destination),
    guests: str(input.guests),
    message: str(input.message),
  }
  need(e, 'name', v.name, 'họ và tên', 80)
  email(e, v.email)
  if (v.phone && !/^\+?[\d\s().-]{7,20}$/.test(v.phone)) e.phone = 'Nhập số điện thoại hợp lệ, hoặc để trống.'
  if (!contact.topics.includes(v.topic)) e.topic = 'Chọn chủ đề cần hỗ trợ.'
  if (v.destination && v.destination !== 'any' && !destinations.some((d) => d.slug === v.destination)) e.destination = 'Chọn vịnh biển.'
  if (v.guests) {
    const g = num(v.guests)
    if (!Number.isInteger(g) || g < 1 || g > 40) e.guests = 'Nhập số khách từ 1 đến 40.'
  }
  if (v.message.length < 10) e.message = 'Vui lòng mô tả thêm (tối thiểu 10 ký tự).'
  else if (v.message.length > 2000) e.message = 'Giữ nội dung dưới 2.000 ký tự.'
  return done(e, v)
}

export function validateListing(input: Input) {
  const e: FieldErrors = {}
  const v = {
    name: str(input.name),
    email: str(input.email),
    yachtName: str(input.yachtName),
    type: str(input.type),
    length: str(input.length),
    year: str(input.year),
    base: str(input.base),
  }
  need(e, 'name', v.name, 'họ và tên', 80)
  email(e, v.email)
  need(e, 'yachtName', v.yachtName, 'tên du thuyền', 60)
  if (!(yachtTypes as readonly string[]).includes(v.type)) e.type = 'Chọn loại du thuyền.'
  const l = num(v.length)
  if (!Number.isFinite(l) || l < 15 || l > 120) e.length = 'Chúng tôi nhận ký gửi tàu dài từ 15 đến 120 mét.'
  const yr = num(v.year)
  if (!Number.isInteger(yr) || yr < 1900 || yr > new Date().getUTCFullYear() + 1) e.year = 'Nhập năm đóng tàu hợp lệ.'
  if (!destinations.some((d) => d.slug === v.base)) e.base = 'Chọn vịnh biển neo đậu.'
  return done(e, v)
}

export function validateApplication(input: Input) {
  const e: FieldErrors = {}
  const v = { role: str(input.role), name: str(input.name), email: str(input.email), link: str(input.link), note: str(input.note) }
  if (!about.roles.some((r) => r.id === v.role)) e.role = 'Chọn vị trí ứng tuyển.'
  need(e, 'name', v.name, 'họ và tên', 80)
  email(e, v.email)
  if (v.link && !/^https?:\/\/\S+\.\S+/.test(v.link)) e.link = 'Nhập đường dẫn bắt đầu bằng https://, hoặc để trống.'
  if (v.note.length < 20) e.note = 'Chia sẻ ngắn gọn kinh nghiệm của bạn (tối thiểu 20 ký tự).'
  else if (v.note.length > 1500) e.note = 'Giữ nội dung dưới 1.500 ký tự.'
  return done(e, v)
}

export function validateNewsletter(input: Input) {
  const e: FieldErrors = {}
  const v = { email: str(input.email) }
  email(e, v.email)
  return done(e, v)
}

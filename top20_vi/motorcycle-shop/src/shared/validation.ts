import { BIKES, DEALERS, EXPERIENCES, SERVICE_TYPES, TIME_SLOTS } from '../data'

// Bộ kiểm tra dữ liệu dùng chung cho biểu mẫu trên trình duyệt và Worker.
// Mỗi hàm trả về map field -> thông báo lỗi; rỗng = hợp lệ.

export type FieldErrors = Record<string, string>

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const PHONE = /^[+()\d\s.-]{8,20}$/
const POSTCODE = /^[A-Z0-9][A-Z0-9 -]{2,9}$/i
const PLATE = /^[A-Z0-9 .\-]{4,14}$/i

export const str = (v: unknown) => (typeof v === 'string' ? v.trim() : '')

function person(input: Record<string, unknown>, errors: FieldErrors, phoneRequired = false) {
  const name = str(input.name)
  const email = str(input.email)
  const phone = str(input.phone)
  if (name.length < 2) errors.name = 'Vui lòng nhập họ và tên.'
  else if (name.length > 120) errors.name = 'Họ tên không vượt quá 120 ký tự.'
  if (!EMAIL.test(email)) errors.email = 'Vui lòng nhập địa chỉ email hợp lệ.'
  if (phoneRequired && !phone) errors.phone = 'Nhập số điện thoại để showroom DreamWing liên hệ xác nhận.'
  else if (phone && !PHONE.test(phone)) errors.phone = 'Vui lòng nhập số điện thoại hợp lệ.'
}

/** Chọn ngày từ ngày mai trở đi, trừ Chủ nhật (lịch xưởng nghỉ định kỳ). */
function bookingDate(value: string, errors: FieldErrors, today: Date) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    errors.date = 'Vui lòng chọn ngày hẹn.'
    return
  }
  const d = new Date(value + 'T12:00:00')
  const start = new Date(today.getFullYear(), today.getMonth(), today.getDate() + 1)
  const last = new Date(today.getFullYear(), today.getMonth() + 6, today.getDate())
  if (Number.isNaN(d.getTime()) || d < start) errors.date = 'Vui lòng chọn ngày từ ngày mai trở đi.'
  else if (d > last) errors.date = 'Chỉ hỗ trợ đặt lịch trước tối đa 6 tháng.'
  else if (d.getDay() === 0) errors.date = 'Xưởng và lịch lái thử nghỉ Chủ nhật, vui lòng chọn Thứ 2 đến Thứ 7.'
}

export const LICENCES = [
  { value: 'A', label: 'Bằng lái Hạng A / A2 (kinh nghiệm trên 1 năm)' },
  { value: 'A2', label: 'Bằng lái Hạng A / A2 (mới lấy bằng dưới 1 năm)' },
  { value: 'none', label: 'Chưa có bằng mô tô phân khối lớn' },
] as const

export function validateTestRide(input: Record<string, unknown>, today = new Date()): FieldErrors {
  const errors: FieldErrors = {}
  const bike = BIKES.find((b) => b.slug === str(input.bike))
  if (!bike) errors.bike = 'Vui lòng chọn dòng xe muốn lái thử.'
  if (!DEALERS.some((d) => d.id === str(input.dealer))) errors.dealer = 'Vui lòng chọn showroom Honda DreamWing.'
  bookingDate(str(input.date), errors, today)
  if (!TIME_SLOTS.includes(str(input.time) as (typeof TIME_SLOTS)[number])) errors.time = 'Vui lòng chọn khung giờ.'
  const licence = str(input.licence)
  if (!LICENCES.some((l) => l.value === licence)) errors.licence = 'Vui lòng chọn tình trạng bằng lái.'
  else if (licence === 'none') errors.licence = 'Cần có bằng lái Hạng A / A2 hợp lệ để chạy đường phố. Bạn có thể tham gia khóa Lái Xe An Toàn trong sân tập trước.'
  else if (licence === 'A2' && bike && !bike.a2)
    errors.licence = `Mẫu ${bike.name} có công suất cao, khuyến nghị người mới lấy bằng trải nghiệm trước Honda CB650R Neo Sports Café hoặc Honda CB750 Hornet.`
  person(input, errors, true)
  if (input.consent !== true) errors.consent = 'Vui lòng xác nhận mang theo bằng lái bản gốc và giày kín mũi.'
  return errors
}

export function validateService(input: Record<string, unknown>, today = new Date()): FieldErrors {
  const errors: FieldErrors = {}
  if (!str(input.model)) errors.model = 'Vui lòng chọn dòng xe.'
  const plate = str(input.plate)
  if (!PLATE.test(plate)) errors.plate = 'Nhập biển số xe hợp lệ (ví dụ 59A3-123.45).'
  const rawMileage = typeof input.mileage === 'number' ? String(input.mileage) : str(input.mileage)
  const mileage = Number(rawMileage)
  if (rawMileage === '' || !Number.isFinite(mileage) || mileage < 0 || mileage > 500000) errors.mileage = 'Vui lòng nhập số km hiện tại trên đồng hồ.'
  const services = Array.isArray(input.services) ? input.services.map(String) : []
  if (!services.length) errors.services = 'Chọn ít nhất một hạng mục bảo dưỡng.'
  else if (services.some((s) => !SERVICE_TYPES.some((t) => t.id === s))) errors.services = 'Vui lòng chọn đúng hạng mục trong danh sách.'
  if (!DEALERS.some((d) => d.id === str(input.dealer))) errors.dealer = 'Vui lòng chọn xưởng Honda DreamWing.'
  bookingDate(str(input.date), errors, today)
  if (!TIME_SLOTS.includes(str(input.time) as (typeof TIME_SLOTS)[number])) errors.time = 'Vui lòng chọn giờ mang xe đến.'
  person(input, errors, true)
  if (str(input.notes).length > 1000) errors.notes = 'Ghi chú không vượt quá 1.000 ký tự.'
  return errors
}

export function validateExperience(input: Record<string, unknown>): FieldErrors {
  const errors: FieldErrors = {}
  const exp = EXPERIENCES.find((e) => e.slug === str(input.experience))
  if (!exp) errors.experience = 'Vui lòng chọn chương trình.'
  else if (exp.seats <= 0) errors.experience = 'Chương trình này đã hết chỗ. Vui lòng đăng ký nhận lịch đợt tiếp theo.'
  const riders = Number(input.riders)
  if (!Number.isInteger(riders) || riders < 1 || riders > 4) errors.riders = 'Chọn từ 1 đến 4 người tham gia.'
  else if (exp && riders > exp.seats) errors.riders = `Hiện chỉ còn ${exp.seats} chỗ trống.`
  person(input, errors)
  return errors
}

export function validateSubscribe(input: Record<string, unknown>): FieldErrors {
  return EMAIL.test(str(input.email)) ? {} : { email: 'Vui lòng nhập địa chỉ email hợp lệ.' }
}

export const COUNTRIES = ['TP. Hồ Chí Minh', 'Hà Nội', 'Đà Nẵng', 'Bình Dương', 'Đồng Nai', 'Khánh Hòa', 'Lâm Đồng', 'Tỉnh / Thành phố khác'] as const

export function validateAddress(input: Record<string, unknown>): FieldErrors {
  const errors: FieldErrors = {}
  person(input, errors, true)
  if (str(input.address).length < 4) errors.address = 'Vui lòng nhập số nhà, tên đường và phường/xã.'
  if (str(input.city).length < 2) errors.city = 'Vui lòng nhập quận/huyện.'
  if (!POSTCODE.test(str(input.postcode))) errors.postcode = 'Nhập mã bưu chính hợp lệ (ví dụ 700000).'
  if (!COUNTRIES.includes(str(input.country) as (typeof COUNTRIES)[number])) errors.country = 'Vui lòng chọn tỉnh/thành phố giao nhận tại Việt Nam.'
  return errors
}

/** Kiểm tra Luhn cho thẻ demo. Chỉ gửi 4 số cuối rời khỏi trình duyệt. */
export function luhn(digits: string) {
  let sum = 0
  for (let i = 0; i < digits.length; i++) {
    let d = Number(digits[digits.length - 1 - i])
    if (i % 2) {
      d *= 2
      if (d > 9) d -= 9
    }
    sum += d
  }
  return digits.length >= 13 && sum % 10 === 0
}

export function validateCard(input: { number: string; expiry: string; cvc: string; holder: string }, today = new Date()): FieldErrors {
  const errors: FieldErrors = {}
  const digits = input.number.replace(/\D/g, '')
  if (!luhn(digits) || digits.length > 19) errors.number = 'Số thẻ chưa hợp lệ. Ở bản demo, nhập 4242 4242 4242 4242.'
  const m = /^(\d{2})\s*\/\s*(\d{2})$/.exec(input.expiry.trim())
  if (!m) errors.expiry = 'Nhập theo định dạng MM / YY.'
  else {
    const month = Number(m[1])
    const year = 2000 + Number(m[2])
    const end = new Date(year, month, 1)
    if (month < 1 || month > 12) errors.expiry = 'Tháng phải nằm từ 01 đến 12.'
    else if (end <= new Date(today.getFullYear(), today.getMonth(), 1)) errors.expiry = 'Thẻ này đã hết hạn.'
  }
  if (!/^\d{3,4}$/.test(input.cvc.trim())) errors.cvc = 'Nhập mã bảo mật gồm 3 hoặc 4 chữ số.'
  if (input.holder.trim().length < 2) errors.holder = 'Nhập tên chủ thẻ in trên mặt thẻ.'
  return errors
}

export const PAYMENT_METHODS = [
  { value: 'card', label: 'Thẻ thanh toán' },
  { value: 'finance', label: 'Trả góp ngân hàng' },
  { value: 'dealer', label: 'Thanh toán tại DreamWing' },
] as const
export type PaymentMethod = (typeof PAYMENT_METHODS)[number]['value']

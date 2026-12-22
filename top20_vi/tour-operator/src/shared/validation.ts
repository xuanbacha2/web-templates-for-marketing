// Bộ kiểm tra dữ liệu dùng chung cho form phía client và Worker phía server.
// Mỗi hàm trả về bản đồ field -> thông báo lỗi; rỗng nghĩa là hợp lệ.
import { ADD_ONS, ROOM_TYPES, TOURS, type Tour } from '../data'
import { departuresFor } from './departures'

export type FieldErrors = Record<string, string>

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const PHONE = /^[+()\d\s-]{8,20}$/

const str = (v: unknown) => (typeof v === 'string' ? v.trim() : '')
const int = (v: unknown) => (typeof v === 'number' && Number.isInteger(v) ? v : Number.NaN)

export const MAX_PARTY = 8

export type BookingInput = {
  tour: string
  date: string
  adults: number
  children: number
  room: (typeof ROOM_TYPES)[number]['id']
  addOns: string[]
  name: string
  email: string
  phone: string
  country: string
  notes: string
  terms: boolean
}

/** Bước 0: ngày đi và số khách. Bước 1: thông tin trưởng nhóm. Bước 2: điều khoản. */
export function validateBookingStep(step: number, input: Record<string, unknown>, today = new Date()): FieldErrors {
  const errors: FieldErrors = {}
  if (step === 0) {
    const tour = TOURS.find((t) => t.slug === str(input.tour))
    if (!tour) errors.tour = 'Vui lòng chọn một cung đường.'
    const adults = int(input.adults)
    const children = int(input.children)
    if (!(adults >= 1)) errors.adults = 'Cần ít nhất 1 người lớn tham gia.'
    if (!(children >= 0)) errors.children = 'Nhập số trẻ em hợp lệ.'
    if (adults + children > MAX_PARTY) errors.adults = `Nhóm trên ${MAX_PARTY} người vui lòng liên hệ để mở đoàn riêng.`
    if (!ROOM_TYPES.some((r) => r.id === input.room)) errors.room = 'Vui lòng chọn loại lều hoặc phòng.'
    const addOns = Array.isArray(input.addOns) ? input.addOns : []
    if (!addOns.every((a) => ADD_ONS.some((o) => o.id === a))) errors.addOns = 'Có dịch vụ đi kèm không hợp lệ.'
    if (tour) {
      const date = str(input.date)
      const dep = departuresFor(tour, today).find((d) => d.date === date)
      if (!date) errors.date = 'Vui lòng chọn ngày khởi hành.'
      else if (!dep) errors.date = 'Đợt khởi hành này không còn mở. Hãy chọn ngày khác.'
      else if (dep.seatsLeft === 0) errors.date = 'Đợt này đã đủ khách. Hãy chọn ngày khác.'
      else if (!errors.adults && adults + (children || 0) > dep.seatsLeft) errors.adults = `Đợt này chỉ còn ${dep.seatsLeft} suất trống.`
    }
  }
  if (step === 1) {
    const name = str(input.name)
    if (name.length < 2) errors.name = 'Nhập họ tên đầy đủ của người đại diện.'
    else if (name.length > 120) errors.name = 'Họ tên tối đa 120 ký tự.'
    if (!EMAIL.test(str(input.email))) errors.email = 'Nhập địa chỉ email hợp lệ.'
    if (!PHONE.test(str(input.phone))) errors.phone = 'Nhập số điện thoại hợp lệ (vd 0909 123 456).'
    if (!str(input.country)) errors.country = 'Chọn tỉnh/thành phố bạn đang sinh sống.'
    if (str(input.notes).length > 1000) errors.notes = 'Ghi chú tối đa 1.000 ký tự.'
  }
  if (step === 2) {
    if (input.terms !== true) errors.terms = 'Vui lòng xác nhận điều khoản giữ chỗ để tiếp tục.'
  }
  return errors
}

export function validateBooking(input: Record<string, unknown>, today = new Date()): FieldErrors {
  return { ...validateBookingStep(2, input, today), ...validateBookingStep(1, input, today), ...validateBookingStep(0, input, today) }
}

export function quote(tour: Tour, price: number, input: Pick<BookingInput, 'adults' | 'children' | 'room' | 'addOns'>) {
  const room = ROOM_TYPES.find((r) => r.id === input.room) ?? ROOM_TYPES[0]
  const childPrice = Math.round((price * 0.75) / 10000) * 10000
  const base = price * input.adults + childPrice * input.children
  const supplement = Math.round((base * room.supplement) / 10000) * 10000
  const party = input.adults + input.children
  const extras = ADD_ONS.filter((a) => input.addOns.includes(a.id)).map((a) => ({
    ...a,
    total: a.id === 'guide' ? a.price * tour.days : a.price * party,
  }))
  const total = base + supplement + extras.reduce((s, e) => s + e.total, 0)
  return { childPrice, base, supplement, extras, total, deposit: Math.round((total * 0.2) / 10000) * 10000 }
}

export function validateEnquiry(input: Record<string, unknown>): FieldErrors {
  const errors: FieldErrors = {}
  if (str(input.name).length < 2) errors.name = 'Nhập họ tên của bạn.'
  if (!EMAIL.test(str(input.email))) errors.email = 'Nhập địa chỉ email hợp lệ.'
  const phone = str(input.phone)
  if (phone && !PHONE.test(phone)) errors.phone = 'Số điện thoại chưa đúng định dạng.'
  if (!str(input.topic)) errors.topic = 'Chọn nội dung bạn cần trao đổi.'
  const travellers = int(input.travellers)
  if (input.travellers !== undefined && input.travellers !== null && !(travellers >= 1 && travellers <= 40)) errors.travellers = 'Nhập số khách từ 1 đến 40 người.'
  const month = str(input.month)
  if (month && !/^\d{4}-\d{2}$/.test(month)) errors.month = 'Chọn tháng dự kiến đi.'
  const message = str(input.message)
  if (message.length < 10) errors.message = 'Viết thêm vài thông tin để điều hành viên tư vấn sát hơn (tối thiểu 10 ký tự).'
  else if (message.length > 2000) errors.message = 'Nội dung tối đa 2.000 ký tự.'
  return errors
}

export function validateReview(input: Record<string, unknown>): FieldErrors {
  const errors: FieldErrors = {}
  if (str(input.name).length < 2) errors.name = 'Nhập tên của bạn.'
  if (!TOURS.some((t) => t.slug === str(input.tour))) errors.tour = 'Chọn cung đường bạn đã tham gia.'
  const rating = int(input.rating)
  if (!(rating >= 1 && rating <= 5)) errors.rating = 'Chọn mức đánh giá từ 1 đến 5 sao.'
  const title = str(input.title)
  if (title.length < 3) errors.title = 'Thêm tiêu đề ngắn cho đánh giá.'
  else if (title.length > 80) errors.title = 'Tiêu đề tối đa 80 ký tự.'
  const body = str(input.body)
  if (body.length < 20) errors.body = 'Chia sẻ thêm ít nhất 20 ký tự về chuyến đi.'
  else if (body.length > 1500) errors.body = 'Đánh giá tối đa 1.500 ký tự.'
  return errors
}

export function validateSubscribe(input: Record<string, unknown>): FieldErrors {
  return EMAIL.test(str(input.email)) ? {} : { email: 'Nhập địa chỉ email hợp lệ.' }
}

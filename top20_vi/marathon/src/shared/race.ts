// Dùng chung giữa trình duyệt và Worker: cự ly, bảng giá BIB (VNĐ), quy tắc kiểm tra form
// và công thức tính pace. Worker xác thực lại mọi biểu mẫu bằng đúng các hàm này.

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
export const RACE_DATE_ISO = '2027-12-05T03:30:00+07:00'
export const CURRENCY = 'đ'

export type DistanceId = 'marathon' | 'half' | '10k' | '5k'

export type Distance = {
  id: DistanceId
  name: string
  short: string
  km: number
  price: number
  priceTiers: string
  start: string
  cutoff: string
  minAge: number
  capacity: number
  taken: number
  blurb: string
  perks: string[]
}

export const DISTANCES: Distance[] = [
  {
    id: 'marathon',
    name: 'Marathon 42,195 km',
    short: 'Marathon 42,2 km',
    km: 42.195,
    price: 1490000,
    priceTiers: 'Early Bird 1.490.000đ · Tiêu chuẩn 1.790.000đ · Trễ 2.090.000đ',
    start: '03:30',
    cutoff: '6 giờ 30 phút',
    minAge: 18,
    capacity: 6500,
    taken: 5980,
    blurb: 'Cung đường chuẩn AIMS qua 6 quận/TP: Lê Duẩn – Dinh Độc Lập, Đồng Khởi, Bến Bạch Đằng, vượt Cầu Ba Son về đích Empire City Thủ Thiêm.',
    perks: ['BIB gắn chip điện tử & theo dõi trực tuyến', 'Áo thi đấu + Áo Finisher 42,2 km & Huy chương', '8 trạm nước mát – điện giải, 3 trạm gel & mút lạnh', 'Gửi đồ miễn phí tại Làng Marathon Thủ Thiêm'],
  },
  {
    id: 'half',
    name: 'Bán Marathon 21,1 km',
    short: 'Bán Marathon 21,1 km',
    km: 21.0975,
    price: 1190000,
    priceTiers: 'Early Bird 1.190.000đ · Tiêu chuẩn 1.390.000đ · Trễ 1.590.000đ',
    start: '04:30',
    cutoff: '3 giờ 30 phút',
    minAge: 16,
    capacity: 8000,
    taken: 6840,
    blurb: 'Chặng 21,1 km tốc độ cao từ trung tâm Quận 1 đổ ra bờ sông Sài Gòn, qua Cầu Ba Son trước khi mặt trời lên cao.',
    perks: ['BIB gắn chip điện tử & theo dõi trực tuyến', 'Áo thi đấu & Huy chương hoàn thành', '4 trạm nước mát – điện giải & trạm gel km 12', 'Xe trung chuyển miễn phí & gửi đồ tại khu đích'],
  },
  {
    id: '10k',
    name: 'Cự ly 10 km',
    short: '10 km',
    km: 10,
    price: 890000,
    priceTiers: 'Early Bird 890.000đ · Tiêu chuẩn 1.050.000đ · Trễ 1.190.000đ',
    start: '05:30',
    cutoff: '2 giờ',
    minAge: 14,
    capacity: 5500,
    taken: 3920,
    blurb: 'Đường bằng, ít cua gắt, khóa đường hoàn toàn qua trục Đồng Khởi – Bạch Đằng – Cầu Ba Son. Rất đẹp để phá kỷ lục cá nhân (PR).',
    perks: ['BIB gắn chip điện tử tính giờ chuẩn', 'Áo thi đấu & Huy chương hoàn thành', '2 trạm tiếp nước mát & điện giải'],
  },
  {
    id: '5k',
    name: '5 km & Kids Run',
    short: '5 km · Kids Run',
    km: 5,
    price: 690000,
    priceTiers: 'Early Bird 690.000đ · Tiêu chuẩn 790.000đ · Kids Run từ 390.000đ',
    start: '06:15',
    cutoff: '1 giờ 15 phút',
    minAge: 5,
    capacity: 4000,
    taken: 3890,
    blurb: 'Cự ly 5 km cho người mới bắt đầu, nhóm công ty và gia đình (kèm đường chạy Kids Run 1,5 km – 3 km sáng thứ Bảy cho bé 5–14 tuổi).',
    perks: ['Áo chạy chính thức & Huy chương Finisher', 'Khu hoạt động gia đình tại Làng Marathon Thủ Thiêm', 'Tiếp nước, trái cây tươi & khu chụp ảnh về đích'],
  },
]

export const findDistance = (id: unknown) => DISTANCES.find((d) => d.id === id)

export type AddOnId = 'tee' | 'photos' | 'engrave' | 'protect'
export const ADD_ONS: { id: AddOnId; name: string; detail: string; price: number | 'percent' }[] = [
  { id: 'tee', name: 'Áo Singlet thi đấu thoáng khí', detail: 'Vải lưới siêu nhẹ, nhận cùng bộ Race Kit tại Thủ Thiêm.', price: 290000 },
  { id: 'photos', name: 'Gói ảnh đường chạy HD', detail: 'Tự động lọc toàn bộ ảnh theo số BIB, tải về không watermark.', price: 199000 },
  { id: 'engrave', name: 'Khắc tên & thành tích lên huy chương', detail: 'Khắc laser trực tiếp ngay tại khu đích Empire City.', price: 120000 },
  { id: 'protect', name: 'Bảo hiểm hoàn phí BIB', detail: 'Hoàn 100% lệ phí nếu có lý do y tế trước giờ xuất phát 48 giờ.', price: 'percent' },
]
export const PROTECT_PERCENT = 8
export const BOOKING_FEE = 35000

export const SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL'] as const

const roundVnd = (n: number) => Math.round(n / 1000) * 1000

export function priceEntry(distance: DistanceId, addOns: AddOnId[], donation: number) {
  const d = findDistance(distance)!
  const lines: { label: string; amount: number }[] = [{ label: `BIB ${d.short}`, amount: d.price }]
  for (const id of addOns) {
    const a = ADD_ONS.find((x) => x.id === id)
    if (!a) continue
    lines.push({ label: a.name, amount: a.price === 'percent' ? roundVnd((d.price * PROTECT_PERCENT) / 100) : a.price })
  }
  if (donation > 0) lines.push({ label: 'Đóng góp Quỹ Bước Chạy Vì Cộng Đồng', amount: donation })
  lines.push({ label: 'Phí xử lý cổng thanh toán', amount: BOOKING_FEE })
  const total = lines.reduce((s, l) => s + l.amount, 0)
  return { lines, total }
}

/** Đọc chuỗi "3:45", "3:45:00", "45:30" hoặc "52" (phút) ra giây. */
export function parseTime(raw: unknown): number | null {
  if (typeof raw !== 'string') return null
  const s = raw.trim()
  if (!/^\d{1,3}(:\d{1,2}){0,2}$/.test(s)) return null
  const parts = s.split(':').map(Number)
  if (parts.slice(1).some((p) => p >= 60)) return null
  let secs = 0
  if (parts.length === 1) secs = parts[0] * 60
  else if (parts.length === 2) secs = parts[0] * 3600 + parts[1] * 60
  else secs = parts[0] * 3600 + parts[1] * 60 + parts[2]
  return secs > 0 ? secs : null
}

export function formatDuration(totalSeconds: number, opts: { hours?: 'auto' | 'always' } = {}) {
  const t = Math.max(0, Math.round(totalSeconds))
  const h = Math.floor(t / 3600)
  const m = Math.floor((t % 3600) / 60)
  const s = t % 60
  const pad = (n: number) => String(n).padStart(2, '0')
  if (h > 0 || opts.hours === 'always') return `${h}:${pad(m)}:${pad(s)}`
  return `${m}:${pad(s)}`
}

/** Công thức Riegel: dự đoán thành tích ở cự ly d2 từ thành tích ở cự ly d1. */
export const riegel = (t1: number, d1: number, d2: number) => t1 * Math.pow(d2 / d1, 1.06)

/** Xếp nhóm xuất phát (Start Wave / Pen) dựa trên thời gian dự kiến. */
export function waveFor(distance: DistanceId, predicted: number | null) {
  const d = findDistance(distance)!
  if (!predicted) return { wave: 'Nhóm E', start: d.start }
  const perKm = predicted / d.km
  const waves: [number, string, number][] = [
    [275, 'Nhóm A (Elite · Sub 3:15)', 0],
    [320, 'Nhóm B (Sub 3:45)', 5],
    [365, 'Nhóm C (Sub 4:15)', 10],
    [420, 'Nhóm D (Sub 5:00)', 15],
    [Infinity, 'Nhóm E (Về đích)', 20],
  ]
  const [, wave, offset] = waves.find(([limit]) => perKm < limit)!
  const [hh, mm] = d.start.split(':').map(Number)
  const mins = hh * 60 + mm + offset
  return { wave, start: `${String(Math.floor(mins / 60)).padStart(2, '0')}:${String(mins % 60).padStart(2, '0')}` }
}

// ---- Kiểm tra thuật toán Luhn cho thẻ thanh toán demo ----
export function luhn(num: string) {
  const digits = num.replace(/\D/g, '')
  if (digits.length < 13 || digits.length > 19) return false
  let sum = 0
  let alt = false
  for (let i = digits.length - 1; i >= 0; i--) {
    let n = Number(digits[i])
    if (alt) {
      n *= 2
      if (n > 9) n -= 9
    }
    sum += n
    alt = !alt
  }
  return sum % 10 === 0
}
export const DECLINED_CARD = '4000000000000002'

// ---- Kiểm tra biểu mẫu (trình duyệt + Worker) ----
export type Fields = Record<string, string>
const str = (v: unknown) => (typeof v === 'string' ? v.trim() : '')

export type EntryInput = {
  distance?: unknown
  firstName?: unknown
  lastName?: unknown
  email?: unknown
  dob?: unknown
  country?: unknown
  club?: unknown
  predicted?: unknown
  size?: unknown
  emergencyName?: unknown
  emergencyPhone?: unknown
  addOns?: unknown
  donation?: unknown
  card?: unknown
  expiry?: unknown
  cvc?: unknown
  terms?: unknown
}

export function ageOn(dobIso: string, onIso = RACE_DATE_ISO) {
  const dob = new Date(dobIso + 'T00:00:00Z')
  const on = new Date(onIso)
  let age = on.getUTCFullYear() - dob.getUTCFullYear()
  const m = on.getUTCMonth() - dob.getUTCMonth()
  if (m < 0 || (m === 0 && on.getUTCDate() < dob.getUTCDate())) age--
  return age
}

export function validateRunner(b: EntryInput): Fields {
  const f: Fields = {}
  const d = findDistance(b.distance)
  if (!d) f.distance = 'Vui lòng chọn cự ly thi đấu.'
  if (str(b.firstName).length < 1) f.firstName = 'Vui lòng nhập họ và tên đệm.'
  if (str(b.lastName).length < 1) f.lastName = 'Vui lòng nhập tên.'
  if (!EMAIL_RE.test(str(b.email))) f.email = 'Vui lòng nhập địa chỉ email hợp lệ.'
  const dob = str(b.dob)
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dob) || Number.isNaN(Date.parse(dob))) f.dob = 'Vui lòng nhập ngày sinh.'
  else if (d) {
    const age = ageOn(dob)
    if (age < d.minAge) f.dob = `VĐV cự ly này cần đủ từ ${d.minAge} tuổi trở lên tính đến ngày thi đấu.`
    else if (age > 100) f.dob = 'Vui lòng kiểm tra lại năm sinh.'
  }
  if (str(b.country).length < 2) f.country = 'Vui lòng chọn quốc gia.'
  if (str(b.predicted) && parseTime(b.predicted) === null) f.predicted = 'Nhập theo định dạng giờ:phút, ví dụ 3:55.'
  if (!SIZES.includes(str(b.size) as (typeof SIZES)[number])) f.size = 'Vui lòng chọn size áo.'
  if (str(b.emergencyName).length < 2) f.emergencyName = 'Vui lòng nhập tên người liên hệ khẩn cấp.'
  if (!/^\+?[\d\s()-]{7,20}$/.test(str(b.emergencyPhone))) f.emergencyPhone = 'Vui lòng nhập số điện thoại hợp lệ.'
  return f
}

export function validatePayment(b: EntryInput): Fields {
  const f: Fields = {}
  const card = str(b.card).replace(/\s/g, '')
  if (!luhn(card)) f.card = 'Số thẻ demo chưa đúng định dạng (dùng 4242 4242 4242 4242).'
  const exp = str(b.expiry)
  const m = /^(\d{2})\s*\/\s*(\d{2})$/.exec(exp)
  if (!m || Number(m[1]) < 1 || Number(m[1]) > 12) f.expiry = 'Nhập theo định dạng MM/YY.'
  else {
    const end = new Date(Date.UTC(2000 + Number(m[2]), Number(m[1]), 1))
    if (end.getTime() < Date.now()) f.expiry = 'Thẻ này đã hết hạn.'
  }
  if (!/^\d{3,4}$/.test(str(b.cvc))) f.cvc = 'Nhập mã bảo mật 3 hoặc 4 chữ số.'
  if (b.terms !== true) f.terms = 'Bạn cần đồng ý điều lệ và cam kết sức khỏe để tiếp tục.'
  return f
}

export function validateEntry(b: EntryInput): Fields {
  const f = { ...validateRunner(b), ...validatePayment(b) }
  if (b.addOns !== undefined && (!Array.isArray(b.addOns) || b.addOns.some((a) => !ADD_ONS.some((x) => x.id === a)))) f.addOns = 'Tiện ích bổ sung không hợp lệ.'
  const don = Number(b.donation ?? 0)
  if (!Number.isFinite(don) || don < 0 || don > 50000000) f.donation = 'Mức đóng góp từ 0đ đến 50.000.000đ.'
  return f
}

export type VolunteerInput = { name?: unknown; email?: unknown; phone?: unknown; role?: unknown; shift?: unknown; size?: unknown; adult?: unknown; group?: unknown }
export const VOLUNTEER_ROLES = ['water', 'marshal', 'finish', 'bags', 'expo', 'medical'] as const
export const VOLUNTEER_SHIFTS = ['early', 'morning', 'afternoon', 'expo-fri', 'expo-sat'] as const

export function validateVolunteer(b: VolunteerInput): Fields {
  const f: Fields = {}
  if (str(b.name).length < 2) f.name = 'Vui lòng nhập họ và tên.'
  if (!EMAIL_RE.test(str(b.email))) f.email = 'Vui lòng nhập địa chỉ email hợp lệ.'
  if (str(b.phone) && !/^\+?[\d\s()-]{7,20}$/.test(str(b.phone))) f.phone = 'Nhập số điện thoại hợp lệ hoặc để trống.'
  if (!VOLUNTEER_ROLES.includes(str(b.role) as (typeof VOLUNTEER_ROLES)[number])) f.role = 'Vui lòng chọn vị trí hỗ trợ.'
  if (!VOLUNTEER_SHIFTS.includes(str(b.shift) as (typeof VOLUNTEER_SHIFTS)[number])) f.shift = 'Vui lòng chọn ca trực.'
  if (!SIZES.includes(str(b.size) as (typeof SIZES)[number])) f.size = 'Vui lòng chọn size áo.'
  const g = Number(b.group ?? 1)
  if (!Number.isInteger(g) || g < 1 || g > 12) f.group = 'Nhóm tình nguyện viên từ 1 đến 12 người.'
  if (b.adult !== true) f.adult = 'Tình nguyện viên cần từ 16 tuổi trở lên (dưới 18 tuổi có người giám hộ).'
  return f
}

export type CharityInput = { charity?: unknown; name?: unknown; email?: unknown; distance?: unknown; pledge?: unknown; story?: unknown }

export function validateCharity(b: CharityInput, minPledge: number | null): Fields {
  const f: Fields = {}
  if (minPledge === null) f.charity = 'Vui lòng chọn tổ chức thiện nguyện.'
  if (str(b.name).length < 2) f.name = 'Vui lòng nhập họ và tên.'
  if (!EMAIL_RE.test(str(b.email))) f.email = 'Vui lòng nhập địa chỉ email hợp lệ.'
  if (b.distance !== 'marathon' && b.distance !== 'half') f.distance = 'Suất BIB thiện nguyện áp dụng cho Marathon 42,2 km hoặc Bán Marathon 21,1 km.'
  const p = Number(b.pledge)
  if (!Number.isFinite(p) || p <= 0) f.pledge = 'Vui lòng nhập mức cam kết gây quỹ.'
  else if (minPledge !== null && p < minPledge) f.pledge = `Quỹ này yêu cầu mức gây quỹ tối thiểu ${minPledge.toLocaleString('vi-VN')}đ.`
  else if (p > 500000000) f.pledge = 'Vui lòng kiểm tra lại số tiền cam kết.'
  const story = str(b.story)
  if (story.length < 20) f.story = 'Hãy chia sẻ thêm đôi dòng (tối thiểu 20 ký tự).'
  else if (story.length > 1200) f.story = 'Nội dung tối đa 1.200 ký tự.'
  return f
}

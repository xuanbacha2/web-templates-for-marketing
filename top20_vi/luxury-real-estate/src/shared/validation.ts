// Validation shared by the forms (instant feedback) and the Worker (the real
// check). Each validator returns field errors keyed by field name; empty means valid.

export type FieldErrors = Record<string, string>

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const PHONE_RE = /^[+()\d\s.-]{7,20}$/

function str(v: unknown) {
  return typeof v === 'string' ? v.trim() : ''
}

export type EnquiryKind = 'viewing' | 'question' | 'interest' | 'contact' | 'agent'
export const ENQUIRY_KINDS: EnquiryKind[] = ['viewing', 'question', 'interest', 'contact', 'agent']

export type EnquiryInput = {
  kind: EnquiryKind
  name: string
  email: string
  phone?: string
  message?: string
  date?: string
  time?: string
  listingId?: string
  developmentId?: string
  agentId?: string
  unitId?: string
}

function localToday(today: Date) {
  return new Date(today.getFullYear(), today.getMonth(), today.getDate(), 0, 0, 0)
}

export function validateEnquiry(raw: Record<string, unknown>, today = new Date()): { value: EnquiryInput; errors: FieldErrors } {
  const errors: FieldErrors = {}
  const kind = str(raw.kind) as EnquiryKind
  if (!ENQUIRY_KINDS.includes(kind)) errors.kind = 'Chọn nội dung yêu cầu.'
  const name = str(raw.name)
  if (name.length < 2) errors.name = 'Nhập tên của bạn.'
  else if (name.length > 80) errors.name = 'Tên tối đa 80 ký tự.'
  const email = str(raw.email)
  if (!EMAIL_RE.test(email)) errors.email = 'Nhập email hợp lệ.'
  const phone = str(raw.phone)
  if (phone && !PHONE_RE.test(phone)) errors.phone = 'Nhập số điện thoại hợp lệ, hoặc để trống.'
  const message = str(raw.message)
  if ((kind === 'question' || kind === 'contact' || kind === 'agent') && message.length < 10) errors.message = 'Kể thêm một chút (ít nhất 10 ký tự).'
  if (message.length > 2000) errors.message = 'Nội dung tối đa 2.000 ký tự.'
  const date = str(raw.date)
  const time = str(raw.time)
  if (kind === 'viewing') {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) errors.date = 'Chọn ngày xem nhà.'
    else {
      const d = new Date(`${date}T12:00:00`)
      // Allow a day of slack for visitors west of the Worker's clock.
      const t = new Date(localToday(today).getTime() - 86_400_000)
      if (Number.isNaN(d.getTime()) || d < t) errors.date = 'Chọn ngày từ hôm nay trở đi.'
    }
    if (!time) errors.time = 'Chọn giờ.'
  }
  return {
    value: {
      kind,
      name,
      email,
      phone: phone || undefined,
      message: message || undefined,
      date: date || undefined,
      time: time || undefined,
      listingId: str(raw.listingId) || undefined,
      developmentId: str(raw.developmentId) || undefined,
      agentId: str(raw.agentId) || undefined,
      unitId: str(raw.unitId) || undefined,
    },
    errors,
  }
}

export function validateEmail(raw: Record<string, unknown>): FieldErrors {
  return EMAIL_RE.test(str(raw.email)) ? {} : { email: 'Nhập email hợp lệ.' }
}

export function makeReference(prefix: string) {
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
  let out = ''
  const bytes = crypto.getRandomValues(new Uint8Array(6))
  for (const b of bytes) out += alphabet[b % alphabet.length]
  return `${prefix}-${out}`
}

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
  if (!ENQUIRY_KINDS.includes(kind)) errors.kind = 'Choose what this enquiry is about.'
  const name = str(raw.name)
  if (name.length < 2) errors.name = 'Enter your name.'
  else if (name.length > 80) errors.name = 'Keep your name under 80 characters.'
  const email = str(raw.email)
  if (!EMAIL_RE.test(email)) errors.email = 'Enter a valid email address.'
  const phone = str(raw.phone)
  if (phone && !PHONE_RE.test(phone)) errors.phone = 'Enter a valid phone number, or leave it blank.'
  const message = str(raw.message)
  if ((kind === 'question' || kind === 'contact' || kind === 'agent') && message.length < 10) errors.message = 'Tell us a little more (at least 10 characters).'
  if (message.length > 2000) errors.message = 'Keep your message under 2,000 characters.'
  const date = str(raw.date)
  const time = str(raw.time)
  if (kind === 'viewing') {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) errors.date = 'Choose a day for the viewing.'
    else {
      const d = new Date(`${date}T12:00:00`)
      // Allow a day of slack for visitors west of the Worker's clock.
      const t = new Date(localToday(today).getTime() - 86_400_000)
      if (Number.isNaN(d.getTime()) || d < t) errors.date = 'Choose a day from today onwards.'
    }
    if (!time) errors.time = 'Choose a time.'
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
  return EMAIL_RE.test(str(raw.email)) ? {} : { email: 'Enter a valid email address.' }
}

export function makeReference(prefix: string) {
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
  let out = ''
  const bytes = crypto.getRandomValues(new Uint8Array(6))
  for (const b of bytes) out += alphabet[b % alphabet.length]
  return `${prefix}-${out}`
}

// Validation shared by the forms (instant feedback) and the Worker (the
// authority). Each validator returns a map of field -> message; empty = valid.
import { CONTACT, ROLES } from '../data'

export type FieldErrors = Record<string, string>

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const str = (v: unknown) => (typeof v === 'string' ? v.trim() : '')

function isUrl(value: string) {
  try {
    const u = new URL(/^https?:\/\//i.test(value) ? value : `https://${value}`)
    return u.hostname.includes('.')
  } catch {
    return false
  }
}

function person(input: Record<string, unknown>, errors: FieldErrors) {
  const name = str(input.name)
  if (name.length < 2) errors.name = 'Nhập tên bạn.'
  else if (name.length > 120) errors.name = 'Tên tối đa 120 ký tự.'
  if (!EMAIL.test(str(input.email))) errors.email = 'Nhập email hợp lệ.'
}

export type BriefInput = {
  services: string[]
  message: string
  budget: string
  timeline: string
  name: string
  email: string
  company: string
  website: string
}

export function validateBriefStep(step: number, input: Record<string, unknown>): FieldErrors {
  const errors: FieldErrors = {}
  if (step === 0) {
    const services = Array.isArray(input.services) ? input.services : []
    if (!services.length) errors.services = 'Chọn ít nhất một dịch vụ.'
    else if (services.some((s) => !(CONTACT.services as readonly string[]).includes(String(s)))) errors.services = 'Chọn dịch vụ trong danh sách.'
    const message = str(input.message)
    if (message.length < 20) errors.message = 'Kể thêm một chút (ít nhất 20 ký tự).'
    else if (message.length > 3000) errors.message = 'Tối đa 3.000 ký tự.'
  }
  if (step === 1) {
    if (!(CONTACT.budgets as readonly string[]).includes(str(input.budget))) errors.budget = 'Chọn khoảng ngân sách.'
    if (!(CONTACT.timelines as readonly string[]).includes(str(input.timeline))) errors.timeline = 'Chọn thời gian.'
  }
  if (step === 2) {
    person(input, errors)
    if (str(input.company).length > 120) errors.company = 'Tên công ty tối đa 120 ký tự.'
    const website = str(input.website)
    if (website && !isUrl(website)) errors.website = 'Nhập địa chỉ web hợp lệ, ví dụ congty.vn.'
  }
  return errors
}

export function validateBrief(input: Record<string, unknown>): FieldErrors {
  return { ...validateBriefStep(0, input), ...validateBriefStep(1, input), ...validateBriefStep(2, input) }
}

export function validateApplication(input: Record<string, unknown>): FieldErrors {
  const errors: FieldErrors = {}
  if (!ROLES.some((r) => r.slug === str(input.role))) errors.role = 'Vị trí này đã đóng.'
  person(input, errors)
  const portfolio = str(input.portfolio)
  if (!portfolio) errors.portfolio = 'Thêm link hồ sơ hoặc showreel.'
  else if (!isUrl(portfolio)) errors.portfolio = 'Nhập link hợp lệ, ví dụ behance.net/ban.'
  if (str(input.note).length > 1500) errors.note = 'Ghi chú tối đa 1.500 ký tự.'
  if (input.consent !== true) errors.consent = 'Vui lòng đồng ý để chúng tôi giữ hồ sơ.'
  return errors
}

export function validateSubscribe(input: Record<string, unknown>): FieldErrors {
  return EMAIL.test(str(input.email)) ? {} : { email: 'Nhập email hợp lệ.' }
}

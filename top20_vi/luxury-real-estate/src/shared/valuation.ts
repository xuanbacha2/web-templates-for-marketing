// The instant-estimate model, shared by the valuation page (live estimate as
// you type) and the Worker (POST /api/valuations). Figures are samples: swap
// in your own comparable-sales data.

import type { FieldErrors } from './validation'
import { EMAIL_RE } from './validation'

export const VALUATION_AREAS = [
  { id: 'west-end', label: 'West End', psf: 1180 },
  { id: 'coal-harbour', label: 'Coal Harbour', psf: 1540 },
  { id: 'yaletown', label: 'Yaletown', psf: 1320 },
  { id: 'kitsilano', label: 'Kitsilano', psf: 1260 },
  { id: 'british-properties', label: 'British Properties', psf: 1020 },
  { id: 'dundarave', label: 'Dundarave', psf: 1380 },
  { id: 'lonsdale', label: 'Central Lonsdale', psf: 940 },
  { id: 'whistler', label: 'Whistler Village', psf: 1110 },
  { id: 'victoria', label: 'Downtown Victoria', psf: 760 },
] as const

export const VALUATION_TYPES = [
  { id: 'condo', label: 'Condo', factor: 1 },
  { id: 'townhouse', label: 'Townhouse', factor: 0.97 },
  { id: 'house', label: 'Detached house', factor: 1.12 },
  { id: 'penthouse', label: 'Penthouse', factor: 1.28 },
] as const

const CONDITION: Record<string, number> = { 'needs-work': 0.86, good: 1, renovated: 1.08, new: 1.14 }
const EXTRAS: Record<string, number> = { view: 0.09, parking: 0.025, outdoor: 0.04, suite: 0.06 }

export type ValuationInput = {
  area: string
  type: string
  sqft: number
  beds: number
  baths: number
  condition: string
  extras: string[]
}

export type Estimate = { low: number; mid: number; high: number; psf: number }

export function estimate(input: ValuationInput): Estimate | null {
  const area = VALUATION_AREAS.find((a) => a.id === input.area)
  const type = VALUATION_TYPES.find((t) => t.id === input.type)
  if (!area || !type || !(input.sqft >= 250 && input.sqft <= 30000)) return null
  const cond = CONDITION[input.condition] ?? 1
  const extras = input.extras.reduce((sum, e) => sum + (EXTRAS[e] ?? 0), 0)
  // Rooms matter a little beyond floor area: a bedroom adds 1.5%, a bath 1%.
  const rooms = 1 + Math.max(0, input.beds - 2) * 0.015 + Math.max(0, input.baths - 1) * 0.01
  const mid = area.psf * type.factor * cond * (1 + extras) * rooms * input.sqft
  const round = (n: number) => Math.round(n / 5000) * 5000
  return { low: round(mid * 0.93), mid: round(mid), high: round(mid * 1.07), psf: Math.round(mid / input.sqft) }
}

export function validateValuation(raw: Record<string, unknown>): {
  value: ValuationInput & { name: string; email: string; address: string }
  errors: FieldErrors
} {
  const errors: FieldErrors = {}
  const s = (v: unknown) => (typeof v === 'string' ? v.trim() : '')
  const n = (v: unknown) => (typeof v === 'number' ? v : s(v) === '' ? NaN : Number(s(v)))
  const area = s(raw.area)
  if (!VALUATION_AREAS.some((a) => a.id === area)) errors.area = 'Choose your neighbourhood.'
  const type = s(raw.type)
  if (!VALUATION_TYPES.some((t) => t.id === type)) errors.type = 'Choose the type of home.'
  const sqft = n(raw.sqft)
  if (!Number.isFinite(sqft) || sqft < 250 || sqft > 30000) errors.sqft = 'Enter the floor area in square feet (250–30,000).'
  const beds = n(raw.beds)
  if (!Number.isInteger(beds) || beds < 0 || beds > 12) errors.beds = 'Choose the number of bedrooms.'
  const baths = n(raw.baths)
  if (!Number.isInteger(baths) || baths < 1 || baths > 12) errors.baths = 'Choose the number of bathrooms.'
  const condition = s(raw.condition)
  if (!(condition in CONDITION)) errors.condition = 'Choose the condition.'
  const extras = Array.isArray(raw.extras) ? raw.extras.filter((e): e is string => typeof e === 'string' && e in EXTRAS) : []
  const name = s(raw.name)
  if (name.length < 2) errors.name = 'Enter your name.'
  const email = s(raw.email)
  if (!EMAIL_RE.test(email)) errors.email = 'Enter a valid email address.'
  const address = s(raw.address)
  if (address.length < 5) errors.address = 'Enter the street address.'
  return { value: { area, type, sqft, beds, baths, condition, extras, name, email, address }, errors }
}

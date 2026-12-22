// Ticket tiers, promo codes and order validation shared by the browser and
// the Worker, so the price a visitor sees is the price the Worker accepts.

export type TierId = 'community' | 'full' | 'team' | 'online'

export type Tier = {
  id: TierId
  name: string
  price: number
  was?: number
  blurb: string
  perks: string[]
  /** Seats left in this release; 0 sells out the tier. */
  left: number
  min?: number
  featured?: boolean
}

export const TIERS: Tier[] = [
  {
    id: 'online',
    name: 'Livestream',
    price: 49,
    blurb: 'Every keynote and main-stage talk, live and on demand.',
    perks: ['All main-stage talks, live', '12-month recordings library', 'Online Q&A channel'],
    left: 900,
  },
  {
    id: 'community',
    name: 'Community',
    price: 299,
    was: 399,
    blurb: 'Two days in the room for students, founders and indie makers.',
    perks: ['Both days, all stages', 'Lunch and coffee', 'Recordings library', 'Proof of eligibility at the door'],
    left: 46,
  },
  {
    id: 'full',
    name: 'Full Pass',
    price: 649,
    was: 849,
    blurb: 'The whole thing: talks, workshops, the after-party and the good seats.',
    perks: ['Both days, all stages', 'Two workshop seats', 'Opening-night party', 'Reserved keynote seating', 'Recordings library'],
    left: 212,
    featured: true,
  },
  {
    id: 'team',
    name: 'Team (5+)',
    price: 549,
    blurb: 'Full Pass benefits at a group rate for five people or more.',
    perks: ['Everything in Full Pass', 'Named seats, swap any time', 'One invoice', 'Team table at lunch'],
    left: 120,
    min: 5,
  },
]

export const PROMOS: Record<string, { percent: number; label: string }> = {
  EARLYBIRD: { percent: 15, label: 'Early-bird 15% off' },
  SPEAKERFRIEND: { percent: 25, label: 'Friend of a speaker 25% off' },
}

export const MAX_QTY = 20

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export function findTier(id: unknown) {
  return TIERS.find((t) => t.id === id)
}

export function findPromo(code: unknown) {
  if (typeof code !== 'string') return undefined
  const key = code.trim().toUpperCase()
  const promo = PROMOS[key]
  return promo ? { code: key, ...promo } : undefined
}

export function priceOrder(tierId: TierId, qty: number, promoCode?: string) {
  const tier = findTier(tierId)!
  const subtotal = tier.price * qty
  const promo = promoCode ? findPromo(promoCode) : undefined
  const discount = promo ? Math.round((subtotal * promo.percent) / 100) : 0
  const fees = Math.round((subtotal - discount) * 0.03)
  return { subtotal, discount, fees, total: subtotal - discount + fees, promo }
}

export type OrderInput = {
  tier?: unknown
  qty?: unknown
  name?: unknown
  email?: unknown
  company?: unknown
  promo?: unknown
}

export type FieldErrors = Partial<Record<'tier' | 'qty' | 'name' | 'email' | 'promo', string>>

export function validateOrder(input: OrderInput): FieldErrors {
  const errors: FieldErrors = {}
  const tier = findTier(input.tier)
  if (!tier) errors.tier = 'Choose a ticket type.'
  const qty = Number(input.qty)
  if (!Number.isInteger(qty) || qty < 1 || qty > MAX_QTY) errors.qty = `Choose between 1 and ${MAX_QTY} tickets.`
  else if (tier?.min && qty < tier.min) errors.qty = `${tier.name} needs at least ${tier.min} tickets.`
  else if (tier && qty > tier.left) errors.qty = tier.left ? `Only ${tier.left} left in this release.` : 'This tier is sold out.'
  const name = typeof input.name === 'string' ? input.name.trim() : ''
  if (name.length < 2) errors.name = 'Enter the ticket holder’s full name.'
  else if (name.length > 80) errors.name = 'Keep the name under 80 characters.'
  const email = typeof input.email === 'string' ? input.email.trim() : ''
  if (!EMAIL_RE.test(email)) errors.email = 'Enter a valid email address.'
  if (typeof input.promo === 'string' && input.promo.trim() && !findPromo(input.promo)) errors.promo = 'That code isn’t valid.'
  return errors
}

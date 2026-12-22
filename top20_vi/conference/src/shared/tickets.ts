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
    name: 'Xem trực tuyến',
    price: 490000,
    blurb: 'Mọi phiên chính và phiên sân khấu chính, xem trực tiếp và xem lại.',
    perks: ['Mọi phiên sân khấu chính, trực tiếp', 'Thư viện bản ghi 12 tháng', 'Kênh hỏi đáp trực tuyến'],
    left: 900,
  },
  {
    id: 'community',
    name: 'Cộng đồng',
    price: 790000,
    was: 990000,
    blurb: 'Hai ngày trong hội trường cho sinh viên, người sáng lập và người làm độc lập.',
    perks: ['Cả hai ngày, mọi sân khấu', 'Ăn trưa và cà phê', 'Thư viện bản ghi', 'Mang giấy tờ chứng minh khi nhận thẻ'],
    left: 46,
  },
  {
    id: 'full',
    name: 'Vé đầy đủ',
    price: 1990000,
    was: 2490000,
    blurb: 'Trọn gói: phiên trình bày, workshop, tiệc tối và chỗ ngồi đẹp.',
    perks: ['Cả hai ngày, mọi sân khấu', 'Hai suất workshop', 'Tiệc tối khai mạc', 'Ghế riêng cho phiên chính', 'Thư viện bản ghi'],
    left: 212,
    featured: true,
  },
  {
    id: 'team',
    name: 'Doanh nghiệp (từ 5 vé)',
    price: 1690000,
    blurb: 'Quyền lợi như vé đầy đủ, giá nhóm từ năm người.',
    perks: ['Mọi quyền lợi vé đầy đủ', 'Ghế có tên, đổi người bất kỳ lúc nào', 'Một hoá đơn duy nhất', 'Bàn riêng ăn trưa cho nhóm'],
    left: 120,
    min: 5,
  },
]

export const PROMOS: Record<string, { percent: number; label: string }> = {
  EARLYBIRD: { percent: 15, label: 'Giá sớm giảm 15%' },
  SPEAKERFRIEND: { percent: 25, label: 'Bạn của diễn giả giảm 25%' },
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

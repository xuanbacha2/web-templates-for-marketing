// Logic tính giá dùng chung giữa trình duyệt và Worker để giỏ hàng, thanh toán
// và máy chủ luôn khớp tuyệt đối. Mọi đơn giá lấy trực tiếp từ `src/data.ts`.
import { BUILDER, COMBO, EXTRA_PATTY, MENU, PROMO_CODES, REWARDS, SITE, type Ingredient, type PromoCode } from '../data'

export interface Build {
  bun: string
  protein: string
  patties: number
  cheese: string
  toppings: string[]
  sauce: string
}

export type CartLine =
  | { key: string; kind: 'item'; itemId: string; qty: number; combo: boolean; extraPatty: boolean; note?: string }
  | { key: string; kind: 'build'; build: Build; qty: number; name: string }
  | { key: string; kind: 'reward'; rewardId: string; qty: 1 }

export type Fulfilment = 'pickup' | 'delivery'

const roundVnd = (n: number) => Math.round(n)

const find = (list: Ingredient[], id: string) => list.find((i) => i.id === id)

/** Trả về danh sách nguyên liệu của món burger tự phối, hoặc null nếu có mã không hợp lệ. */
export function resolveBuild(b: Build) {
  const bun = find(BUILDER.buns, b.bun)
  const protein = find(BUILDER.proteins, b.protein)
  const cheese = find(BUILDER.cheeses, b.cheese)
  const sauce = find(BUILDER.sauces, b.sauce)
  const toppings = b.toppings.map((t) => find(BUILDER.toppings, t))
  if (!bun || !protein || !cheese || !sauce || toppings.some((t) => !t)) return null
  if (!Number.isInteger(b.patties) || b.patties < 1 || b.patties > BUILDER.maxPatties) return null
  if (b.toppings.length > BUILDER.maxToppings || new Set(b.toppings).size !== b.toppings.length) return null
  return { bun, protein, cheese, sauce, toppings: toppings as Ingredient[] }
}

export function buildPrice(b: Build): number {
  const r = resolveBuild(b)
  if (!r) return NaN
  const perPatty = r.protein.price + (r.cheese.price || 0)
  return roundVnd(BUILDER.basePrice + r.bun.price + perPatty * b.patties + r.sauce.price + r.toppings.reduce((s, t) => s + t.price, 0))
}

export function buildKcal(b: Build): number {
  const r = resolveBuild(b)
  if (!r) return 0
  return r.bun.kcal + (r.protein.kcal + r.cheese.kcal) * b.patties + r.sauce.kcal + r.toppings.reduce((s, t) => s + t.kcal, 0)
}

export function lineUnitPrice(line: CartLine): number {
  if (line.kind === 'reward') return 0
  if (line.kind === 'build') return buildPrice(line.build)
  const item = MENU.find((m) => m.id === line.itemId)
  if (!item) return NaN
  let price = item.price
  if (line.combo && item.comboable) price += COMBO.price
  if (line.extraPatty && item.comboable) price += EXTRA_PATTY.price
  return roundVnd(price)
}

export function lineName(line: CartLine): string {
  if (line.kind === 'build') return line.name
  if (line.kind === 'reward') return REWARDS.find((r) => r.id === line.rewardId)?.name ?? 'Quà đổi điểm'
  return MENU.find((m) => m.id === line.itemId)?.name ?? 'Món ăn'
}

export interface PromoCheck {
  promo: PromoCode | null
  discount: number
  error?: string
}

export function evaluatePromo(rawCode: string | undefined, subtotal: number, delivery: number, fulfilment: Fulfilment): PromoCheck {
  const code = (rawCode ?? '').trim().toUpperCase()
  if (!code) return { promo: null, discount: 0 }
  const promo = PROMO_CODES.find((p) => p.code === code)
  if (!promo) return { promo: null, discount: 0, error: 'Mã giảm giá không hợp lệ. Thử SAIGON20 hoặc FREESHIPQ1.' }
  if (promo.minOrder && subtotal < promo.minOrder) {
    return { promo: null, discount: 0, error: `Mã ${promo.code} áp dụng cho đơn từ ${money(promo.minOrder)}.` }
  }
  if (promo.kind === 'freeship') {
    if (fulfilment !== 'delivery') {
      return { promo: null, discount: 0, error: `Mã ${promo.code} chỉ áp dụng khi chọn giao tận nơi.` }
    }
    if (delivery <= 0) {
      return { promo, discount: 0 }
    }
    return { promo, discount: delivery }
  }
  const raw = Math.round((subtotal * promo.value) / 1000) * 1000
  const discount = promo.maxDiscount ? Math.min(raw, promo.maxDiscount) : raw
  return { promo, discount }
}

export interface Totals {
  subtotal: number
  delivery: number
  service: number
  discount: number
  promoCode?: string
  tax: number
  tip: number
  total: number
  points: number
  freeDeliveryLeft: number
}

export function totals(lines: CartLine[], fulfilment: Fulfilment, tip = 0, promoCode?: string): Totals {
  const subtotal = roundVnd(lines.reduce((s, l) => s + lineUnitPrice(l) * l.qty, 0))
  const freeDeliveryLeft = Math.max(0, roundVnd(SITE.freeDeliveryOver - subtotal))
  const delivery = fulfilment === 'delivery' && subtotal > 0 && freeDeliveryLeft > 0 ? SITE.deliveryFee : 0
  const service = roundVnd(subtotal * SITE.serviceFeeRate)
  const promoCheck = evaluatePromo(promoCode, subtotal, delivery, fulfilment)
  const discount = promoCheck.promo ? promoCheck.discount : 0
  const foodDiscount = promoCheck.promo?.kind === 'percent' ? discount : 0
  const taxable = Math.max(0, subtotal - foodDiscount + service)
  const tax = roundVnd(taxable * SITE.taxRate)
  const total = Math.max(0, roundVnd(subtotal + delivery + service + tax + tip - discount))
  const points = Math.floor(Math.max(0, subtotal - foodDiscount) / 1000) * SITE.pointsPer1000Vnd
  return {
    subtotal,
    delivery,
    service,
    discount,
    promoCode: promoCheck.promo?.code,
    tax,
    tip: roundVnd(tip),
    total,
    points,
    freeDeliveryLeft,
  }
}

export function cateringEstimate(perGuest: number, guests: number) {
  const food = roundVnd(perGuest * guests)
  const delivery = food >= 3000000 ? 0 : 250000
  return { food, delivery, total: roundVnd(food + delivery) }
}

export const money = (n: number) => `${Math.round(n).toLocaleString('vi-VN')}đ`

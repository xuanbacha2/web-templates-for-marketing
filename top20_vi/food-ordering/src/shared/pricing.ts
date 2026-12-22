// Logic tính giá dùng chung giữa giao diện (giá hiển thị) và Worker (đối soát server),
// đảm bảo con số VNĐ luôn khớp tuyệt đối.

import { FLASH_DEALS, SITE, bySlug, findPromo, type Dish, type PromoCode } from '../data'

export interface LineInput {
  slug: string
  size?: string
  extras?: string[]
  quantity: number
}

export type Method = 'delivery' | 'pickup'

const roundVnd = (n: number) => Math.round(n)
const roundThousand = (n: number) => Math.round(n / 1000) * 1000

export const dealFor = (slug: string) => FLASH_DEALS.find((d) => d.slug === slug)

/** Giá món sau khi áp Flash Deal (làm tròn nghìn đồng), trước khi cộng phần thêm & topping. */
export function basePrice(dish: Dish): number {
  const deal = dealFor(dish.slug)
  return deal ? roundThousand(dish.price * (1 - deal.off / 100)) : dish.price
}

/** Giá gốc gạch ngang khi có Flash Deal hoặc giá niêm yết so sánh. */
export function wasPrice(dish: Dish): number | undefined {
  return dealFor(dish.slug) ? dish.price : dish.compareAt
}

export function unitPrice(dish: Dish, size?: string, extras: string[] = []): number {
  const sizeDelta = dish.sizes?.find((s) => s.id === size)?.price ?? 0
  const extrasTotal = extras.reduce((n, id) => n + (dish.extras?.find((e) => e.id === id)?.price ?? 0), 0)
  return roundVnd(basePrice(dish) + sizeDelta + extrasTotal)
}

export interface Quote {
  subtotal: number
  discount: number
  deliveryFee: number
  serviceFee: number
  tax: number
  tip: number
  total: number
  promo?: PromoCode
  promoError?: string
}

export const money = (n: number) => `${Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.')}đ`

export function promoProblem(promo: PromoCode | undefined, subtotal: number, method: Method): string | undefined {
  if (!promo) return 'Mã ưu đãi không hợp lệ hoặc đã hết hạn.'
  if (subtotal < promo.minSubtotal) return `Thêm ${money(promo.minSubtotal - subtotal)} nữa để áp dụng mã ${promo.code}.`
  if (promo.kind === 'delivery' && method === 'pickup') return `Mã ${promo.code} chỉ áp dụng cho đơn giao tận nơi.`
  return undefined
}

export function quote(lines: LineInput[], method: Method, promoCode?: string, tip = 0): Quote {
  const subtotal = roundVnd(
    lines.reduce((n, l) => {
      const dish = bySlug(l.slug)
      return dish ? n + unitPrice(dish, l.size, l.extras) * l.quantity : n
    }, 0),
  )
  let deliveryFee = method === 'delivery' && subtotal > 0 && subtotal < SITE.freeDeliveryOver ? SITE.deliveryFee : 0
  let discount = 0
  let promo: PromoCode | undefined
  let promoError: string | undefined
  if (promoCode) {
    const found = findPromo(promoCode)
    promoError = promoProblem(found, subtotal, method)
    if (!promoError && found) {
      promo = found
      if (found.kind === 'percent') discount = roundThousand((subtotal * found.value) / 100)
      if (found.kind === 'flat') discount = Math.min(found.value, subtotal)
      if (found.kind === 'delivery') deliveryFee = 0
    }
  }
  const serviceFee = subtotal > 0 ? roundVnd(subtotal * SITE.serviceFeeRate) : 0
  const tax = roundVnd((subtotal - discount) * SITE.taxRate)
  const total = roundVnd(subtotal - discount + deliveryFee + serviceFee + tax + tip)
  return { subtotal, discount, deliveryFee, serviceFee, tax, tip: roundVnd(tip), total, promo, promoError }
}

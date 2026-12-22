// Giá và tuỳ chọn dùng chung giữa các trang và Worker.
// Worker tính lại giá mỗi đơn từ file này, trình duyệt không sửa được giá.

export const CURRENCY = 'VND'

export const DEVICE = {
  id: 'lumi-bar',
  name: 'Lumi Bar',
  price: 1890000,
  maxQty: 5,
  maxMessage: 32,
} as const

export const BODY_COLOURS = [
  { id: 'chalk', name: 'Trắng Phấn', hex: '#eeebe6', accent: 'Nút màu cam', surcharge: 0 },
  { id: 'graphite', name: 'Than Chì', hex: '#3a3a3d', accent: 'Nút màu cam', surcharge: 120000 },
  { id: 'sage', name: 'Xanh Xô Thơm', hex: '#a9bea0', accent: 'Nút màu kem', surcharge: 120000 },
] as const

export type BodyColourId = (typeof BODY_COLOURS)[number]['id']

export const LED_COLOURS = [
  { id: 'red', name: 'Đỏ tín hiệu', hex: '#ff3b30' },
  { id: 'amber', name: 'Hổ phách', hex: '#ffab1f' },
  { id: 'green', name: 'Bạc hà', hex: '#3cf08a' },
  { id: 'cyan', name: 'Băng', hex: '#46d7ff' },
  { id: 'white', name: 'Trắng ấm', hex: '#fff3e0' },
] as const

export type LedColourId = (typeof LED_COLOURS)[number]['id']

export const ADDONS = [
  { id: 'stand', name: 'Đế nghiêng', detail: 'Gỗ óc chó, nghiêng màn hình 12°', price: 250000 },
  { id: 'sleeve', name: 'Túi chống sốc', detail: 'Vải nỉ, có ngăn đựng cáp', price: 320000 },
  { id: 'caps', name: 'Nắp núm', detail: 'Ba màu anod', price: 150000 },
  { id: 'care', name: 'Gói chăm sóc', detail: 'Ba năm, gồm va đập', price: 390000 },
] as const

export type AddonId = (typeof ADDONS)[number]['id']

export const SHIPPING = {
  standard: { id: 'standard', name: 'Tiêu chuẩn', detail: '2 đến 4 ngày làm việc', price: 35000 },
  express: { id: 'express', name: 'Nhanh', detail: '1 đến 2 ngày làm việc', price: 60000 },
  freeOver: 2000000,
  taxRate: 0.08,
} as const

export type ShippingId = 'standard' | 'express'

export type CartLine = {
  colour: BodyColourId
  led: LedColourId
  message: string
  addons: AddonId[]
  qty: number
}

export function lineKey(line: Omit<CartLine, 'qty'>) {
  return [line.colour, line.led, line.message.trim().toUpperCase(), [...line.addons].sort().join('+')].join('|')
}

export function unitPrice(line: Pick<CartLine, 'colour' | 'addons'>) {
  const colour = BODY_COLOURS.find((c) => c.id === line.colour)
  const extras = line.addons.reduce((sum, id) => sum + (ADDONS.find((a) => a.id === id)?.price ?? 0), 0)
  return DEVICE.price + (colour?.surcharge ?? 0) + extras
}

export function shippingPrice(subtotal: number, method: ShippingId) {
  if (subtotal === 0) return 0
  if (method === 'standard' && subtotal >= SHIPPING.freeOver) return 0
  return SHIPPING[method].price
}

export function totals(lines: CartLine[], method: ShippingId = 'standard') {
  const subtotal = lines.reduce((sum, l) => sum + unitPrice(l) * l.qty, 0)
  const shipping = shippingPrice(subtotal, method)
  const tax = Math.round(subtotal * SHIPPING.taxRate)
  const count = lines.reduce((n, l) => n + l.qty, 0)
  return { subtotal, shipping, tax, total: subtotal + shipping + tax, count }
}

export type Totals = ReturnType<typeof totals>

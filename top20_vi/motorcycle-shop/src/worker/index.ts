import { Hono } from 'hono'

import { DEALERS } from '../data'
import { priceLine, totals, type CartLine } from '../shared/pricing'
import {
  PAYMENT_METHODS,
  str,
  validateAddress,
  validateExperience,
  validateService,
  validateSubscribe,
  validateTestRide,
  type FieldErrors,
} from '../shared/validation'

// The Worker in front of the static site. Form routes validate input with the
// same rules the pages use and return a reference; connect them to email, a
// CRM or a D1 table to keep the bookings. /api/orders reprices the cart from
// the catalogue, so the browser cannot set its own prices. Everything else
// falls through to the built assets (SPA mode).
type Env = {
  ASSETS: Fetcher
}

const app = new Hono<{ Bindings: Env }>()

const reference = (prefix: string) => `${prefix}-${Math.random().toString(36).slice(2, 8).toUpperCase()}`

async function readBody(req: Request): Promise<Record<string, unknown> | null> {
  try {
    const body = await req.json()
    return body && typeof body === 'object' && !Array.isArray(body) ? (body as Record<string, unknown>) : null
  } catch {
    return null
  }
}

const invalid = (fieldErrors: FieldErrors) => Response.json({ error: 'Vui lòng kiểm tra lại các mục đang báo đỏ.', fieldErrors }, { status: 422 })
const badJson = () => Response.json({ error: 'Dữ liệu gửi lên không đúng định dạng JSON.' }, { status: 400 })

function parseLines(raw: unknown): CartLine[] | null {
  if (!Array.isArray(raw) || raw.length === 0 || raw.length > 30) return null
  const out: CartLine[] = []
  for (const item of raw) {
    if (!item || typeof item !== 'object') return null
    const l = item as Record<string, unknown>
    const qty = Number(l.qty)
    if (!Number.isInteger(qty) || qty < 1 || qty > 9) return null
    if (l.kind === 'bike') {
      const packs = Array.isArray(l.packs) ? l.packs.map(String) : []
      out.push({ key: str(l.key), kind: 'bike', slug: str(l.slug), qty, paint: str(l.paint), packs })
    } else if (l.kind === 'gear') {
      out.push({ key: str(l.key), kind: 'gear', slug: str(l.slug), qty, size: str(l.size) || undefined })
    } else return null
  }
  return out
}

app.get('/api/health', (c) => c.json({ ok: true }))

app.post('/api/orders', async (c) => {
  const body = await readBody(c.req.raw)
  if (!body) return badJson()
  const lines = parseLines(body.lines)
  if (!lines) return c.json({ error: 'Giỏ hàng trống hoặc dữ liệu không hợp lệ.' }, 400)
  const missing = lines.filter((l) => !priceLine(l))
  if (missing.length) return c.json({ error: 'Một số sản phẩm trong giỏ hiện không còn sẵn hàng. Vui lòng xóa khỏi giỏ và thử lại.', unavailable: missing.map((l) => l.slug) }, 409)
  const over = lines.find((l) => (priceLine(l)?.maxQty ?? 0) < l.qty)
  if (over) return c.json({ error: `Số lượng tồn kho của ${priceLine(over)!.name} không đủ. Vui lòng giảm số lượng.` }, 409)

  const customer = body.customer && typeof body.customer === 'object' ? (body.customer as Record<string, unknown>) : {}
  const errors = validateAddress(customer)
  const sum = totals(lines)
  if (sum.bikeCount > 0 && !DEALERS.some((d) => d.id === str(body.dealer))) errors.dealer = 'Vui lòng chọn showroom Honda DreamWing bàn giao xe.'
  const payment = body.payment && typeof body.payment === 'object' ? (body.payment as Record<string, unknown>) : {}
  const method = str(payment.method)
  if (!PAYMENT_METHODS.some((m) => m.value === method)) errors.payment = 'Vui lòng chọn phương thức thanh toán.'
  else if (method === 'finance' && sum.bikeCount === 0) errors.payment = 'Hình thức trả góp ngân hàng chỉ áp dụng cho đơn đặt xe.'
  else if (method === 'card' && !/^\d{4}$/.test(str(payment.last4))) errors.number = 'Vui lòng nhập số thẻ hợp lệ.'
  if (Object.keys(errors).length) return invalid(errors)

  const { subtotal, shipping, tax, total, dueToday, balance } = sum
  return c.json({ ok: true, id: reference('HB'), totals: { subtotal, shipping, tax, total, dueToday, balance } }, 201)
})

app.post('/api/test-rides', async (c) => {
  const body = await readBody(c.req.raw)
  if (!body) return badJson()
  const errors = validateTestRide(body)
  if (Object.keys(errors).length) return invalid(errors)
  return c.json({ ok: true, reference: reference('TR') }, 201)
})

app.post('/api/service-bookings', async (c) => {
  const body = await readBody(c.req.raw)
  if (!body) return badJson()
  const errors = validateService(body)
  if (Object.keys(errors).length) return invalid(errors)
  return c.json({ ok: true, reference: reference('SV') }, 201)
})

app.post('/api/experiences', async (c) => {
  const body = await readBody(c.req.raw)
  if (!body) return badJson()
  const errors = validateExperience(body)
  if (Object.keys(errors).length) return invalid(errors)
  return c.json({ ok: true, reference: reference('EX') }, 201)
})

app.post('/api/subscribe', async (c) => {
  const body = await readBody(c.req.raw)
  if (!body) return badJson()
  const errors = validateSubscribe(body)
  if (Object.keys(errors).length) return invalid(errors)
  return c.json({ ok: true }, 201)
})

app.all('/api/*', (c) => c.json({ error: 'Không tìm thấy đường dẫn API.' }, 404))

app.all('*', (c) => c.env.ASSETS.fetch(c.req.raw))

export default app

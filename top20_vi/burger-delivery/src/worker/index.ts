import { Hono, type Context } from 'hono'

import { CATERING_PACKAGES, STORES } from '../data'
import { cateringEstimate, totals, type CartLine } from '../shared/pricing'
import { validateCatering, validateEmailOnly, validateJoin, validateOrder, type FieldErrors } from '../shared/validation'

// Worker đứng trước static site để kiểm tra dữ liệu và tính giá mọi biểu mẫu.
// Bản demo không lưu thông tin thanh toán thật.
type Env = { ASSETS: Fetcher }

const app = new Hono<{ Bindings: Env }>()

const reference = (prefix: string) => `${prefix}-${Math.random().toString(36).slice(2, 6).toUpperCase()}${Date.now().toString(36).slice(-3).toUpperCase()}`

async function readJson(c: Context): Promise<Record<string, unknown> | null> {
  if (!c.req.header('content-type')?.includes('application/json')) return null
  const body = await c.req.json().catch(() => null)
  return body && typeof body === 'object' && !Array.isArray(body) ? (body as Record<string, unknown>) : null
}

const invalid = (c: Context, fieldErrors: FieldErrors) => c.json({ error: 'Vui lòng kiểm tra lại các mục được đánh dấu.', fieldErrors }, 422)

app.get('/api/health', (c) => c.json({ ok: true }))

app.post('/api/orders', async (c) => {
  const body = await readJson(c)
  if (!body) return c.json({ error: 'Định dạng đơn hàng cần ở dạng JSON.' }, 400)
  const errors = validateOrder(body)
  if (Object.keys(errors).length) return invalid(c, errors)
  const lines = body.lines as CartLine[]
  const promoCode = typeof body.promoCode === 'string' ? body.promoCode : undefined
  const priced = totals(lines, body.fulfilment as 'pickup' | 'delivery', body.tip as number, promoCode)
  const store = STORES.find((s) => s.id === body.storeId)!
  const minutes = body.fulfilment === 'delivery' ? 25 : 12
  return c.json({ ok: true, reference: reference('BNSG'), totals: priced, store: store.id, readyInMinutes: minutes, placedAt: new Date().toISOString() }, 201)
})

app.post('/api/catering', async (c) => {
  const body = await readJson(c)
  if (!body) return c.json({ error: 'Định dạng yêu cầu cần ở dạng JSON.' }, 400)
  const errors = validateCatering(body)
  if (Object.keys(errors).length) return invalid(c, errors)
  const pkg = CATERING_PACKAGES.find((p) => p.id === body.packageId)!
  return c.json({ ok: true, reference: reference('TIEC'), estimate: cateringEstimate(pkg.perGuest, Number(body.guests)) }, 201)
})

app.post('/api/rewards/join', async (c) => {
  const body = await readJson(c)
  if (!body) return c.json({ error: 'Định dạng biểu mẫu cần ở dạng JSON.' }, 400)
  const errors = validateJoin(body)
  if (Object.keys(errors).length) return invalid(c, errors)
  return c.json({ ok: true, memberId: reference('TV') }, 201)
})

app.post('/api/newsletter', async (c) => {
  const body = await readJson(c)
  if (!body) return c.json({ error: 'Định dạng biểu mẫu cần ở dạng JSON.' }, 400)
  const errors = validateEmailOnly(body)
  if (Object.keys(errors).length) return invalid(c, errors)
  return c.json({ ok: true }, 201)
})

app.all('/api/*', (c) => c.json({ error: 'Không tìm thấy đường dẫn.' }, 404))

app.all('*', (c) => c.env.ASSETS.fetch(c.req.raw))

export default app

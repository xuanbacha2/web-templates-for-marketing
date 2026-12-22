import { Hono } from 'hono'

import { CATEGORIES, MENU, findPromo } from '../data'
import { basePrice, promoProblem, quote, type LineInput, type Method } from '../shared/pricing'
import {
  validateContact,
  validateLines,
  validateOrder,
  validateReview,
  validateSubscribe,
  type FieldErrors,
} from '../shared/validation'

// Worker đứng trước ứng dụng tĩnh: đối soát dữ liệu đặt món và tính giá VNĐ trên server.
// Phiên bản Concept Demo không thu tiền thật và không lưu thông tin thẻ thanh toán.
type Env = { ASSETS: Fetcher }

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

const invalid = (fieldErrors: FieldErrors) => Response.json({ error: 'Vui lòng kiểm tra lại các mục được đánh dấu.', fieldErrors }, { status: 422 })
const badJson = () => Response.json({ error: 'Dữ liệu gửi lên chưa đúng định dạng JSON.' }, { status: 400 })

app.get('/api/health', (c) => c.json({ ok: true }))

app.get('/api/menu', (c) =>
  c.json({
    categories: CATEGORIES,
    dishes: MENU.map((d) => ({ slug: d.slug, name: d.name, category: d.category, price: basePrice(d), listPrice: d.price })),
  }),
)

app.post('/api/promo', async (c) => {
  const body = await readBody(c.req.raw)
  if (!body) return badJson()
  const code = typeof body.code === 'string' ? body.code : ''
  const method: Method = body.method === 'pickup' ? 'pickup' : 'delivery'
  const linesError = validateLines(body.lines)
  if (linesError) return invalid({ lines: linesError })
  const lines = body.lines as LineInput[]
  const promo = findPromo(code)
  const problem = promoProblem(promo, quote(lines, method).subtotal, method)
  if (problem) return invalid({ code: problem })
  const q = quote(lines, method, code)
  return c.json({ ok: true, code: promo!.code, title: promo!.title, discount: q.discount, deliveryFee: q.deliveryFee })
})

app.post('/api/orders', async (c) => {
  const body = await readBody(c.req.raw)
  if (!body) return badJson()
  const errors = validateOrder(body)
  const method = body.method as Method
  const lines = (body.lines ?? []) as LineInput[]
  let promoCode: string | undefined
  if (!errors.lines && typeof body.promo === 'string' && body.promo.trim()) {
    const problem = promoProblem(findPromo(body.promo), quote(lines, method).subtotal, method)
    if (problem) errors.promo = problem
    else promoCode = body.promo
  }
  if (Object.keys(errors).length) return invalid(errors)
  const q = quote(lines, method, promoCode, Number(body.tip ?? 0))
  return c.json({ ok: true, reference: reference('PLT'), quote: { ...q, promo: q.promo?.code } }, 201)
})

app.post('/api/reviews', async (c) => {
  const body = await readBody(c.req.raw)
  if (!body) return badJson()
  const errors = validateReview(body)
  if (Object.keys(errors).length) return invalid(errors)
  return c.json({ ok: true, reference: reference('DG') }, 201)
})

app.post('/api/contact', async (c) => {
  const body = await readBody(c.req.raw)
  if (!body) return badJson()
  const errors = validateContact(body)
  if (Object.keys(errors).length) return invalid(errors)
  return c.json({ ok: true, reference: reference('LH') }, 201)
})

app.post('/api/subscribe', async (c) => {
  const body = await readBody(c.req.raw)
  if (!body) return badJson()
  const errors = validateSubscribe(body)
  if (Object.keys(errors).length) return invalid(errors)
  return c.json({ ok: true }, 201)
})

app.all('/api/*', (c) => c.json({ error: 'Không tìm thấy endpoint.' }, 404))

app.all('*', (c) => c.env.ASSETS.fetch(c.req.raw))

export default app

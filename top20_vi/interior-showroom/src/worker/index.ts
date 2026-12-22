import { Hono } from 'hono'

import { PRODUCTS } from '../content'
import { slotsFor, validateConsultation, validateQuote, validateSubscribe, type FieldErrors } from '../shared/validation'

// The Worker in front of the static site. The form routes validate input and
// return a reference; connect them to email, a CRM or a D1 table to keep the
// requests. Everything else falls through to the built assets (SPA mode).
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

const invalid = (fieldErrors: FieldErrors) => Response.json({ error: 'Please check the highlighted fields.', fieldErrors }, { status: 422 })
const badJson = () => Response.json({ error: 'Send a JSON object.' }, { status: 400 })

app.get('/api/health', (c) => c.json({ ok: true }))

app.get('/api/products', (c) =>
  c.json({ products: PRODUCTS.map(({ slug, name, category, material, price, leadTime }) => ({ slug, name, category, material, price, leadTime })) }),
)

// Open appointment times for one day of the showroom diary.
app.get('/api/slots', (c) => {
  const date = c.req.query('date') ?? ''
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return c.json({ error: 'Pass ?date=YYYY-MM-DD.' }, 400)
  return c.json({ date, slots: slotsFor(date) })
})

// "Book a visit" consultation request.
app.post('/api/consultations', async (c) => {
  const body = await readBody(c.req.raw)
  if (!body) return badJson()
  const errors = validateConsultation(body)
  if (Object.keys(errors).length) return invalid(errors)
  const slot = slotsFor(String(body.date)).find((s) => s.time === body.time)
  if (!slot?.available) return invalid({ time: 'That time has just been taken. Choose another.' })
  return c.json({ ok: true, reference: reference('HH') }, 201)
})

// Danh sách báo giá request.
app.post('/api/quotes', async (c) => {
  const body = await readBody(c.req.raw)
  if (!body) return badJson()
  const errors = validateQuote(body)
  if (Object.keys(errors).length) return invalid(errors)
  return c.json({ ok: true, reference: reference('QT') }, 201)
})

// Footer newsletter signup.
app.post('/api/subscribe', async (c) => {
  const body = await readBody(c.req.raw)
  if (!body) return badJson()
  const errors = validateSubscribe(body)
  if (Object.keys(errors).length) return invalid(errors)
  return c.json({ ok: true }, 201)
})

app.all('/api/*', (c) => c.json({ error: 'Không tìm thấy' }, 404))

app.all('*', (c) => c.env.ASSETS.fetch(c.req.raw))

export default app

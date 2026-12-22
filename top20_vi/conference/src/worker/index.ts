import { Hono } from 'hono'

import { EMAIL_RE, findPromo, findTier, priceOrder, validateOrder, type OrderInput, type TierId } from '../shared/tickets'

// The Worker in front of the static site. Every form posts here and is
// validated with the same rules the browser uses (src/shared/tickets.ts).
// Nothing is stored: wire the handlers to your ticketing provider, email
// tool or a D1 table when you go live.
type Env = {
  ASSETS: Fetcher
}

const app = new Hono<{ Bindings: Env }>()

async function body<T>(req: Request): Promise<T> {
  try {
    return (await req.json()) as T
  } catch {
    return {} as T
  }
}

app.get('/api/health', (c) => c.json({ ok: true }))

// Promo code check used by checkout's "Apply" button.
app.post('/api/promo', async (c) => {
  const { code } = await body<{ code?: unknown }>(c.req.raw)
  const promo = findPromo(code)
  if (!promo) return c.json({ error: 'That code isn’t valid.' }, 400)
  return c.json({ ok: true, code: promo.code, percent: promo.percent, label: promo.label })
})

// Demo checkout. Card details never leave the browser; the Worker prices
// the order itself and returns a booking reference.
app.post('/api/orders', async (c) => {
  const input = await body<OrderInput>(c.req.raw)
  const errors = validateOrder(input)
  if (Object.keys(errors).length) return c.json({ error: 'Check the highlighted fields.', fields: errors }, 400)
  const tier = findTier(input.tier)!
  const qty = Number(input.qty)
  const price = priceOrder(tier.id as TierId, qty, typeof input.promo === 'string' ? input.promo : undefined)
  const ref = 'ASM-' + crypto.randomUUID().replace(/-/g, '').slice(0, 6).toUpperCase()
  return c.json({ ok: true, ref, tier: tier.id, qty, total: price.total, discount: price.discount, fees: price.fees }, 201)
})

app.post('/api/subscribe', async (c) => {
  const { email } = await body<{ email?: unknown }>(c.req.raw)
  if (typeof email !== 'string' || !EMAIL_RE.test(email.trim())) return c.json({ error: 'Enter a valid email address.' }, 400)
  return c.json({ ok: true })
})

app.post('/api/sponsor-enquiry', async (c) => {
  const b = await body<{ name?: unknown; email?: unknown; company?: unknown; package?: unknown; message?: unknown }>(c.req.raw)
  const fields: Record<string, string> = {}
  if (typeof b.name !== 'string' || b.name.trim().length < 2) fields.name = 'Enter your name.'
  if (typeof b.email !== 'string' || !EMAIL_RE.test(b.email.trim())) fields.email = 'Enter a valid work email.'
  if (typeof b.company !== 'string' || b.company.trim().length < 2) fields.company = 'Enter your company.'
  if (!['headline', 'stage', 'community', 'unsure'].includes(String(b.package))) fields.package = 'Pick a package.'
  if (typeof b.message === 'string' && b.message.length > 2000) fields.message = 'Keep it under 2,000 characters.'
  if (Object.keys(fields).length) return c.json({ error: 'Check the highlighted fields.', fields }, 400)
  return c.json({ ok: true }, 201)
})

app.all('/api/*', (c) => c.json({ error: 'Not found' }, 404))

app.all('*', (c) => c.env.ASSETS.fetch(c.req.raw))

export default app

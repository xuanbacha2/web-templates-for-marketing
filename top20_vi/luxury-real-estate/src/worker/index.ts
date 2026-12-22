import { Hono } from 'hono'

import { AGENTS, DEVELOPMENTS, LISTINGS } from '../content'
import { estimate, validateValuation } from '../shared/valuation'
import { makeReference, validateEmail, validateEnquiry } from '../shared/validation'

// The Worker in front of the static site. Every form posts here; the routes
// validate and answer with a reference but store nothing. Connect them to your
// CRM, email provider or a D1 table to keep leads.
type Env = {
  ASSETS: Fetcher
}

const app = new Hono<{ Bindings: Env }>()

async function readJson(req: Request): Promise<Record<string, unknown> | null> {
  try {
    const body = await req.json()
    return body && typeof body === 'object' && !Array.isArray(body) ? (body as Record<string, unknown>) : null
  } catch {
    return null
  }
}

const badJson = { error: 'Send a JSON object.' }
const invalid = (fieldErrors: Record<string, string>) => ({ error: 'Check the highlighted fields.', fieldErrors })

app.get('/api/health', (c) => c.json({ ok: true }))

// Viewing requests, listing questions, development interest, agent messages
// and the general contact form.
app.post('/api/enquiries', async (c) => {
  const body = await readJson(c.req.raw)
  if (!body) return c.json(badJson, 400)
  const { value, errors } = validateEnquiry(body)
  if (Object.keys(errors).length) return c.json(invalid(errors), 422)
  if (value.listingId && !LISTINGS.some((l) => l.id === value.listingId)) return c.json({ error: 'That listing is no longer available.' }, 404)
  if (value.agentId && !AGENTS.some((a) => a.id === value.agentId)) return c.json({ error: 'That agent was not found.' }, 404)
  if (value.developmentId) {
    const dev = DEVELOPMENTS.find((d) => d.id === value.developmentId)
    if (!dev) return c.json({ error: 'That development was not found.' }, 404)
    const unit = value.unitId ? dev.units.find((u) => u.id === value.unitId) : undefined
    if (value.unitId && !unit) return c.json({ error: 'That home was not found.' }, 404)
    if (unit && unit.status === 'sold') return c.json({ error: `${unit.id} has sold. Choose another home or register for the next release.` }, 409)
  }
  return c.json({ ok: true, reference: makeReference('CE'), receivedAt: new Date().toISOString() }, 201)
})

// Instant estimate plus a request for an in-person valuation.
app.post('/api/valuations', async (c) => {
  const body = await readJson(c.req.raw)
  if (!body) return c.json(badJson, 400)
  const { value, errors } = validateValuation(body)
  if (Object.keys(errors).length) return c.json(invalid(errors), 422)
  const result = estimate(value)
  if (!result) return c.json(invalid({ sqft: 'We could not estimate this home.' }), 422)
  return c.json({ ok: true, reference: makeReference('VAL'), estimate: result }, 201)
})

// Email alerts for a saved search.
app.post('/api/alerts', async (c) => {
  const body = await readJson(c.req.raw)
  if (!body) return c.json(badJson, 400)
  const errors = validateEmail(body)
  const name = typeof body.name === 'string' ? body.name.trim() : ''
  if (name.length < 2 || name.length > 60) errors.name = 'Give the search a name (2–60 characters).'
  if (Object.keys(errors).length) return c.json(invalid(errors), 422)
  return c.json({ ok: true, id: makeReference('AL') }, 201)
})

app.post('/api/subscribe', async (c) => {
  const body = await readJson(c.req.raw)
  if (!body) return c.json(badJson, 400)
  const errors = validateEmail(body)
  if (Object.keys(errors).length) return c.json(invalid(errors), 422)
  return c.json({ ok: true }, 201)
})

app.all('/api/*', (c) => c.json({ error: 'Không tìm thấy' }, 404))

app.all('*', (c) => c.env.ASSETS.fetch(c.req.raw))

export default app

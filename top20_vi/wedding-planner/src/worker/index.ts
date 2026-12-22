import { Hono } from 'hono'

import { VENUES } from '../data'
import { bookableDays, slotsFor, validateConsultation, validateSubscribe, validateViewing, type FieldErrors } from '../shared/validation'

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

app.get('/api/health', (c) => c.json({ ok: true }))

app.get('/api/slots', (c) => {
  const date = c.req.query('date') ?? ''
  if (!bookableDays().includes(date)) return c.json({ error: 'Vui lòng chọn ngày có trong lịch mở.' }, 400)
  return c.json({ date, slots: slotsFor(date) })
})

app.post('/api/consultations', async (c) => {
  const body = await readBody(c.req.raw)
  if (!body) return badJson()
  const errors = validateConsultation(body)
  if (Object.keys(errors).length) return invalid(errors)
  return c.json({ ok: true, reference: reference('MY') }, 201)
})

app.post('/api/viewings', async (c) => {
  const body = await readBody(c.req.raw)
  if (!body) return badJson()
  const errors = validateViewing(body)
  if (!errors.venue && !VENUES.some((v) => v.id === body.venue)) errors.venue = 'Địa điểm này không có trong danh sách.'
  if (Object.keys(errors).length) return invalid(errors)
  return c.json({ ok: true, reference: reference('KS') }, 201)
})

app.post('/api/subscribe', async (c) => {
  const body = await readBody(c.req.raw)
  if (!body) return badJson()
  const errors = validateSubscribe(body)
  if (Object.keys(errors).length) return invalid(errors)
  return c.json({ ok: true }, 201)
})

app.all('/api/*', (c) => c.json({ error: 'Không tìm thấy đường dẫn' }, 404))

app.all('*', (c) => c.env.ASSETS.fetch(c.req.raw))

export default app

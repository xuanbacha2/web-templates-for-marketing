import { Hono } from 'hono'

import { CONTACT, ROOMS, SPA, TREATMENTS, VENUES } from '../content'
import { formatShort } from '../shared/dates'
import { quoteStay, soldOutNights, type RateId } from '../shared/pricing'
import {
  validateBooking,
  validateContact,
  validateStay,
  validateSubscribe,
  validateTable,
  validateTreatment,
  type FieldErrors,
} from '../shared/validation'

// The Worker in front of the static site. Every form posts here: the routes
// check the input, price the stay and return a reference. Nothing is stored
// yet; connect them to your property-management system, email or a D1 table
// to keep reservations. Everything else falls through to the built assets.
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

const invalid = (fieldErrors: FieldErrors) =>
  Response.json({ error: 'Vui lòng kiểm tra lại các mục được đánh dấu.', fieldErrors }, { status: 422 })
const badJson = () => Response.json({ error: 'Dữ liệu gửi lên không đúng định dạng JSON.' }, { status: 400 })

app.get('/api/health', (c) => c.json({ ok: true }))

/** Prices and availability of every room for a stay: ?checkIn=&checkOut=&adults=&children=&offer= */
app.get('/api/availability', (c) => {
  const q = c.req.query()
  const body = { checkIn: q.checkIn, checkOut: q.checkOut, adults: Number(q.adults ?? 2), children: Number(q.children ?? 0) }
  const errors = validateStay(body)
  if (Object.keys(errors).length) return invalid(errors)
  const guests = body.adults + body.children
  return c.json({
    rooms: ROOMS.map((room) => {
      const quote = quoteStay({ room: room.slug, checkIn: body.checkIn, checkOut: body.checkOut, adults: body.adults, rate: 'flexible', offer: q.offer })
      return {
        slug: room.slug,
        available: soldOutNights(room.slug, body.checkIn, body.checkOut).length === 0,
        fits: guests <= room.maxGuests,
        total: quote?.total ?? null,
      }
    }),
  })
})

app.post('/api/bookings', async (c) => {
  const body = await readBody(c.req.raw)
  if (!body) return badJson()
  const errors = validateBooking(body)
  if (Object.keys(errors).length) return invalid(errors)
  const room = String(body.room)
  const checkIn = String(body.checkIn)
  const checkOut = String(body.checkOut)
  const blocked = soldOutNights(room, checkIn, checkOut)
  if (blocked.length) {
    return c.json(
      { error: `Hạng phòng này đã kín lịch vào ${blocked.map(formatShort).join(', ')}. Vui lòng chọn ngày hoặc phòng khác.`, fieldErrors: { room: 'Đã kín phòng trong khoảng ngày này.' } },
      409,
    )
  }
  const quote = quoteStay({ room, checkIn, checkOut, adults: Number(body.adults), rate: body.rate as RateId, offer: typeof body.offer === 'string' ? body.offer : null })
  if (!quote) return invalid({ room: 'Không thể tính báo giá cho lịch lưu trú này.' })
  return c.json({ ok: true, reference: reference('TD'), total: quote.total, nights: quote.nights, offer: quote.offer?.code ?? null }, 201)
})

app.post('/api/tables', async (c) => {
  const body = await readBody(c.req.raw)
  if (!body) return badJson()
  const errors = validateTable(body)
  if (Object.keys(errors).length) return invalid(errors)
  const venue = VENUES.find((v) => v.id === body.venue)!
  return c.json({ ok: true, reference: reference('BP'), venue: venue.name }, 201)
})

app.post('/api/spa', async (c) => {
  const body = await readBody(c.req.raw)
  if (!body) return badJson()
  const errors = validateTreatment(body, SPA.times)
  if (Object.keys(errors).length) return invalid(errors)
  const treatment = TREATMENTS.find((t) => t.id === body.treatment)!
  return c.json({ ok: true, reference: reference('SP'), treatment: treatment.name }, 201)
})

app.post('/api/contact', async (c) => {
  const body = await readBody(c.req.raw)
  if (!body) return badJson()
  const errors = validateContact(body, CONTACT.subjects)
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

app.all('/api/*', (c) => c.json({ error: 'Không tìm thấy đường dẫn.' }, 404))

app.all('*', (c) => c.env.ASSETS.fetch(c.req.raw))

export default app

import { Hono, type Context } from 'hono'

import { EVENTS } from '../content'
import { chefsSeatsLeft, slotsFor } from '../shared/availability'
import {
  addDaysISO,
  bagTotal,
  todayISO,
  validateAvailability,
  validateChefsTable,
  validateContact,
  validateEventBooking,
  validateReservation,
  validateSubscribe,
  validateTakeaway,
  type BagLine,
  type Errors,
} from '../shared/validation'

type Env = { ASSETS: Fetcher }

const app = new Hono<{ Bindings: Env }>()

const reference = (prefix: string) => `${prefix}-${crypto.randomUUID().replace(/-/g, '').slice(0, 6).toUpperCase()}`

/** Đọc body JSON dạng object, trả về null nếu không hợp lệ. */
async function readJson(c: Context): Promise<Record<string, unknown> | null> {
  if (!c.req.header('content-type')?.includes('application/json')) return null
  const body = await c.req.json().catch(() => null)
  return body && typeof body === 'object' && !Array.isArray(body) ? (body as Record<string, unknown>) : null
}

const invalid = (c: Context, errors: Errors) => c.json({ error: 'Vui lòng kiểm tra các mục được đánh dấu.', errors }, 400)
const badBody = (c: Context) => c.json({ error: 'Dữ liệu gửi lên cần ở định dạng JSON.' }, 400)
const has = (e: Errors) => Object.keys(e).length > 0

/** Ngày hiện tại theo đồng hồ người dùng để khớp lịch địa phương. */
function clientToday(c: Context) {
  const t = c.req.header('x-client-date') ?? ''
  const server = todayISO()
  return /^\d{4}-\d{2}-\d{2}$/.test(t) && t >= addDaysISO(server, -1) && t <= addDaysISO(server, 1) ? t : server
}

app.get('/api/health', (c) => c.json({ ok: true }))

app.get('/api/availability', (c) => {
  const q = { date: c.req.query('date'), party: c.req.query('party') }
  const errors = validateAvailability(q, clientToday(c))
  if (has(errors)) return invalid(c, errors)
  const after = Number(c.req.query('after'))
  const now = Number.isInteger(after) && after >= 0 && after < 1440 ? after : undefined
  return c.json(slotsFor(q.date!, Number(q.party), now))
})

app.post('/api/reservations', async (c) => {
  const body = await readJson(c)
  if (!body) return badBody(c)
  const errors = validateReservation(body, clientToday(c))
  if (has(errors)) return invalid(c, errors)
  const book = slotsFor(String(body.date), Number(body.party))
  const slot = book.status === 'open' ? book.slots.find((s) => s.time === body.time) : undefined
  if (!slot?.available) return c.json({ error: 'Khung giờ này vừa kín bàn.', errors: { time: 'Vui lòng chọn khung giờ khác.' } }, 409)
  return c.json({ ok: true, reference: reference('BM') }, 201)
})

app.post('/api/chefs-table', async (c) => {
  const body = await readJson(c)
  if (!body) return badBody(c)
  const errors = validateChefsTable(body, clientToday(c))
  if (has(errors)) return invalid(c, errors)
  const left = chefsSeatsLeft(String(body.date))
  if (left === null) return invalid(c, { date: 'Quầy bếp trưởng phục vụ Thứ Năm đến Thứ Bảy.' })
  if (Number(body.seats) > left)
    return c.json({ error: left ? `Tối đó chỉ còn ${left} ghế.` : 'Tối đó đã kín ghế.', errors: { seats: 'Chọn ít ghế hơn hoặc đổi buổi khác.' } }, 409)
  return c.json({ ok: true, reference: reference('QB') }, 201)
})

app.post('/api/event-bookings', async (c) => {
  const body = await readJson(c)
  if (!body) return badBody(c)
  const errors = validateEventBooking(body)
  if (has(errors)) return invalid(c, errors)
  const event = EVENTS.find((e) => e.id === body.event)
  if (!event) return invalid(c, { event: 'Sự kiện này không tồn tại.' })
  if (Number(body.seats) > event.seatsLeft)
    return c.json({ error: event.seatsLeft ? `Sự kiện chỉ còn ${event.seatsLeft} chỗ.` : 'Sự kiện đã hết chỗ.', errors: { seats: 'Chọn ít chỗ hơn.' } }, 409)
  return c.json({ ok: true, reference: reference('SK'), total: event.price * Number(body.seats) }, 201)
})

app.post('/api/takeaway-orders', async (c) => {
  const body = await readJson(c)
  if (!body) return badBody(c)
  const errors = validateTakeaway(body, clientToday(c))
  if (has(errors)) return invalid(c, errors)
  const items = (body.items as BagLine[]).map((l) => ({ id: l.id, qty: Number(l.qty) }))
  return c.json({ ok: true, reference: reference('MV'), total: bagTotal(items) }, 201)
})

app.post('/api/contact', async (c) => {
  const body = await readJson(c)
  if (!body) return badBody(c)
  const errors = validateContact(body)
  if (has(errors)) return invalid(c, errors)
  return c.json({ ok: true }, 201)
})

app.post('/api/subscribe', async (c) => {
  const body = await readJson(c)
  if (!body) return badBody(c)
  const errors = validateSubscribe(body)
  if (has(errors)) return invalid(c, errors)
  return c.json({ ok: true })
})

app.all('/api/*', (c) => c.json({ error: 'Không tìm thấy đường dẫn' }, 404))

app.all('*', (c) => c.env.ASSETS.fetch(c.req.raw))

export default app

import { Hono } from 'hono'

import { findCharity } from '../shared/charities'
import { DECLINED_CARD, EMAIL_RE, findDistance, priceEntry, validateCharity, validateEntry, validateVolunteer, waveFor, parseTime, type AddOnId, type CharityInput, type EntryInput, type VolunteerInput } from '../shared/race'
import { categoriesFor, findResult, parseResultQuery, searchResults, RESULTS_YEAR, type ResultDistance } from '../shared/results'

type Env = { ASSETS: Fetcher }

const app = new Hono<{ Bindings: Env }>()

async function body<T>(req: Request): Promise<T> {
  try {
    const json = await req.json()
    return (json && typeof json === 'object' ? json : {}) as T
  } catch {
    return {} as T
  }
}

const ref = (prefix: string) => prefix + '-' + crypto.randomUUID().replace(/-/g, '').slice(0, 6).toUpperCase()

app.get('/api/health', (c) => c.json({ ok: true }))

// Đăng ký BIB demo. Thông tin thẻ chỉ kiểm tra định dạng và không lưu trên máy chủ.
app.post('/api/entries', async (c) => {
  const input = await body<EntryInput>(c.req.raw)
  const fields = validateEntry(input)
  if (Object.keys(fields).length) return c.json({ error: 'Vui lòng kiểm tra lại các mục được đánh dấu đỏ.', fields }, 400)
  if (String(input.card).replace(/\s/g, '') === DECLINED_CARD) return c.json({ error: 'Thẻ bị từ chối (thẻ thử lỗi 4000 0000 0000 0002). Hãy thử bằng thẻ 4242 4242 4242 4242.', fields: { card: 'Thẻ bị từ chối.' } }, 402)
  const distance = findDistance(input.distance)!
  if (distance.taken >= distance.capacity) return c.json({ error: `Cự ly ${distance.short} đã hết suất BIB. Vui lòng chọn cự ly khác.` }, 409)
  const addOns = (Array.isArray(input.addOns) ? input.addOns : []) as AddOnId[]
  const { total } = priceEntry(distance.id, addOns, Number(input.donation ?? 0))
  const wave = waveFor(distance.id, parseTime(input.predicted))
  const bibBase = { marathon: 4000, half: 24000, '10k': 34000, '5k': 50000 }[distance.id]
  const bib = bibBase + Math.floor(Math.random() * 9000)
  return c.json({ ok: true, ref: ref('TCB'), bib, wave: wave.wave, start: wave.start, total }, 201)
})

app.post('/api/volunteers', async (c) => {
  const input = await body<VolunteerInput>(c.req.raw)
  const fields = validateVolunteer(input)
  if (Object.keys(fields).length) return c.json({ error: 'Vui lòng kiểm tra lại các mục được đánh dấu đỏ.', fields }, 400)
  return c.json({ ok: true, ref: ref('TNV') }, 201)
})

app.post('/api/charity-applications', async (c) => {
  const input = await body<CharityInput>(c.req.raw)
  const charity = findCharity(input.charity)
  const fields = validateCharity(input, charity ? charity.minPledge : null)
  if (Object.keys(fields).length) return c.json({ error: 'Vui lòng kiểm tra lại các mục được đánh dấu đỏ.', fields }, 400)
  if (charity && charity.left <= 0) return c.json({ error: `${charity.name} đã hết suất BIB thiện nguyện. Vui lòng chọn quỹ khác.` }, 409)
  return c.json({ ok: true, ref: ref('QCT') }, 201)
})

app.post('/api/subscribe', async (c) => {
  const { email } = await body<{ email?: unknown }>(c.req.raw)
  if (typeof email !== 'string' || !EMAIL_RE.test(email.trim())) return c.json({ error: 'Vui lòng nhập địa chỉ email hợp lệ.' }, 400)
  return c.json({ ok: true }, 201)
})

// Tra cứu kết quả mùa giải 2026
app.get('/api/results', (c) => {
  const parsed = parseResultQuery(new URL(c.req.url).searchParams)
  if (!parsed.ok) return c.json({ error: parsed.error }, 400)
  return c.json({ year: RESULTS_YEAR, categories: categoriesFor(parsed.query.distance), ...searchResults(parsed.query) })
})

app.get('/api/results/:bib', (c) => {
  const raw = c.req.param('bib')
  if (!/^\d{1,6}$/.test(raw)) return c.json({ error: 'Số BIB phải là chữ số.' }, 400)
  const result = findResult(Number(raw))
  if (!result) return c.json({ error: `Không tìm thấy VĐV mang số BIB ${raw} trong mùa giải ${RESULTS_YEAR}.` }, 404)
  return c.json({ year: RESULTS_YEAR, result, field: searchResults({ distance: result.distance as ResultDistance, q: '', gender: '', category: '', page: 1, sort: 'position' }).total })
})

app.all('/api/*', (c) => c.json({ error: 'Không tìm thấy đường dẫn API.' }, 404))

app.all('*', (c) => c.env.ASSETS.fetch(c.req.raw))

export default app

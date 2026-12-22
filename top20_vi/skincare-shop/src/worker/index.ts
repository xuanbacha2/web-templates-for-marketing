import { Hono } from 'hono'

// Worker xử lý xác thực dữ liệu form cho bản Concept Demo Cocoon Vietnam.
type Env = { ASSETS: Fetcher }

const app = new Hono<{ Bindings: Env }>()

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const str = (v: unknown, max = 500) => (typeof v === 'string' ? v.trim().slice(0, max) : '')

async function body(c: { req: { json: <T>() => Promise<T> } }): Promise<Record<string, unknown> | null> {
  const data = await c.req.json<unknown>().catch(() => null)
  return data && typeof data === 'object' && !Array.isArray(data) ? (data as Record<string, unknown>) : null
}

app.get('/api/health', (c) => c.json({ ok: true }))

app.post('/api/orders', async (c) => {
  const b = await body(c)
  if (!b) return c.json({ error: 'Dữ liệu đơn hàng không hợp lệ.' }, 400)
  const fields: Record<string, string> = {}
  if (!EMAIL.test(str(b.email))) fields.email = 'Vui lòng nhập email hợp lệ.'
  if (str(b.name).length < 2) fields.name = 'Vui lòng nhập họ và tên người nhận.'
  if (str(b.address).length < 5) fields.address = 'Vui lòng nhập số nhà, tên đường cụ thể.'
  if (str(b.city).length < 2) fields.city = 'Vui lòng nhập quận/huyện hoặc thành phố.'
  if (str(b.postcode).length < 2) fields.postcode = 'Vui lòng nhập phường/xã hoặc số điện thoại.'
  if (!['standard', 'express'].includes(str(b.shipping))) fields.shipping = 'Vui lòng chọn phương thức giao hàng.'
  const items = Array.isArray(b.items) ? b.items : []
  const validItems = items.filter(
    (i): i is { slug: string; quantity: number } =>
      !!i && typeof i === 'object' && typeof (i as { slug?: unknown }).slug === 'string' && Number.isInteger((i as { quantity?: unknown }).quantity) && (i as { quantity: number }).quantity > 0 && (i as { quantity: number }).quantity <= 20,
  )
  if (!items.length) return c.json({ error: 'Giỏ hàng của bạn đang trống.' }, 400)
  if (validItems.length !== items.length) return c.json({ error: 'Có sản phẩm trong giỏ không hợp lệ.' }, 400)
  if (Object.keys(fields).length) return c.json({ error: 'Vui lòng kiểm tra lại các mục đang báo đỏ.', fields }, 422)
  const reference = `CC-${Date.now().toString(36).toUpperCase().slice(-6)}`
  return c.json({ reference }, 201)
})

app.post('/api/newsletter', async (c) => {
  const b = await body(c)
  if (!b || !EMAIL.test(str(b.email))) return c.json({ error: 'Vui lòng nhập địa chỉ email hợp lệ.', fields: { email: 'Vui lòng nhập địa chỉ email hợp lệ.' } }, 422)
  return c.json({ ok: true }, 201)
})

app.post('/api/contact', async (c) => {
  const b = await body(c)
  if (!b) return c.json({ error: 'Dữ liệu gửi lên không hợp lệ.' }, 400)
  const fields: Record<string, string> = {}
  if (str(b.name).length < 2) fields.name = 'Vui lòng cho biết tên của bạn.'
  if (!EMAIL.test(str(b.email))) fields.email = 'Vui lòng nhập email hợp lệ.'
  if (!str(b.topic)) fields.topic = 'Vui lòng chọn chủ đề cần hỗ trợ.'
  if (str(b.message, 4000).length < 10) fields.message = 'Vui lòng viết tối thiểu 10 ký tự.'
  if (Object.keys(fields).length) return c.json({ error: 'Vui lòng kiểm tra lại các mục đang báo đỏ.', fields }, 422)
  return c.json({ ok: true, ticket: `CC-${Math.floor(10000 + Math.random() * 89999)}` }, 201)
})

app.post('/api/reviews', async (c) => {
  const b = await body(c)
  if (!b) return c.json({ error: 'Dữ liệu đánh giá không hợp lệ.' }, 400)
  const fields: Record<string, string> = {}
  const rating = Number(b.rating)
  if (!Number.isInteger(rating) || rating < 1 || rating > 5) fields.rating = 'Vui lòng chọn số sao từ 1 đến 5.'
  if (str(b.name).length < 2) fields.name = 'Vui lòng nhập tên hiển thị.'
  if (str(b.title).length < 3) fields.title = 'Vui lòng nhập tiêu đề ngắn gọn.'
  if (str(b.body, 2000).length < 20) fields.body = 'Vui lòng chia sẻ tối thiểu 20 ký tự.'
  if (!str(b.product)) fields.product = 'Thiếu thông tin sản phẩm.'
  if (Object.keys(fields).length) return c.json({ error: 'Vui lòng kiểm tra lại các mục đang báo đỏ.', fields }, 422)
  return c.json({ ok: true, id: crypto.randomUUID() }, 201)
})

app.all('/api/*', (c) => c.json({ error: 'Không tìm thấy đường dẫn.' }, 404))

app.all('*', (c) => c.env.ASSETS.fetch(c.req.raw))

export default app

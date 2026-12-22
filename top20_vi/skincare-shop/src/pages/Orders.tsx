import { CheckCircle2, Package } from 'lucide-react'
import { Link, useParams } from 'react-router'

import { ProductArt } from '../components/ProductArt'
import { Badge, Button, ButtonLink, Card, Container, EmptyState, SectionHeading } from '../components/ui'
import { bySlug } from '../content'
import { money } from '../lib/money'
import { useStore, type Order } from '../lib/store'
import { useTitle } from '../lib/title'

const status = (o: Order) => {
  const hours = (Date.now() - new Date(o.createdAt).getTime()) / 36e5
  if (hours < 2) return { label: 'Đang xử lý', tone: 'amber' as const }
  if (hours < 72) return { label: 'Đang giao hàng', tone: 'neutral' as const }
  return { label: 'Đã giao thành công', tone: 'success' as const }
}
const date = (iso: string) => new Date(iso).toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric' })

export function OrderConfirmed() {
  const { reference = '' } = useParams()
  const { orders } = useStore()
  const order = orders.find((o) => o.reference === reference)
  useTitle(order ? `Đơn hàng ${order.reference}` : 'Không tìm thấy đơn hàng')
  if (!order)
    return (
      <Container className="mt-12">
        <Card>
          <EmptyState icon={<Package aria-hidden />} title="Không tìm thấy đơn hàng này" body="Đơn hàng mẫu được lưu trực tiếp trên trình duyệt hiện tại. Kiểm tra lại đường dẫn hoặc xem toàn bộ đơn hàng bạn đã đặt." action={<ButtonLink to="/orders">Xem đơn hàng của bạn</ButtonLink>} />
        </Card>
      </Container>
    )
  const firstName = order.name.trim().split(' ').slice(-1)[0]
  return (
    <Container className="mt-10">
      <Card className="mx-auto max-w-3xl p-6 text-center sm:p-12">
        <CheckCircle2 className="mx-auto size-14 text-success" strokeWidth={1.5} aria-hidden />
        <h1 className="mt-5 text-balance text-[34px] font-semibold tracking-[-0.03em] sm:text-[44px]">Cảm ơn bạn, {firstName}</h1>
        <p className="mx-auto mt-3 max-w-md text-pretty text-muted">
          Đơn hàng <strong className="font-semibold text-ink">{order.reference}</strong> đã được ghi nhận trên bản demo. Thông tin xác nhận hiển thị theo email {order.email}.
        </p>
        <OrderBody order={order} />
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <ButtonLink to="/orders">Xem tất cả đơn hàng</ButtonLink>
          <ButtonLink to="/shop" variant="secondary">
            Tiếp tục xem sản phẩm
          </ButtonLink>
        </div>
      </Card>
    </Container>
  )
}

function OrderBody({ order }: { order: Order }) {
  return (
    <div className="mt-8 text-left">
      <ul className="divide-y divide-line border-y border-line">
        {order.items.map((i) => {
          const p = bySlug(i.slug)
          return (
            <li key={`${i.slug}-${i.size}`} className="flex items-center gap-4 py-3">
              <div className="grid size-14 shrink-0 place-items-center rounded-[14px] bg-surface-2 p-1.5">{p && <ProductArt product={p} />}</div>
              <div className="min-w-0 flex-1">
                <p className="truncate font-medium">{i.name}</p>
                <p className="text-[13px] text-muted">
                  {i.size} · SL: {i.quantity}
                </p>
              </div>
              <span className="tabular-nums">{money(i.price * i.quantity)}</span>
            </li>
          )
        })}
      </ul>
      <dl className="mt-4 grid gap-1.5 text-[15px] sm:grid-cols-2">
        <div>
          <dt className="text-muted">Giao tới</dt>
          <dd>{order.address}</dd>
        </div>
        <div className="sm:text-right">
          <dt className="text-muted">
            {order.shipping}
            {order.discount ? ` · Đã giảm ${money(order.discount)}` : ''}
          </dt>
          <dd className="text-[22px] font-semibold tabular-nums">{money(order.total)}</dd>
        </div>
      </dl>
    </div>
  )
}

export function Orders() {
  useTitle('Đơn hàng của bạn')
  const { orders, addMany } = useStore()
  return (
    <Container className="mt-12">
      <SectionHeading as="h1" eyebrow="Tài khoản của bạn" title="Lịch sử đơn hàng" body="Các đơn hàng bạn đã đặt thử trên trình duyệt này. Có thể đặt mua lại cả bộ chỉ với một chạm." />
      {orders.length === 0 ? (
        <Card className="mt-8">
          <EmptyState icon={<Package aria-hidden />} title="Chưa có đơn hàng nào" body="Sau khi hoàn tất bước đặt hàng, trạng thái giao nhận và danh sách sản phẩm sẽ hiển thị tại đây." action={<ButtonLink to="/shop">Xem sản phẩm</ButtonLink>} />
        </Card>
      ) : (
        <ul className="mt-8 space-y-4">
          {orders.map((o) => {
            const s = status(o)
            const orderedProducts = o.items.map((i) => bySlug(i.slug)).filter((p) => !!p)
            return (
              <li key={o.reference}>
                <Card as="article" className="p-6 sm:p-8">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <h2 className="text-[20px] font-medium tracking-[-0.02em]">
                        <Link to={`/order/${o.reference}`} className="hover:underline">
                          {o.reference}
                        </Link>
                      </h2>
                      <p className="text-[14px] text-muted">
                        {date(o.createdAt)} · {o.items.reduce((n, i) => n + i.quantity, 0)} sản phẩm · {money(o.total)}
                      </p>
                    </div>
                    <Badge tone={s.tone}>{s.label}</Badge>
                  </div>
                  <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
                    <div className="flex -space-x-3">
                      {orderedProducts.slice(0, 5).map((p, i) => (
                        <div key={`${p.slug}-${i}`} className="round grid size-14 place-items-center rounded-full bg-surface-2 p-2 ring-4 ring-white">
                          <ProductArt product={p} />
                        </div>
                      ))}
                    </div>
                    <Button variant="secondary" size="sm" onClick={() => addMany(orderedProducts)}>
                      Mua lại bộ này
                    </Button>
                  </div>
                </Card>
              </li>
            )
          })}
        </ul>
      )}
    </Container>
  )
}

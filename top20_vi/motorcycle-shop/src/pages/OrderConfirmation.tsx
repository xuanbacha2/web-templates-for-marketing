import { CheckCircle2, PackageSearch } from 'lucide-react'
import { Link, useParams } from 'react-router'

import { BikeImage, GearImage } from '../components/art/Media'
import { ButtonLink } from '../components/Button'
import { SummaryRows } from '../components/Cart'
import { Card, EmptyState } from '../components/Primitives'
import { BIKES, GEAR } from '../data'
import { cx } from '../lib/cx'
import { longDate, money } from '../lib/format'
import { useStore } from '../lib/store'
import { useDocumentTitle } from '../lib/useDocumentTitle'

const TIMELINE = ['Đã xác nhận', 'Đang chuẩn bị xe', 'Sẵn sàng tại DreamWing'] as const

export function OrderConfirmation() {
  const { id = '' } = useParams()
  const { orders } = useStore()
  const order = orders.find((o) => o.id === id)
  useDocumentTitle(order ? `Đơn hàng ${order.id}` : 'Không tìm thấy đơn hàng')

  if (!order)
    return (
      <div className="container-page pt-10">
        <EmptyState icon={PackageSearch} title="Không tìm thấy đơn hàng này" body="Đơn hàng được lưu trực tiếp trên thiết bị bạn đã đặt. Kiểm tra lại đường dẫn hoặc mở mục Đơn hàng trong tài khoản." action={<ButtonLink to="/account">Đơn hàng của bạn</ButtonLink>} />
      </div>
    )

  const hasBike = order.names.some((n) => n.kind === 'bike')
  const stage = TIMELINE.indexOf(order.status)

  return (
    <div className="container-page pt-4">
      <Card className="mb-[6px] flex flex-col items-start gap-5 p-6 md:flex-row md:items-center md:justify-between md:p-10">
        <div className="flex items-start gap-4">
          <CheckCircle2 className="mt-1 size-10 shrink-0 text-success" strokeWidth={1.5} aria-hidden />
          <div>
            <h1 className="font-display text-[clamp(2rem,1.4rem+1.8vw,3rem)]">Cảm ơn {order.customer.name}.</h1>
            <p className="mt-2 text-lg text-muted">
              Đơn hàng <span className="font-medium text-ink tabular">{order.id}</span> đã được xác nhận. Phiếu xác nhận đang gửi tới {order.customer.email}.
            </p>
          </div>
        </div>
        <ButtonLink to="/models" variant="outline">
          Tiếp tục xem xe
        </ButtonLink>
      </Card>

      <div className="grid grid-cols-[minmax(0,1fr)] items-start gap-[6px] lg:grid-cols-[1.6fr_1fr]">
        <Card className="p-6 md:p-8">
          <h2 className="mb-6 text-xl font-semibold tracking-tight">Tiến độ xử lý</h2>
          <ol className="mb-8 grid gap-3 sm:grid-cols-3">
            {TIMELINE.map((t, i) => (
              <li key={t} className={cx('rounded-[var(--radius-sm)] p-4', i <= stage ? 'bg-ink text-white' : 'bg-canvas')}>
                <p className={cx('text-sm', i <= stage ? 'text-white/70' : 'text-muted')}>Bước {i + 1}</p>
                <p className="font-medium">{t === 'Sẵn sàng tại DreamWing' && !hasBike ? 'Đã bàn giao vận chuyển' : t}</p>
              </li>
            ))}
          </ol>
          <ul className="flex flex-col divide-y divide-line">
            {order.names.map((n, i) => {
              const bike = n.kind === 'bike' ? BIKES.find((b) => b.slug === n.slug) : undefined
              const gear = n.kind === 'gear' ? GEAR.find((g) => g.slug === n.slug) : undefined
              return (
                <li key={i} className="flex items-center gap-4 py-4">
                  <span className="flex size-20 shrink-0 items-center justify-center rounded-[var(--radius-sm)] bg-canvas">
                    {bike && <BikeImage bike={bike} paint={n.paint ?? bike.defaultPaint} className="w-[88%]" />}
                    {gear && <GearImage gear={gear} className="w-[80%]" />}
                  </span>
                  <span className="min-w-0 flex-1">
                    <Link to={`/${n.kind === 'bike' ? 'models' : 'gear'}/${n.slug}`} className="block font-medium hover:underline">
                      {n.name} {n.qty > 1 && <span className="text-muted">× {n.qty}</span>}
                    </Link>
                    <span className="text-sm text-muted">{n.detail}</span>
                  </span>
                  <span className="tabular">{money(n.total)}</span>
                </li>
              )
            })}
          </ul>
        </Card>
        <Card as="aside" className="flex flex-col gap-5 p-6 md:p-8" aria-label="Biên nhận đơn hàng">
          <dl className="grid grid-cols-2 gap-4 text-[15px]">
            <div>
              <dt className="text-muted">Ngày đặt</dt>
              <dd>{longDate(order.createdAt)}</dd>
            </div>
            <div>
              <dt className="text-muted">Thanh toán</dt>
              <dd>{order.payment}</dd>
            </div>
            <div className="col-span-2">
              <dt className="text-muted">{hasBike ? 'Bàn giao tại' : 'Địa chỉ giao'}</dt>
              <dd>{order.delivery}</dd>
            </div>
          </dl>
          <div className="h-px bg-line" />
          <SummaryRows summary={order.totals} />
        </Card>
      </div>
    </div>
  )
}

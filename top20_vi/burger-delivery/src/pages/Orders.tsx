import { Bike, ChefHat, CircleCheck, Flame, Layers, PackageCheck, Receipt, RotateCcw, SearchX } from 'lucide-react'
import { motion } from 'motion/react'
import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router'

import { Button, ButtonLink } from '../components/Button'
import { Badge, EmptyState, PageHero, Progress } from '../components/Display'
import { LineThumb, lineDetail } from '../components/Layout'
import { useToast } from '../components/Overlay'
import { STORES } from '../data'
import { cx, useDocumentTitle } from '../lib/hooks'
import { useStore, type Order } from '../lib/store'
import { lineName, money } from '../shared/pricing'

// Chế độ mô phỏng trực tiếp (Live Tracking): toàn bộ 5 chặng diễn ra trong 2 phút để dễ quan sát.
const STAGES = (o: Order) => [
  { at: 0, label: 'Đã tiếp nhận đơn', icon: Receipt },
  { at: 15, label: 'Đang áp chảo nướng nóng', icon: Flame },
  { at: 45, label: 'Đóng hộp giữ nhiệt', icon: Layers },
  { at: 75, label: o.fulfilment === 'delivery' ? 'Tài xế đang giao nóng' : 'Sẵn sàng tại quầy', icon: o.fulfilment === 'delivery' ? Bike : ChefHat },
  { at: 120, label: o.fulfilment === 'delivery' ? 'Đã giao tận tay' : 'Đã nhận tại quán', icon: PackageCheck },
]

function useElapsed(since: string) {
  const [now, setNow] = useState(() => Date.now())
  useEffect(() => {
    const t = window.setInterval(() => setNow(Date.now()), 1000)
    return () => window.clearInterval(t)
  }, [])
  return Math.max(0, (now - new Date(since).getTime()) / 1000)
}

function useReorder() {
  const { addItem, addBuild, setBagOpen } = useStore()
  const toast = useToast()
  return (o: Order) => {
    for (const l of o.lines) {
      if (l.kind === 'item') addItem(l.itemId, l.qty, { combo: l.combo, extraPatty: l.extraPatty, note: l.note })
      if (l.kind === 'build') addBuild(l.build, l.name, l.qty)
    }
    toast('Đã đưa toàn bộ món của đơn vào giỏ hàng')
    setBagOpen(true)
  }
}

export function OrderTracking() {
  const { reference } = useParams()
  const { orders } = useStore()
  const order = orders.find((o) => o.reference === reference)
  useDocumentTitle(order ? `Đơn ${order.reference}` : 'Không tìm thấy đơn hàng')
  if (!order)
    return (
      <>
        <PageHero title="Không tìm thấy đơn" />
        <div className="container-page mt-20 max-w-[640px]">
          <EmptyState icon={<SearchX aria-hidden />} title="Chưa tìm thấy mã đơn này" body="Lịch sử đơn được lưu trên trình duyệt của bạn. Kiểm tra lại đường dẫn hoặc mở danh sách đơn đã đặt." action={<ButtonLink to="/orders">Đơn của bạn</ButtonLink>} />
        </div>
      </>
    )
  return <Tracking order={order} />
}

function Tracking({ order }: { order: Order }) {
  const elapsed = useElapsed(order.placedAt)
  const stages = STAGES(order)
  const current = stages.reduce((acc, s, i) => (elapsed >= s.at ? i : acc), 0)
  const store = STORES.find((s) => s.id === order.storeId)
  const reorder = useReorder()
  const done = current === stages.length - 1
  const firstName = order.name.split(' ').slice(-1)[0]
  return (
    <>
      <PageHero
        kicker={`Mã đơn ${order.reference}`}
        title={stages[current].label}
        body={
          done
            ? `Chúc ${firstName} ngon miệng! Ghé lại bất kỳ lúc nào khi thèm burger bò nóng.`
            : `${order.fulfilment === 'delivery' ? 'Giao nóng 25 phút' : 'Ghé lấy tại quầy'} từ ${store?.name}. Trạng thái tự động cập nhật theo thời gian thực.`
        }
      />
      <div className="container-page mt-20 grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-start">
        <section className="flex flex-col gap-6 rounded-[var(--radius-xl)] border-2 border-ink bg-cream p-6 sm:p-8" aria-labelledby="progress">
          <h2 id="progress" className="sr-only">
            Tiến độ đơn hàng
          </h2>
          <Progress value={Math.min(elapsed, stages[stages.length - 1].at)} max={stages[stages.length - 1].at} label="Tiến độ chế biến và giao hàng" />
          <ol className="flex flex-col gap-1" aria-live="polite">
            {stages.map((s, i) => {
              const Icon = s.icon
              const state = i < current ? 'done' : i === current ? 'now' : 'next'
              return (
                <li key={s.label} className="flex items-center gap-4 py-2">
                  <motion.span
                    animate={state === 'now' && !done ? { scale: [1, 1.08, 1] } : { scale: 1 }}
                    transition={{ duration: 1.4, repeat: state === 'now' && !done ? Infinity : 0 }}
                    className={cx('flex size-12 shrink-0 items-center justify-center rounded-[var(--radius-sm)] border-2 [&_svg]:size-5', state === 'done' && 'border-ink bg-ink text-cream', state === 'now' && 'border-ketchup bg-ketchup text-cream', state === 'next' && 'border-bun-2 bg-bun text-muted')}
                  >
                    {state === 'done' ? <CircleCheck aria-hidden /> : <Icon aria-hidden />}
                  </motion.span>
                  <span className={cx('condensed text-[22px]', state === 'next' && 'text-muted')}>{s.label}</span>
                  {state === 'now' && !done && <Badge tone="mustard">Hiện tại</Badge>}
                </li>
              )
            })}
          </ol>
          {store && (
            <p className="text-[15px] text-muted">
              {store.name} · {store.street}. Cần hỗ trợ gấp? Gọi thẳng bếp{' '}
              <a className="font-semibold text-ink underline" href={`tel:${store.phone.replace(/\D/g, '')}`}>
                {store.phone}
              </a>
              .
            </p>
          )}
        </section>
        <aside className="flex flex-col gap-4 rounded-[var(--radius-xl)] bg-bun p-6" aria-labelledby="receipt">
          <h2 id="receipt" className="display text-[30px]">
            Biên lai đơn hàng
          </h2>
          <ul className="flex flex-col divide-y-2 divide-bun-2">
            {order.lines.map((l) => (
              <li key={l.key} className="flex items-center gap-3 py-2.5">
                <LineThumb line={l} />
                <div className="min-w-0 flex-1">
                  <p className="condensed truncate text-[18px]">
                    {l.qty > 1 && `${l.qty} × `}
                    {lineName(l)}
                  </p>
                  <p className="truncate text-[13px] text-muted">{lineDetail(l)}</p>
                </div>
              </li>
            ))}
          </ul>
          {order.totals.discount > 0 && (
            <div className="flex items-center justify-between text-[14px] font-semibold text-pickle">
              <span>Đã giảm ({order.totals.promoCode})</span>
              <span>-{money(order.totals.discount)}</span>
            </div>
          )}
          <div className="flex items-baseline justify-between border-t-2 border-ink/15 pt-3">
            <span className="font-semibold">Tổng thanh toán</span>
            <span className="condensed text-[30px]">{money(order.totals.total)}</span>
          </div>
          {order.pointsEarned > 0 && <Badge tone="pickle">+{order.pointsEarned.toLocaleString('vi-VN')} điểm vào ví</Badge>}
          <Button variant="ink" icon={<RotateCcw aria-hidden />} onClick={() => reorder(order)}>
            Đặt lại đơn này
          </Button>
        </aside>
      </div>
    </>
  )
}

export function Orders() {
  useDocumentTitle('Đơn của bạn')
  const { orders } = useStore()
  const reorder = useReorder()
  return (
    <>
      <PageHero kicker="Lưu ngay trên trình duyệt này" title="Đơn của bạn" />
      <div className="container-page mt-20 max-w-[920px]">
        {orders.length === 0 ? (
          <EmptyState icon={<Receipt aria-hidden />} title="Chưa có đơn hàng nào" body="Đặt ngay phần burger bò tươi hoặc gà giòn xốt ớt rim để theo dõi tiến độ bếp làm trực tiếp tại đây." action={<ButtonLink to="/menu">Bắt đầu đặt món</ButtonLink>} />
        ) : (
          <ul className="flex flex-col gap-4">
            {orders.map((o) => {
              const store = STORES.find((s) => s.id === o.storeId)
              const items = o.lines.reduce((s, l) => s + l.qty, 0)
              return (
                <li key={o.reference} className="flex flex-col gap-4 rounded-[var(--radius-lg)] border-2 border-bun-2 bg-cream p-5 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex flex-col gap-1">
                    <Link to={`/orders/${o.reference}`} className="condensed text-[24px] hover:underline">
                      {o.reference}
                    </Link>
                    <p className="text-[14px] text-muted">
                      {new Date(o.placedAt).toLocaleString('vi-VN', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' })} · {o.fulfilment === 'delivery' ? 'Giao tận nơi' : 'Nhận tại quán'} từ {store?.name} · {items} món
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="condensed text-[22px]">{money(o.totals.total)}</span>
                    <ButtonLink to={`/orders/${o.reference}`} variant="outline" size="sm">
                      Theo dõi
                    </ButtonLink>
                    <Button variant="ink" size="sm" icon={<RotateCcw aria-hidden />} onClick={() => reorder(o)}>
                      Đặt lại
                    </Button>
                  </div>
                </li>
              )
            })}
          </ul>
        )}
      </div>
    </>
  )
}

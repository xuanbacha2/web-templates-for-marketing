import { Bike, Check, ChefHat, Package, PartyPopper, Phone, Receipt, RotateCcw, Store, Utensils } from 'lucide-react'
import { motion } from 'motion/react'
import { useLayoutEffect, useRef, useState } from 'react'
import { Link, useParams, useSearchParams } from 'react-router'

import { Button, ButtonLink } from '../components/Button'
import { Badge, EmptyState, Row } from '../components/Display'
import { PageHeader } from '../components/Layout'
import { useToast } from '../components/Overlay'
import { SITE, bySlug } from '../data'
import { cx, useDocumentTitle, useNow } from '../lib/hooks'
import { STAGES, orderStage, secondsLeft, stageLabel, useStore, type Order } from '../lib/store'
import { money } from '../shared/pricing'

const ICONS = [Receipt, ChefHat, Package, Bike, PartyPopper]

const when = (t: number) =>
  new Date(t).toLocaleString('vi-VN', {
    day: '2-digit',
    month: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  })

function useReorder() {
  const { add, setCartOpen } = useStore()
  const toast = useToast()
  return (order: Order) => {
    let n = 0
    for (const l of order.lines) {
      const dish = bySlug(l.slug)
      if (!dish) continue
      add(dish, { quantity: l.quantity })
      n += l.quantity
    }
    toast(`Đã thêm ${n} phần vào giỏ hàng`)
    setCartOpen(true)
  }
}

export function StatusBadge({ order, now }: { order: Order; now: number }) {
  const stage = orderStage(order, now)
  return (
    <Badge tone={stage === 4 ? 'neutral' : stage === 3 ? 'sun' : 'lime'}>
      {stage < 4 && <span className="round size-1.5 rounded-full bg-current motion-safe:animate-pulse" aria-hidden />}
      {stageLabel(order, stage)}
    </Badge>
  )
}

/** Thanh tiến trình đơn hàng theo chiều dọc (di động) / chiều ngang (máy tính). */
export function OrderProgress({ order, stage }: { order: Order; stage: number }) {
  const stages = STAGES.filter((s) => order.method === 'delivery' || s.id !== 'onTheWay')
  const current = stages.findIndex((s) => s.id === STAGES[stage].id)
  return (
    <ol className="grid gap-4 md:grid-cols-[repeat(var(--n),minmax(0,1fr))] md:gap-0" style={{ ['--n' as string]: stages.length }}>
      {stages.map((s, i) => {
        const Icon = ICONS[STAGES.indexOf(s)]
        const done = i < current || current === stages.length - 1
        const active = i === current && current !== stages.length - 1
        const label = s.id === 'ready' && order.method === 'pickup' ? 'Sẵn sàng tại quầy' : s.id === 'delivered' && order.method === 'pickup' ? 'Đã nhận tại quán' : s.label
        return (
          <li key={s.id} className="relative flex items-center gap-4 md:flex-col md:items-start md:gap-3" aria-current={active ? 'step' : undefined}>
            {i > 0 && (
              <span className="absolute top-[-16px] left-[23px] h-4 w-0.5 bg-line md:top-[23px] md:right-[calc(100%-0px)] md:left-[-100%] md:h-0.5 md:w-full" aria-hidden>
                <span className={cx('block size-full origin-left bg-leaf transition-transform duration-[var(--duration-slow)]', i <= current ? 'scale-100' : 'scale-0')} />
              </span>
            )}
            <span
              className={cx(
                'round relative z-10 flex size-12 shrink-0 items-center justify-center rounded-full transition-colors duration-[var(--duration-base)]',
                done && 'bg-leaf text-white',
                active && 'bg-sun text-ink',
                !done && !active && 'bg-card text-faint',
              )}
            >
              {active && <span className="round absolute inset-0 rounded-full bg-sun motion-safe:animate-ping-soft" aria-hidden />}
              {done ? <Check className="relative size-5" strokeWidth={3} aria-hidden /> : <Icon className="relative size-5" aria-hidden />}
            </span>
            <span className="md:pr-4">
              <span className={cx('block text-[15px] font-semibold', !done && !active && 'text-muted')}>{label}</span>
              <span className="block text-[13px] text-muted">{done || active ? s.detail : 'Chặng kế tiếp'}</span>
            </span>
            <span className="sr-only">{done ? '(đã xong)' : active ? '(đang thực hiện)' : '(chưa tới)'}</span>
          </li>
        )
      })}
    </ol>
  )
}

/** Bản đồ lộ trình minh hoạ từ bếp Phúc Lộc Thọ đến địa chỉ nhận cơm. */
function RouteMap({ progress, method }: { progress: number; method: Order['method'] }) {
  const path = 'M60 220 C 140 220, 150 120, 240 120 S 340 60, 420 70 S 520 140, 560 80'
  const ref = useRef<SVGPathElement>(null)
  const [pt, setPt] = useState({ x: 60, y: 220 })
  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    const p = el.getPointAtLength(el.getTotalLength() * progress)
    setPt({ x: p.x, y: p.y })
  }, [progress])
  return (
    <div className="overflow-hidden rounded-[var(--radius-lg)] bg-lime-soft">
      <svg viewBox="0 0 620 280" className="w-full" role="img" aria-label={method === 'delivery' ? 'Bản đồ lộ trình tài xế từ chi nhánh tới địa chỉ nhận' : 'Bản đồ vị trí quầy nhận món'}>
        <defs>
          <pattern id="blocks" width="70" height="70" patternUnits="userSpaceOnUse">
            <rect x="6" y="6" width="58" height="58" rx="10" fill="#fff" opacity=".7" />
          </pattern>
        </defs>
        <rect width="620" height="280" fill="url(#blocks)" />
        <path d="M0 160 H620 M300 0 V280" stroke="#d6e9c2" strokeWidth="16" />
        {method === 'delivery' && (
          <>
            <path ref={ref} d={path} fill="none" stroke="var(--color-forest)" strokeOpacity=".18" strokeWidth="10" strokeLinecap="round" />
            <motion.path d={path} fill="none" stroke="var(--color-leaf)" strokeWidth="10" strokeLinecap="round" initial={false} animate={{ pathLength: progress }} transition={{ duration: 1 }} />
            <circle cx="560" cy="80" r="18" fill="var(--color-tomato)" />
            <path d="M552 80l6 6 10-12" stroke="#fff" strokeWidth="3.5" fill="none" strokeLinecap="round" />
          </>
        )}
        <circle cx="60" cy="220" r="18" fill="var(--color-forest)" />
        <path d="M53 213v8a4 4 0 0 0 4 4v8M61 213v20M66 213c-2 0-3 3-3 7 0 2 1 3 3 3v10" stroke="#f7c32e" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        {method === 'delivery' && progress > 0.03 && progress < 1 && (
          <motion.g initial={false} animate={{ x: pt.x, y: pt.y }} transition={{ duration: 1, ease: 'easeOut' }}>
            <circle r="22" fill="var(--color-sun)" stroke="#fff" strokeWidth="4" />
            <Bike x={-11} y={-11} width={22} height={22} color="var(--color-ink)" />
          </motion.g>
        )}
      </svg>
    </div>
  )
}

export function OrderTracking() {
  const { reference = '' } = useParams()
  const [params] = useSearchParams()
  const { orders } = useStore()
  const now = useNow(1000)
  const reorder = useReorder()
  const order = orders.find((o) => o.reference === reference)
  useDocumentTitle(order ? `Đơn hàng ${order.reference}` : 'Không tìm thấy đơn hàng')

  if (!order)
    return (
      <>
        <PageHeader title="Không tìm thấy đơn hàng" />
        <div className="container-page py-16">
          <EmptyState
            icon={<Receipt aria-hidden />}
            title={`Chưa tìm thấy mã đơn ${reference}`}
            body="Lịch sử đơn hàng được lưu trên thiết bị bạn đã đặt. Kiểm tra lại đường dẫn hoặc xem danh sách đơn gần đây."
            action={
              <ButtonLink to="/orders" variant="leaf">
                Đơn của tôi
              </ButtonLink>
            }
          />
        </div>
      </>
    )

  const stage = orderStage(order, now)
  const left = secondsLeft(order, now)
  const done = stage === 4
  const progress = stage < 3 ? 0.02 : stage === 4 ? 1 : Math.min(0.95, Math.max(0.05, ((now - order.createdAt) / 1000 - 110) / 90))
  const firstDish = order.lines[0]
  const customerShortName = order.name.trim().split(' ').slice(-1)[0] || order.name

  return (
    <>
      <PageHeader
        crumb={
          <Link to="/orders" className="inline-flex min-h-10 items-center hover:text-white">
            ← Đơn của tôi
          </Link>
        }
        title={
          params.get('placed') && !done
            ? `Cảm ơn ${customerShortName}, bếp đang nướng cơm nóng.`
            : done
              ? order.method === 'pickup'
                ? 'Đã nhận món tại quán. Chúc ngon miệng!'
                : 'Đã giao cơm nóng. Chúc bạn ngon miệng!'
              : stageLabel(order, stage)
        }
        body={
          <>
            Mã đơn <span className="font-semibold text-white">{order.reference}</span>, đặt lúc {when(order.createdAt)}.{' '}
            {!done && <>Còn khoảng {Math.ceil(left / 60)} phút trong bản mô phỏng giao hàng trực tiếp.</>}
          </>
        }
      />
      <div className="container-page grid gap-8 py-12 lg:grid-cols-[1.6fr_1fr] lg:py-16">
        <div className="flex flex-col gap-8">
          <section aria-labelledby="progress" className="rounded-[var(--radius-lg)] border p-6 md:p-8">
            <h2 id="progress" className="sr-only">
              Tiến trình đơn hàng
            </h2>
            <div aria-live="polite">
              <OrderProgress order={order} stage={stage} />
            </div>
          </section>
          <RouteMap progress={progress} method={order.method} />
          {done && firstDish && (
            <div className="flex flex-col items-start gap-4 rounded-[var(--radius-lg)] bg-sun-soft p-6 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="text-[18px] font-semibold">Bữa cơm hôm nay thế nào?</h2>
                <p className="text-[15px] text-muted">Nhận xét ngắn của bạn giúp bếp chi nhánh giữ chất lượng tốt hơn mỗi ngày.</p>
              </div>
              {order.review ? (
                <Badge tone="leaf">Cảm ơn bạn đã đánh giá</Badge>
              ) : (
                <ButtonLink to={`/reviews?dish=${firstDish.slug}&order=${order.reference}#write`} variant="leaf">
                  Gửi đánh giá
                </ButtonLink>
              )}
            </div>
          )}
        </div>

        <aside className="flex flex-col gap-6" aria-label="Chi tiết đơn hàng">
          <section className="rounded-[var(--radius-lg)] bg-card p-6">
            <h2 className="text-[18px] font-semibold">{order.method === 'delivery' ? 'Giao đến địa chỉ' : 'Nhận tại chi nhánh'}</h2>
            <p className="mt-2 flex items-start gap-2 text-[15px]">
              {order.method === 'delivery' ? <Bike className="mt-0.5 size-4 shrink-0 text-leaf" aria-hidden /> : <Store className="mt-0.5 size-4 shrink-0 text-leaf" aria-hidden />}
              {order.address ?? SITE.address}
            </p>
            <p className="mt-2 flex items-center gap-2 text-[15px] text-muted">
              <Phone className="size-4 text-leaf" aria-hidden />
              Cần hỗ trợ?{' '}
              <a href={SITE.phoneHref} className="inline-flex min-h-10 items-center font-medium text-ink hover:underline">
                {SITE.phone}
              </a>
            </p>
          </section>
          <section className="rounded-[var(--radius-lg)] bg-card p-6">
            <h2 className="text-[18px] font-semibold">Hoá đơn chi tiết</h2>
            <ul className="mt-3 flex flex-col gap-3">
              {order.lines.map((l, i) => (
                <li key={i} className="flex justify-between gap-3 text-[15px]">
                  <span>
                    <span className="font-medium">
                      {l.quantity} × {l.name}
                    </span>
                    {l.options && <span className="block text-[13px] text-muted">{l.options}</span>}
                  </span>
                  <span className="shrink-0 tabular-nums">{money(l.unit * l.quantity)}</span>
                </li>
              ))}
            </ul>
            <dl className="mt-4 flex flex-col gap-2 border-t border-line-strong/60 pt-4">
              <Row label="Tạm tính" value={money(order.quote.subtotal)} />
              {order.quote.discount > 0 && <Row label={`Giảm giá (${order.quote.promo})`} value={`−${money(order.quote.discount)}`} tone="discount" />}
              {order.method === 'delivery' && <Row label="Phí giao hàng" value={order.quote.deliveryFee ? money(order.quote.deliveryFee) : 'Miễn phí'} />}
              {order.quote.serviceFee + order.quote.tax > 0 && <Row label="Phí dịch vụ & thuế" value={money(order.quote.serviceFee + order.quote.tax)} />}
              {order.quote.tip > 0 && <Row label="Thưởng tài xế" value={money(order.quote.tip)} />}
              <Row label="Tổng cộng" value={money(order.quote.total)} strong className="mt-1 border-t border-line-strong/60 pt-3" />
            </dl>
            <Button variant="outline" className="mt-5 w-full" icon={<RotateCcw className="size-4" aria-hidden />} onClick={() => reorder(order)}>
              Đặt lại đơn này
            </Button>
          </section>
        </aside>
      </div>
    </>
  )
}

export function Orders() {
  useDocumentTitle('Đơn của tôi')
  const { orders } = useStore()
  const now = useNow(5000)
  const reorder = useReorder()
  const active = orders.filter((o) => orderStage(o, now) < 4)
  const past = orders.filter((o) => orderStage(o, now) === 4)

  const card = (o: Order) => (
    <li key={o.reference} className="flex flex-col gap-4 rounded-[var(--radius-md)] border p-5 sm:flex-row sm:items-center sm:justify-between">
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-[16px] font-semibold">{o.reference}</span>
          <StatusBadge order={o} now={now} />
        </div>
        <p className="mt-1 truncate text-[14px] text-muted">{o.lines.map((l) => `${l.quantity} × ${l.name}`).join(', ')}</p>
        <p className="mt-1 text-[13px] text-muted">
          {when(o.createdAt)} · {o.method === 'delivery' ? 'Giao tận nơi' : 'Nhận tại quán'} · {money(o.quote.total)}
        </p>
      </div>
      <div className="flex shrink-0 gap-2">
        <Button variant="ghost" size="sm" onClick={() => reorder(o)} icon={<RotateCcw className="size-4" aria-hidden />}>
          Đặt lại
        </Button>
        <ButtonLink to={`/orders/${o.reference}`} variant={orderStage(o, now) < 4 ? 'leaf' : 'outline'} size="sm">
          {orderStage(o, now) < 4 ? 'Theo dõi đơn' : 'Xem hoá đơn'}
        </ButtonLink>
      </div>
    </li>
  )

  return (
    <>
      <PageHeader title="Đơn hàng của tôi" body="Lưu trực tiếp trên thiết bị này. Theo dõi đơn đang nướng hoặc đặt lại món quen chỉ trong một chạm." />
      <div className="container-page flex flex-col gap-12 py-12 lg:py-16">
        {orders.length === 0 ? (
          <EmptyState
            icon={<Utensils aria-hidden />}
            title="Chưa có đơn hàng nào"
            body="Sau khi đặt món ở bước thanh toán, trạng thái nướng than và giao hàng sẽ hiện trực tiếp tại đây."
            action={
              <ButtonLink to="/menu" variant="leaf">
                Chọn món ngay
              </ButtonLink>
            }
          />
        ) : (
          <>
            {active.length > 0 && (
              <section aria-labelledby="active">
                <h2 id="active" className="mb-4 text-[22px] font-semibold">
                  Đang xử lý
                </h2>
                <ul className="flex flex-col gap-3">{active.map(card)}</ul>
              </section>
            )}
            {past.length > 0 && (
              <section aria-labelledby="past">
                <h2 id="past" className="mb-4 text-[22px] font-semibold">
                  Đơn đã hoàn tất
                </h2>
                <ul className="flex flex-col gap-3">{past.map(card)}</ul>
              </section>
            )}
          </>
        )}
      </div>
    </>
  )
}

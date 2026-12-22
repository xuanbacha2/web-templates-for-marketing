import { CalendarX, Heart, Package } from 'lucide-react'
import { useState } from 'react'
import { Link, useSearchParams } from 'react-router'

import { BikeImage } from '../components/art/Media'
import { Button, ButtonLink } from '../components/Button'
import { Modal } from '../components/Overlay'
import { Badge, Card, EmptyState, PageHeader } from '../components/Primitives'
import { useToast } from '../components/Toast'
import { BIKES, PAINTS } from '../data'
import { cx } from '../lib/cx'
import { longDate, money } from '../lib/format'
import { useStore, type Booking } from '../lib/store'
import { useDocumentTitle } from '../lib/useDocumentTitle'

const TABS = [
  { id: 'orders', label: 'Đơn hàng' },
  { id: 'garage', label: 'Garage' },
  { id: 'bookings', label: 'Lịch hẹn' },
] as const
type Tab = (typeof TABS)[number]['id']

export function Account() {
  useDocumentTitle('Đơn hàng & Garage')
  const [params, setParams] = useSearchParams()
  const tab = (TABS.some((t) => t.id === params.get('tab')) ? params.get('tab') : 'orders') as Tab
  const { orders, garage, bookings } = useStore()
  const counts: Record<Tab, number> = { orders: orders.length, garage: garage.length, bookings: bookings.length }

  return (
    <>
      <PageHeader title="Tài khoản &" accent="Garage" body="Đơn đặt cọc, danh sách xe đã lưu và lịch lái thử/bảo dưỡng được lưu trực tiếp trên trình duyệt này, không cần đăng nhập." />
      <div className="container-page">
        <div role="tablist" aria-label="Danh mục tài khoản" className="mb-6 flex gap-2">
          {TABS.map((t) => (
            <button
              key={t.id}
              role="tab"
              id={`tab-${t.id}`}
              aria-selected={tab === t.id}
              aria-controls={`panel-${t.id}`}
              tabIndex={tab === t.id ? 0 : -1}
              onClick={() => setParams(t.id === 'orders' ? {} : { tab: t.id }, { replace: true })}
              onKeyDown={(e) => {
                const i = TABS.findIndex((x) => x.id === tab)
                const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0
                if (!d) return
                const nextTab = TABS[(i + d + TABS.length) % TABS.length]
                setParams(nextTab.id === 'orders' ? {} : { tab: nextTab.id }, { replace: true })
                document.getElementById(`tab-${nextTab.id}`)?.focus()
              }}
              className={cx('round inline-flex h-11 items-center gap-2 rounded-full px-5 text-[15px]', tab === t.id ? 'bg-ink text-white' : 'bg-surface hover:bg-ink/8')}
            >
              {t.label}
              <span className={cx('tabular text-sm', tab === t.id ? 'text-white/70' : 'text-muted')}>{counts[t.id]}</span>
            </button>
          ))}
        </div>
        <div role="tabpanel" id={`panel-${tab}`} aria-labelledby={`tab-${tab}`}>
          {tab === 'orders' && <Orders />}
          {tab === 'garage' && <Garage />}
          {tab === 'bookings' && <Bookings />}
        </div>
      </div>
    </>
  )
}

function Orders() {
  const { orders } = useStore()
  if (!orders.length) return <EmptyState icon={Package} title="Chưa có đơn hàng nào" body="Khi bạn đặt cọc xe hoặc mua phụ kiện bảo hộ, đơn hàng sẽ hiển thị tại đây." action={<ButtonLink to="/models">Xem dòng xe</ButtonLink>} />
  return (
    <ul className="flex flex-col gap-[6px]">
      {orders.map((o) => (
        <li key={o.id}>
          <Card className="flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="flex items-center gap-3">
                <Link to={`/orders/${o.id}`} className="text-lg font-semibold tabular hover:underline">
                  {o.id}
                </Link>
                <Badge tone="success">{o.status}</Badge>
              </div>
              <p className="mt-1 text-muted">
                {longDate(o.createdAt)} · {o.names.map((n) => n.name).join(', ')}
              </p>
            </div>
            <div className="flex items-center gap-4">
              <p className="text-lg font-semibold tabular">{money(o.totals.total)}</p>
              <ButtonLink to={`/orders/${o.id}`} variant="outline" size="sm">
                Xem chi tiết
              </ButtonLink>
            </div>
          </Card>
        </li>
      ))}
    </ul>
  )
}

function Garage() {
  const { garage, toggleGarage } = useStore()
  const toast = useToast()
  if (!garage.length) return <EmptyState icon={Heart} title="Garage của bạn đang trống" body="Bấm biểu tượng trái tim trên bất kỳ mẫu xe nào để lưu kèm màu sơn bạn thích." action={<ButtonLink to="/models">Tìm mẫu xe</ButtonLink>} />
  return (
    <ul className="grid gap-[6px] sm:grid-cols-2 lg:grid-cols-3">
      {garage.map((g) => {
        const bike = BIKES.find((b) => b.slug === g.slug)
        if (!bike) return null
        return (
          <li key={g.slug}>
            <Card className="flex h-full flex-col gap-4 p-6">
              <div className="flex aspect-[10/6] items-center justify-center rounded-[var(--radius-sm)] bg-canvas">
                <BikeImage bike={bike} paint={PAINTS[g.paint] ? g.paint : bike.defaultPaint} className="w-[90%]" />
              </div>
              <div>
                <h2 className="text-xl font-semibold tracking-tight">{bike.name}</h2>
                <p className="text-muted">
                  {PAINTS[g.paint]?.name}, từ {money(bike.price)}
                </p>
              </div>
              <div className="mt-auto flex gap-2">
                <ButtonLink to={`/models/${bike.slug}`} size="sm" className="flex-1">
                  Cấu hình xe
                </ButtonLink>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => {
                    toggleGarage(bike.slug, g.paint)
                    toast(`Đã xóa ${bike.name} khỏi garage`)
                  }}
                >
                  Xóa
                </Button>
              </div>
            </Card>
          </li>
        )
      })}
    </ul>
  )
}

function Bookings() {
  const { bookings, cancelBooking } = useStore()
  const toast = useToast()
  const [cancel, setCancel] = useState<Booking | null>(null)
  if (!bookings.length)
    return (
      <EmptyState
        icon={CalendarX}
        title="Chưa có lịch hẹn nào"
        body="Lịch lái thử, bảo dưỡng xưởng DreamWing và đăng ký tour sẽ được hiển thị tại đây."
        action={
          <div className="flex flex-wrap justify-center gap-2">
            <ButtonLink to="/test-ride">Đăng ký lái thử</ButtonLink>
            <ButtonLink to="/services" variant="outline">
              Đặt lịch bảo dưỡng
            </ButtonLink>
          </div>
        }
      />
    )
  return (
    <>
      <ul className="flex flex-col gap-[6px]">
        {bookings.map((b) => (
          <li key={b.id}>
            <Card className="flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <div className="flex items-center gap-3">
                  <Badge tone={b.kind === 'Bảo dưỡng' ? 'neutral' : 'red'}>{b.kind}</Badge>
                  <span className="text-sm text-muted tabular">{b.id}</span>
                </div>
                <p className="mt-2 text-lg font-medium">{b.title}</p>
                <p className="text-muted">
                  {longDate(b.date)}
                  {b.time ? ` lúc ${b.time}` : ''} · {b.place}
                </p>
              </div>
              <Button variant="outline" size="sm" onClick={() => setCancel(b)}>
                Hủy lịch
              </Button>
            </Card>
          </li>
        ))}
      </ul>
      <Modal open={!!cancel} onClose={() => setCancel(null)} title="Hủy lịch hẹn này?" description={cancel ? `${cancel.title} · ${longDate(cancel.date)}` : undefined}>
        <p className="mb-6 text-muted">Showroom DreamWing sẽ nhận thông báo hủy ngay lập tức. Bạn có thể đặt lại bất cứ lúc nào.</p>
        <div className="flex justify-end gap-2">
          <Button variant="ghost" onClick={() => setCancel(null)} data-autofocus>
            Giữ lịch
          </Button>
          <Button
            variant="red"
            onClick={() => {
              if (cancel) cancelBooking(cancel.id)
              toast('Đã hủy lịch hẹn')
              setCancel(null)
            }}
          >
            Xác nhận hủy
          </Button>
        </div>
      </Modal>
    </>
  )
}

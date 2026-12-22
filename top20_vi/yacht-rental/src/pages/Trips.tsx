import { Anchor, Heart, Inbox } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router'

import { Badge } from '../components/Badge'
import { Button, ButtonLink } from '../components/Button'
import { Container } from '../components/Container'
import { EmptyState } from '../components/EmptyState'
import { Modal } from '../components/Modal'
import { PageHero } from '../components/PageHero'
import { Photo } from '../components/Photo'
import { useToast } from '../components/Toast'
import { YachtCard } from '../components/YachtCard'
import { findDestination, findYacht, yachts } from '../content'
import { longDate, money, plural, shortDate } from '../lib/format'
import { update, useStore, type Booking } from '../lib/store'
import { useTitle } from '../lib/useTitle'
import { nightsBetween } from '../shared/dates'

function BookingRow({ b, onCancel }: { b: Booking; onCancel: () => void }) {
  const y = findYacht(b.yacht)
  if (!y) return null
  const cancelled = b.status === 'cancelled'
  return (
    <li className="grid gap-5 border-b border-line py-6 sm:grid-cols-[180px_1fr_auto] sm:items-center">
      <div className="aspect-[4/3] overflow-hidden bg-paper-2">
        <Photo name={y.image} alt="" className={cancelled ? 'grayscale' : undefined} />
      </div>
      <div>
        <div className="flex flex-wrap items-center gap-3">
          <h3 className="font-serif text-[30px] leading-none text-ink">
            <Link to={`/collection/${y.slug}`} className="hover:underline">
              {y.name}
            </Link>
          </h3>
          <Badge tone={cancelled ? 'danger' : 'success'}>{cancelled ? 'Đã hủy' : 'Đang giữ lịch'}</Badge>
        </div>
        <p className="mt-3 text-[15px] text-ink-2">
          {longDate(b.from)} – {longDate(b.to)} · {plural(nightsBetween(b.from, b.to), 'đêm')}
        </p>
        <p className="mt-1 text-[15px] text-muted">
          {plural(b.guests, 'khách')} từ {b.port}, {findDestination(y.destination)?.label}. Mã yêu cầu {b.reference}.
        </p>
      </div>
      <div className="flex flex-col gap-3 sm:items-end">
        <p className="text-[14px] text-muted">
          Ước tính <span className="text-[18px] font-medium text-ink tabular-nums">{money(b.total)}</span>
        </p>
        {!cancelled && (
          <Button variant="outline" size="sm" onClick={onCancel} aria-label={`Hủy yêu cầu tàu ${y.name}, ${shortDate(b.from)}`}>
            Hủy yêu cầu
          </Button>
        )}
      </div>
    </li>
  )
}

export function Trips() {
  useTitle('Chuyến đi của tôi')
  const { bookings, shortlist, sent } = useStore((s) => s)
  const [cancel, setCancel] = useState<Booking | null>(null)
  const toast = useToast()
  const saved = yachts.filter((y) => shortlist.includes(y.slug))

  function confirmCancel() {
    if (!cancel) return
    update((s) => ({ ...s, bookings: s.bookings.map((b) => (b.reference === cancel.reference ? { ...b, status: 'cancelled' } : b)) }))
    toast(`Đã hủy yêu cầu ${cancel.reference}`)
    setCancel(null)
  }

  return (
    <>
      <PageHero compact eyebrow="Chuyến đi" title="Lịch đặt tàu & danh sách quan tâm" lede="Lưu trực tiếp trên trình duyệt này để bạn tiện so sánh. Mọi yêu cầu đã gửi đều có mã tra cứu riêng." />
      <Container className="flex flex-col gap-20 py-16 lg:py-20">
        <section aria-labelledby="requests">
          <h2 id="requests" className="flex items-center gap-4 font-serif text-[34px] text-ink">
            Yêu cầu thuê tàu <span className="text-[18px] text-muted tabular-nums">{bookings.length}</span>
          </h2>
          {bookings.length ? (
            <ul className="mt-6 border-t border-line">
              {bookings.map((b) => (
                <BookingRow key={b.reference} b={b} onCancel={() => setCancel(b)} />
              ))}
            </ul>
          ) : (
            <EmptyState className="mt-6" icon={<Anchor strokeWidth={1.5} />} title="Chưa có lịch đặt tàu nào" text="Chọn một du thuyền và khoảng ngày phù hợp. Yêu cầu bạn gửi sẽ hiển thị tại đây." action={<ButtonLink to="/collection">Xem đội tàu</ButtonLink>} />
          )}
        </section>

        <section aria-labelledby="shortlist">
          <h2 id="shortlist" className="flex items-center gap-4 font-serif text-[34px] text-ink">
            Danh sách quan tâm <span className="text-[18px] text-muted tabular-nums">{saved.length}</span>
          </h2>
          {saved.length ? (
            <div className="mt-8 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {saved.map((y) => (
                <YachtCard key={y.slug} yacht={y} />
              ))}
            </div>
          ) : (
            <EmptyState className="mt-6" icon={<Heart strokeWidth={1.5} />} title="Chưa lưu du thuyền nào" text="Nhấn biểu tượng trái tim trên bất kỳ con tàu nào để lưu lại so sánh sau." />
          )}
        </section>

        {sent.length > 0 && (
          <section aria-labelledby="sent">
            <h2 id="sent" className="flex items-center gap-3 font-serif text-[34px] text-ink">
              <Inbox aria-hidden strokeWidth={1.4} className="size-7" /> Tin nhắn đã gửi
            </h2>
            <ul className="mt-6 border-t border-line">
              {sent.map((m) => (
                <li key={m.reference} className="flex flex-wrap items-baseline justify-between gap-3 border-b border-line py-4 text-[15px]">
                  <span className="text-ink">{m.label}</span>
                  <span className="text-muted tabular-nums">
                    {m.reference} · {longDate(m.createdAt.slice(0, 10))}
                  </span>
                </li>
              ))}
            </ul>
          </section>
        )}
      </Container>

      <Modal
        open={!!cancel}
        onClose={() => setCancel(null)}
        title="Hủy yêu cầu thuê tàu này?"
        footer={
          <>
            <Button variant="outline" onClick={() => setCancel(null)}>
              Giữ lại
            </Button>
            <Button onClick={confirmCancel}>Xác nhận hủy</Button>
          </>
        }
      >
        {cancel && (
          <p>
            Yêu cầu giữ lịch tàu {findYacht(cancel.yacht)?.name} từ {longDate(cancel.from)} đến {longDate(cancel.to)} sẽ được giải phóng. Chưa có khoản phí nào được thu.
          </p>
        )}
      </Modal>
    </>
  )
}

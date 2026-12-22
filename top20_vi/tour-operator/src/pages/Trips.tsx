import { CalendarDays, Heart, Luggage, Users } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router'

import { Badge } from '../components/Badge'
import { Button, ButtonLink } from '../components/Button'
import { EmptyState } from '../components/EmptyState'
import { Modal } from '../components/Modal'
import { PageHero } from '../components/PageHero'
import { Photo } from '../components/Photo'
import { Segmented } from '../components/Segmented'
import { useToast } from '../components/Toast'
import { TourCard } from '../components/TourCard'
import { TOURS } from '../data'
import { useStore, type Trip } from '../lib/store'
import { useDocumentTitle } from '../lib/useDocumentTitle'
import { addDays, formatDate, money } from '../shared/departures'

function TripCard({ trip, onCancel }: { trip: Trip; onCancel: () => void }) {
  const tour = TOURS.find((t) => t.slug === trip.tour)
  if (!tour) return null
  const cancelled = trip.status === 'Cancelled'
  const party = trip.adults + trip.children
  return (
    <article className="grid overflow-hidden rounded-[var(--radius-md)] bg-surface shadow-card sm:grid-cols-[240px_1fr]">
      <Photo name={tour.photo} alt="" className="aspect-[16/9] h-full w-full object-cover sm:aspect-auto" />
      <div className="flex flex-col gap-4 p-6">
        <div className="flex flex-wrap items-center gap-2">
          <Badge tone={cancelled ? 'neutral' : 'success'}>{cancelled ? 'Đã hủy' : 'Chờ xác nhận'}</Badge>
          <span className="text-[13px] text-body">Mã {trip.reference}</span>
        </div>
        <h3 className="font-sans text-[18px] font-semibold"><Link to={`/tours/${tour.slug}`} className="hov:underline">{tour.title}</Link></h3>
        <ul className="flex flex-wrap gap-x-5 gap-y-2 text-[14px] text-body">
          <li className="flex items-center gap-2"><CalendarDays className="size-4" aria-hidden />{formatDate(trip.date)} – {formatDate(addDays(trip.date, tour.days - 1))}</li>
          <li className="flex items-center gap-2"><Users className="size-4" aria-hidden />{party} khách</li>
        </ul>
        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
          <p className="text-[14px] text-body">Tổng <span className="text-[17px] font-semibold text-ink">{money(trip.total)}</span> · cọc {money(trip.deposit)}</p>
          {!cancelled && <Button variant="ghost" size="sm" onClick={onCancel} className="text-danger">Hủy yêu cầu</Button>}
        </div>
      </div>
    </article>
  )
}

export function Trips() {
  useDocumentTitle('Chuyến đi của tôi')
  const { trips, saved, cancelTrip } = useStore()
  const toast = useToast()
  const [tab, setTab] = useState<'booked' | 'saved'>(trips.length || !saved.length ? 'booked' : 'saved')
  const [cancel, setCancel] = useState<Trip | null>(null)
  const savedTours = TOURS.filter((t) => saved.includes(t.slug))
  return (
    <>
      <PageHero photo="dahabiya" size="sm" eyebrow="Lưu trên thiết bị này" title="Chuyến đi của tôi" crumbs={[{ label: 'Trang chủ', to: '/' }, { label: 'Chuyến đi của tôi' }]} />
      <section className="mx-auto mt-12 max-w-[1400px] px-5 sm:px-8 lg:px-12" aria-label="Chuyến đã đặt và tour đã lưu">
        <Segmented
          label="Hiển thị"
          value={tab}
          onChange={setTab}
          options={[
            { value: 'booked', label: `Đã yêu cầu (${trips.length})` },
            { value: 'saved', label: `Đã lưu (${saved.length})` },
          ]}
        />
        <div className="mt-8">
          {tab === 'booked' ? (
            trips.length ? (
              <div className="flex flex-col gap-5">
                {trips.map((t) => <TripCard key={t.reference} trip={t} onCancel={() => setCancel(t)} />)}
              </div>
            ) : (
              <EmptyState icon={<Luggage className="size-6" aria-hidden />} title="Chưa có yêu cầu đặt tour nào" body="Khi bạn gửi yêu cầu giữ chỗ, mã đặt tour và bảng chi phí sẽ hiện tại đây." action={<ButtonLink to="/tours">Xem các cung đường</ButtonLink>} />
            )
          ) : savedTours.length ? (
            <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {savedTours.map((t) => <TourCard key={t.slug} tour={t} />)}
            </div>
          ) : (
            <EmptyState icon={<Heart className="size-6" aria-hidden />} title="Chưa lưu cung đường nào" body="Bấm biểu tượng trái tim trên bất kỳ cung nào để giữ lại so sánh sau." action={<ButtonLink to="/tours">Tìm cung đường</ButtonLink>} />
          )}
        </div>
      </section>
      <Modal open={!!cancel} onClose={() => setCancel(null)} title="Hủy yêu cầu giữ chỗ này?" description="Suất của bạn sẽ được nhả lại cho đoàn. Bạn luôn có thể gửi yêu cầu mới bất cứ lúc nào.">
        <div className="flex flex-wrap justify-end gap-3">
          <Button variant="ghost" onClick={() => setCancel(null)} data-autofocus>Giữ nguyên</Button>
          <Button
            variant="ink"
            className="bg-danger hov:bg-danger/90"
            onClick={() => {
              if (cancel) cancelTrip(cancel.reference)
              setCancel(null)
              toast('Đã hủy yêu cầu đặt tour')
            }}
          >
            Xác nhận hủy
          </Button>
        </div>
      </Modal>
    </>
  )
}

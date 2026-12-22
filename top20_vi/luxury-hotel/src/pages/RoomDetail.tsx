import { AlertCircle, Check, Expand } from 'lucide-react'
import { useState } from 'react'
import { useNavigate, useParams } from 'react-router'

import { Badge } from '../components/Badge'
import { Button } from '../components/Button'
import { DateRangeField } from '../components/DateField'
import { Lightbox } from '../components/Lightbox'
import { PageHero } from '../components/PageHero'
import { Photo } from '../components/Photo'
import { RoomCard } from '../components/RoomCard'
import { Container, Section, SectionHeading } from '../components/Section'
import { Stepper } from '../components/Stepper'
import { IMAGES, ROOMS, SITE } from '../content'
import { useCurrency } from '../lib/currency'
import { searchToParams } from '../lib/search'
import { useDocumentTitle } from '../lib/useDocumentTitle'
import { formatShort } from '../shared/dates'
import { quoteStay, soldOutNights } from '../shared/pricing'
import { NotFound } from './NotFound'

export function RoomDetail() {
  const { slug } = useParams()
  const room = ROOMS.find((r) => r.slug === slug)
  useDocumentTitle(room?.name ?? 'Không tìm thấy phòng')
  const [photo, setPhoto] = useState<number | null>(null)
  if (!room) return <NotFound />
  const others = ROOMS.filter((r) => r.slug !== room.slug).slice(0, 3)

  return (
    <>
      <PageHero image={room.images[0]} eyebrow={`${room.size} m² · ${room.view}`} title={[room.name]} intro={room.short} />
      <Section>
        <div className="grid gap-14 lg:grid-cols-[1fr_400px] lg:gap-20">
          <div>
            <ul className="grid grid-cols-2 gap-3 md:grid-cols-[2fr_1fr]" aria-label="Bộ ảnh phòng">
              {room.images.map((key, i) => (
                <li key={key} className={i === 0 ? 'col-span-2 md:col-span-1 md:row-span-2' : ''}>
                  <button type="button" onClick={() => setPhoto(i)} className="group relative block h-full w-full overflow-hidden rounded-[var(--radius-xs)]" aria-label={`Xem ảnh ${i + 1}: ${IMAGES[key].alt}`}>
                    <Photo image={key} ratio={i === 0 ? '3/2' : '4/3'} zoom alt="" className={i === 0 ? 'md:!aspect-auto md:h-full md:min-h-[360px]' : ''} />
                    {i === 0 && (
                      <span className="on-dark glass absolute right-3 bottom-3 inline-flex h-9 items-center gap-2 rounded-full px-3.5 text-[13px] text-white">
                        <Expand className="size-3.5" strokeWidth={1.5} aria-hidden /> {room.images.length} ảnh
                      </span>
                    )}
                  </button>
                </li>
              ))}
            </ul>

            <div className="mt-14 grid gap-5 text-[17px] leading-relaxed text-muted">
              {room.description.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>

            <dl className="mt-12 grid grid-cols-2 gap-x-8 gap-y-6 md:grid-cols-4">
              {[
                ['Diện tích', `${room.size} m²`],
                ['Sức chứa', `Tối đa ${room.maxGuests} khách`],
                ['Giường ngủ', room.bed],
                ['Tầm nhìn', room.view],
              ].map(([k, v]) => (
                <div key={k} className="border-t border-line pt-4">
                  <dt className="caps text-muted">{k}</dt>
                  <dd className="mt-2 font-display text-[21px] leading-snug">{v}</dd>
                </div>
              ))}
            </dl>

            <h2 className="mt-16 font-display text-[30px]">Tiện nghi trong phòng</h2>
            <ul className="mt-6 grid gap-x-8 gap-y-3 text-[16px] sm:grid-cols-2">
              {room.amenities.map((a) => (
                <li key={a} className="flex items-start gap-3 border-b border-line pb-3">
                  <Check className="mt-1 size-4 shrink-0 text-glacier-deep" strokeWidth={1.75} aria-hidden />
                  {a}
                </li>
              ))}
            </ul>
            <p className="mt-8 text-[15px] text-muted">
              Nhận phòng từ {SITE.checkIn}, trả phòng trước {SITE.checkOut}. Mọi hạng phòng đều đã bao gồm bữa sáng nóng & cà phê phin.
            </p>
          </div>

          <aside className="lg:sticky lg:top-24 lg:self-start">
            <AvailabilityCard slug={room.slug} />
          </aside>
        </div>
      </Section>

      <Section tone="surface" labelledBy="other-rooms">
        <SectionHeading id="other-rooms" eyebrow="Các căn khác tại nhà chú Đông" title="Lựa chọn lưu trú khác" />
        <Container className="!px-0">
          <div className="mt-12 grid gap-10 md:grid-cols-3 md:gap-8">
            {others.map((r) => (
              <RoomCard key={r.slug} room={r} ratio="4/3" />
            ))}
          </div>
        </Container>
      </Section>

      <Lightbox photos={[...room.images]} index={photo} onClose={() => setPhoto(null)} onIndex={setPhoto} title={room.name} />
    </>
  )
}

function AvailabilityCard({ slug }: { slug: string }) {
  const room = ROOMS.find((r) => r.slug === slug)!
  const navigate = useNavigate()
  const { format } = useCurrency()
  const [range, setRange] = useState<{ from: string | null; to: string | null }>({ from: null, to: null })
  const [adults, setAdults] = useState(Math.min(2, room.maxGuests))
  const [children, setChildren] = useState(0)
  const [error, setError] = useState<string | null>(null)
  const blocked = range.from && range.to ? soldOutNights(slug, range.from, range.to) : []
  const quote = range.from && range.to ? quoteStay({ room: slug, checkIn: range.from, checkOut: range.to, adults, rate: 'flexible' }) : null

  return (
    <div className="border border-line bg-surface p-6 shadow-[var(--shadow-card)] md:p-8">
      <p className="caps text-muted">Giá từ</p>
      <p className="mt-1 font-display text-[34px] leading-none">
        {format(room.price)} <span className="font-sans text-[15px] font-light text-muted">/ đêm</span>
      </p>
      <div className="mt-8 grid gap-6">
        <DateRangeField
          value={range}
          onChange={(r) => {
            setError(null)
            setRange(r)
          }}
          error={error ?? undefined}
        />
        <Stepper label="Người lớn" value={adults} min={1} max={room.maxGuests - children} onChange={setAdults} />
        <Stepper label="Trẻ em" hint="Dưới 12 tuổi" value={children} min={0} max={Math.min(4, room.maxGuests - adults)} onChange={setChildren} />
      </div>
      {blocked.length > 0 && (
        <p role="alert" className="mt-6 flex items-start gap-2 text-[15px] text-danger">
          <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden />
          Đã kín lịch vào {blocked.map(formatShort).join(', ')}. Vui lòng chọn ngày khác.
        </p>
      )}
      {quote && !blocked.length && (
        <div className="mt-6 flex items-baseline justify-between border-t border-line pt-5" aria-live="polite">
          <span className="text-[15px] text-muted">
            {quote.nights} đêm, giá linh hoạt
            <Badge tone="glacier" className="ml-2 align-middle">
              Gồm bữa sáng
            </Badge>
          </span>
          <span className="font-display text-[22px]">{format(quote.total)}</span>
        </div>
      )}
      <Button
        className="mt-7 w-full"
        size="lg"
        disabled={blocked.length > 0}
        onClick={() => {
          if (!range.from || !range.to) return setError('Vui lòng chọn ngày nhận và ngày trả phòng.')
          navigate(`/booking?${searchToParams({ checkIn: range.from, checkOut: range.to, adults, children, room: slug })}&step=2`)
        }}
      >
        Kiểm tra phòng trống
      </Button>
      <p className="mt-4 text-center text-sm text-muted">Hủy miễn phí trước ngày nhận phòng 5 ngày</p>
    </div>
  )
}

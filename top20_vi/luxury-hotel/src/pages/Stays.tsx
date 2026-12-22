import { BedDouble, Bookmark, Flower2, Search, UtensilsCrossed, X } from 'lucide-react'
import { useState } from 'react'

import { Badge } from '../components/Badge'
import { Button, ButtonLink } from '../components/Button'
import { EmptyState } from '../components/EmptyState'
import { Field, FormMessage, Input } from '../components/Field'
import { Modal } from '../components/Modal'
import { PageHero } from '../components/PageHero'
import { Photo } from '../components/Photo'
import { Section } from '../components/Section'
import { Segmented } from '../components/Segmented'
import { useToast } from '../components/Toast'
import { EXPERIENCES, ROOMS, STAYS, TREATMENTS, VENUES, type ImageKey } from '../content'
import { cx } from '../lib/cx'
import { useCurrency } from '../lib/currency'
import { guestsLabel } from '../lib/search'
import { useStays, type AnyBooking } from '../lib/stays'
import { useDocumentTitle } from '../lib/useDocumentTitle'
import { formatShort, nightsBetween, todayISO } from '../shared/dates'

type Tab = 'upcoming' | 'past'

function describe(b: AnyBooking): { title: string; when: string; detail: string; image: ImageKey; icon: React.ReactNode; date: string; refundable: boolean } {
  if (b.kind === 'room') {
    const room = ROOMS.find((r) => r.slug === b.room)
    return {
      title: room?.name ?? 'Phòng lưu trú',
      when: `${formatShort(b.checkIn)} – ${formatShort(b.checkOut)} · ${nightsBetween(b.checkIn, b.checkOut)} đêm`,
      detail: `${guestsLabel(b.adults, b.children)} · ${b.rate === 'advance' ? 'Đặt sớm tiết kiệm' : 'Giá linh hoạt'}`,
      image: room?.images[0] ?? 'hero',
      icon: <BedDouble className="size-3.5" strokeWidth={1.5} aria-hidden />,
      date: b.checkIn,
      refundable: b.rate === 'flexible',
    }
  }
  if (b.kind === 'table') {
    const venue = VENUES.find((v) => v.id === b.venue)
    return { title: `Đặt bàn tại ${venue?.name ?? 'Bếp Chú Đông'}`, when: `${formatShort(b.date)} lúc ${b.time}`, detail: `${b.party} khách`, image: venue?.image ?? 'dining', icon: <UtensilsCrossed className="size-3.5" strokeWidth={1.5} aria-hidden />, date: b.date, refundable: true }
  }
  const t = TREATMENTS.find((x) => x.id === b.treatment)
  return { title: t?.name ?? 'Liệu trình thư giãn', when: `${formatShort(b.date)} lúc ${b.time}`, detail: t ? `${t.minutes} phút` : '', image: 'spa', icon: <Flower2 className="size-3.5" strokeWidth={1.5} aria-hidden />, date: b.date, refundable: true }
}

export function Stays() {
  useDocumentTitle(STAYS.title)
  const { bookings, saved, cancel, find, toggleSaved } = useStays()
  const { format } = useCurrency()
  const toast = useToast()
  const [tab, setTab] = useState<Tab>('upcoming')
  const [cancelling, setCancelling] = useState<AnyBooking | null>(null)
  const [lookup, setLookup] = useState({ reference: '', email: '' })
  const [lookupResult, setLookupResult] = useState<{ tone: 'error' | 'success'; text: string } | null>(null)
  const [highlight, setHighlight] = useState<string | null>(null)

  const today = todayISO()
  const list = bookings.filter((b) => {
    const upcoming = b.status === 'confirmed' && describe(b).date >= today
    return tab === 'upcoming' ? upcoming : !upcoming
  })
  const savedItems = EXPERIENCES.filter((e) => saved.includes(e.id))

  return (
    <>
      <PageHero image="terrace" height="short" eyebrow="Chuyến đi của bạn" title={[STAYS.title]} intro={STAYS.intro} position="50% 45%" />
      <Section labelledBy="stays-h">
        <div className="grid gap-14 lg:grid-cols-[1fr_340px] lg:gap-16">
          <div className="min-w-0">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
              <h2 id="stays-h" className="font-display text-title">
                Lịch đã đặt
              </h2>
              <Segmented
                label="Bộ lọc hiển thị"
                value={tab}
                onChange={setTab}
                options={[
                  { value: 'upcoming', label: 'Sắp tới' },
                  { value: 'past', label: 'Đã qua & đã hủy' },
                ]}
              />
            </div>
            {list.length ? (
              <ul className="mt-8 grid gap-4">
                {list.map((b) => {
                  const d = describe(b)
                  return (
                    <li key={b.reference} id={`stay-${b.reference}`} className={cx('grid gap-5 border bg-surface p-4 transition-colors sm:grid-cols-[150px_1fr] sm:p-5', highlight === b.reference ? 'border-glacier-deep ring-2 ring-glacier-deep/30' : 'border-line')}>
                      <Photo image={d.image} ratio="4/3" className="rounded-[var(--radius-xs)]" />
                      <div className="flex min-w-0 flex-col gap-2">
                        <div className="flex flex-wrap items-center gap-2">
                          <Badge tone="glacier">
                            {d.icon} {b.kind === 'room' ? 'Lưu trú' : b.kind === 'table' ? 'Ẩm thực' : 'Thư giãn'}
                          </Badge>
                          {b.status === 'cancelled' && <Badge tone="danger">Đã hủy</Badge>}
                          <span className="text-sm text-muted">Mã {b.reference}</span>
                        </div>
                        <h3 className="font-display text-[24px] leading-tight">{d.title}</h3>
                        <p className="text-[15px]">{d.when}</p>
                        <p className="text-sm text-muted">
                          {d.detail}
                          {b.kind === 'room' && ` · ${format(b.total, { cents: true })}`}
                        </p>
                        {b.status === 'confirmed' && d.date >= today && (
                          <div className="mt-2">
                            <Button variant="ghost" size="sm" className="-ml-4" onClick={() => setCancelling(b)} aria-label={`Hủy ${d.title}, mã ${b.reference}`}>
                              Hủy lịch
                            </Button>
                          </div>
                        )}
                      </div>
                    </li>
                  )
                })}
              </ul>
            ) : (
              <EmptyState
                className="mt-8"
                icon={<BedDouble className="size-6" strokeWidth={1.25} />}
                title={tab === 'upcoming' ? STAYS.emptyTitle : 'Chưa có mục nào'}
                action={
                  tab === 'upcoming' && (
                    <div className="flex flex-wrap justify-center gap-3">
                      <ButtonLink to="/booking">Đặt phòng ngay</ButtonLink>
                      <ButtonLink to="/dining" variant="outline">
                        Đặt bàn Bếp Chú Đông
                      </ButtonLink>
                    </div>
                  )
                }
              >
                {tab === 'upcoming' ? STAYS.emptyBody : 'Các lịch lưu trú đã hoàn thành hoặc đã hủy sẽ hiển thị tại đây.'}
              </EmptyState>
            )}

            <h2 className="mt-20 font-display text-[30px]">Trải nghiệm đã lưu</h2>
            {savedItems.length ? (
              <ul className="mt-6 grid gap-3">
                {savedItems.map((e) => (
                  <li key={e.id} className="flex items-center gap-4 border-b border-line pb-3">
                    <Photo image={e.image} ratio="1/1" className="w-16 shrink-0 rounded-[var(--radius-xs)]" />
                    <div className="min-w-0 flex-1">
                      <p className="font-display text-[20px] leading-tight">{e.name}</p>
                      <p className="text-sm text-muted">
                        {e.duration} · {e.price}
                      </p>
                    </div>
                    <button
                      type="button"
                      className="inline-flex size-10 items-center justify-center rounded-full text-muted hover:bg-frost hover:text-ink"
                      aria-label={`Bỏ lưu ${e.name}`}
                      onClick={() => {
                        toggleSaved(e.id)
                        toast(`Đã bỏ lưu ${e.name}`)
                      }}
                    >
                      <X className="size-4" strokeWidth={1.5} />
                    </button>
                  </li>
                ))}
              </ul>
            ) : (
              <EmptyState className="mt-6" icon={<Bookmark className="size-6" strokeWidth={1.25} />} title="Chưa lưu trải nghiệm nào" action={<ButtonLink to="/experiences" variant="outline">Xem các trải nghiệm</ButtonLink>}>
                Lưu sẵn hoạt động chèo SUP, đi thác hoặc thăm rẫy cà phê để nhà chú Đông sắp lịch cùng bạn.
              </EmptyState>
            )}
          </div>

          <aside className="lg:sticky lg:top-24 lg:self-start">
            <form
              noValidate
              className="grid gap-6 border border-line bg-surface p-6 md:p-7"
              onSubmit={(e) => {
                e.preventDefault()
                const b = find(lookup.reference)
                if (!lookup.reference.trim()) return setLookupResult({ tone: 'error', text: 'Vui lòng nhập mã xác nhận.' })
                if (!b || b.email.toLowerCase() !== lookup.email.trim().toLowerCase()) {
                  setHighlight(null)
                  return setLookupResult({ tone: 'error', text: 'Không tìm thấy đơn khớp mã xác nhận và email trên thiết bị này. Bạn hãy gọi hotline 0908 080 636 để nhà hỗ trợ kiểm tra.' })
                }
                const upcoming = b.status === 'confirmed' && describe(b).date >= today
                setTab(upcoming ? 'upcoming' : 'past')
                setHighlight(b.reference)
                setLookupResult({ tone: 'success', text: `Đã tìm thấy: ${describe(b).title}, ${describe(b).when}.` })
                setTimeout(() => document.getElementById(`stay-${b.reference}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 50)
              }}
            >
              <div>
                <h2 className="font-display text-[24px]">Tra cứu đơn đặt</h2>
                <p className="mt-1 text-sm text-muted">Mã xác nhận nằm trong email sau khi đặt thành công.</p>
              </div>
              <Field label="Mã xác nhận">
                <Input value={lookup.reference} onChange={(e) => setLookup((l) => ({ ...l, reference: e.target.value.toUpperCase() }))} placeholder="TD-XXXXXX" autoComplete="off" />
              </Field>
              <Field label="Email">
                <Input type="email" value={lookup.email} onChange={(e) => setLookup((l) => ({ ...l, email: e.target.value }))} autoComplete="email" />
              </Field>
              {lookupResult && <FormMessage tone={lookupResult.tone}>{lookupResult.text}</FormMessage>}
              <Button type="submit" variant="outline" icon={<Search className="size-4" strokeWidth={1.5} />}>
                Tra cứu
              </Button>
            </form>
          </aside>
        </div>
      </Section>

      <Modal open={!!cancelling} onClose={() => setCancelling(null)} title="Hủy lịch đặt này?" description={cancelling ? `${describe(cancelling).title}, ${describe(cancelling).when}` : undefined}>
        {cancelling && (
          <div className="grid gap-6">
            <p className="text-[15px] text-muted">
              {describe(cancelling).refundable
                ? 'Lịch này được hủy miễn phí. Nhà sẽ gửi email xác nhận hủy tới hộp thư của bạn.'
                : 'Đơn thuộc gói Đặt sớm tiết kiệm không hoàn tiền. Nếu cần dời sang ngày khác, bạn nên gọi lễ tân trước khi bấm hủy.'}
            </p>
            <div className="flex flex-wrap justify-end gap-3">
              <Button variant="ghost" onClick={() => setCancelling(null)}>
                Giữ lại lịch
              </Button>
              <Button
                onClick={() => {
                  cancel(cancelling.reference)
                  toast(`Đã hủy mã đặt ${cancelling.reference}`)
                  setCancelling(null)
                }}
              >
                Xác nhận hủy
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </>
  )
}

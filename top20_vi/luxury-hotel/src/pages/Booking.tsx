import { AlertCircle, CalendarPlus, Check, CircleCheck, Users } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { useSearchParams } from 'react-router'

import { Badge } from '../components/Badge'
import { Button, ButtonLink } from '../components/Button'
import { Calendar } from '../components/Calendar'
import { Chip } from '../components/Chip'
import { Checkbox, Field, FormMessage, Input, Select, Textarea } from '../components/Field'
import { PageHero } from '../components/PageHero'
import { Photo } from '../components/Photo'
import { Container } from '../components/Section'
import { Stepper } from '../components/Stepper'
import { ARRIVAL_TIMES, BOOKING_PAGE, OFFERS, RATES, ROOM_TYPES, ROOMS, type Room } from '../content'
import { postJson } from '../lib/api'
import { cx } from '../lib/cx'
import { useCurrency } from '../lib/currency'
import { downloadICS } from '../lib/ics'
import { guestsLabel, readSearch, searchToParams, type Search } from '../lib/search'
import { useStays, type Booking as StoredBooking } from '../lib/stays'
import { useDocumentTitle } from '../lib/useDocumentTitle'
import { useMediaQuery } from '../lib/useMediaQuery'
import { formatLong, formatShort, nightsBetween } from '../shared/dates'
import { findOffer, quoteStay, soldOutNights, type RateId } from '../shared/pricing'
import { validateBooking, validateStay, type FieldErrors } from '../shared/validation'

type Availability = Record<string, { available: boolean; fits: boolean }>

export function Booking() {
  useDocumentTitle('Đặt phòng')
  const [params, setParams] = useSearchParams()
  const search = readSearch(params)
  const rate = (params.get('rate') === 'advance' ? 'advance' : 'flexible') as RateId
  const requested = Number(params.get('step') ?? 1)
  const datesOk = !!(search.checkIn && search.checkOut && !Object.keys(validateStay({ ...search })).length)
  const step = !datesOk ? 1 : requested === 3 && search.room ? 3 : requested >= 2 ? 2 : 1
  const [confirmed, setConfirmed] = useState<StoredBooking | null>(null)
  const top = useRef<HTMLDivElement>(null)

  const update = (patch: Partial<Search> & { step?: number; rate?: RateId }) => {
    const s = { ...search, ...patch }
    const next = new URLSearchParams(searchToParams(s))
    next.set('step', String(patch.step ?? step))
    const r = patch.rate ?? rate
    if (r !== 'flexible') next.set('rate', r)
    setParams(next, { replace: patch.step === undefined, preventScrollReset: true })
    if (patch.step !== undefined) top.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <>
      <PageHero image="terrace" height="short" eyebrow="Đặt phòng trực tuyến" title={['Đặt lịch lưu trú']} position="50% 45%" />
      <div ref={top} className="scroll-mt-20" />
      <Container className="py-14 md:py-20">
        {confirmed ? (
          <Confirmation booking={confirmed} />
        ) : (
          <div className="grid gap-12 lg:grid-cols-[1fr_380px] lg:gap-16">
            <div className="min-w-0">
              <Progress step={step} onStep={(s) => update({ step: s })} canGo={(s) => s === 1 || (s === 2 && datesOk) || (s === 3 && datesOk && !!search.room)} />
              <AnimatePresence mode="wait" initial={false}>
                <motion.div key={step} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.3 }} className="mt-10">
                  {step === 1 && <StepDates search={search} update={update} />}
                  {step === 2 && <StepRoom search={search} rate={rate} update={update} />}
                  {step === 3 && <StepDetails search={search} rate={rate} update={update} onConfirmed={setConfirmed} />}
                </motion.div>
              </AnimatePresence>
            </div>
            <aside className="lg:sticky lg:top-24 lg:self-start">
              <Summary search={search} rate={rate} />
            </aside>
          </div>
        )}
      </Container>
    </>
  )
}

function Progress({ step, onStep, canGo }: { step: number; onStep: (s: number) => void; canGo: (s: number) => boolean }) {
  return (
    <nav aria-label="Các bước đặt phòng">
      <ol className="grid grid-cols-3 gap-2 border-b border-line">
        {BOOKING_PAGE.steps.map((label, i) => {
          const n = i + 1
          const current = n === step
          const done = n < step
          return (
            <li key={label}>
              <button
                type="button"
                disabled={!canGo(n) || current}
                aria-current={current ? 'step' : undefined}
                onClick={() => onStep(n)}
                className={cx(
                  'relative flex w-full items-center gap-3 pb-4 text-left transition-colors disabled:cursor-default',
                  current ? 'text-ink' : done ? 'text-ink hover:text-glacier-deep' : 'text-muted',
                )}
              >
                <span className={cx('inline-flex size-7 shrink-0 items-center justify-center rounded-full border text-[13px] tabular-nums', current || done ? 'border-ink bg-ink text-white' : 'border-line-strong')}>
                  {done ? <Check className="size-3.5" strokeWidth={2} aria-hidden /> : n}
                </span>
                <span className="eyebrow hidden sm:inline">{label}</span>
                <span className="sr-only sm:hidden">{label}</span>
                {current && <motion.span layoutId="step-line" className="absolute inset-x-0 -bottom-px h-[2px] bg-ink" />}
              </button>
            </li>
          )
        })}
      </ol>
    </nav>
  )
}

type StepProps = { search: Search; update: (p: Partial<Search> & { step?: number; rate?: RateId }) => void }

function StepDates({ search, update }: StepProps) {
  const wide = useMediaQuery('(min-width: 640px)')
  const [code, setCode] = useState(search.offer ?? '')
  const [codeMsg, setCodeMsg] = useState<{ tone: 'error' | 'success'; text: string } | null>(search.offer && findOffer(search.offer) ? { tone: 'success', text: `Đã áp dụng gói ${findOffer(search.offer)!.name}.` } : null)
  const [errors, setErrors] = useState<FieldErrors>({})

  const applyCode = () => {
    const trimmed = code.trim()
    if (!trimmed) {
      update({ offer: null })
      return setCodeMsg(null)
    }
    const offer = findOffer(trimmed)
    if (!offer) return setCodeMsg({ tone: 'error', text: 'Mã ưu đãi không hợp lệ hoặc đã hết hạn.' })
    update({ offer: offer.code })
    setCodeMsg({ tone: 'success', text: `Đã áp dụng ${offer.name}: ${offer.summary} Tối thiểu ${offer.minNights} đêm.` })
  }

  const next = () => {
    const errs = validateStay({ ...search })
    if (!search.checkIn) errs.checkIn = 'Vui lòng chọn ngày nhận phòng.'
    setErrors(errs)
    if (!Object.keys(errs).length) update({ step: 2 })
  }

  return (
    <div className="grid gap-12">
      <section aria-labelledby="dates-h">
        <h2 id="dates-h" className="font-display text-title">
          Bạn dự định lên Tà Đùng ngày nào?
        </h2>
        <p className="mt-2 text-muted">Chọn ngày nhận phòng trước, sau đó chọn ngày trả phòng. Đặt trực tuyến tối đa 28 đêm.</p>
        <div className="mt-8 border border-line bg-surface p-5 md:p-8">
          <Calendar
            mode="range"
            months={wide ? 2 : 1}
            value={{ from: search.checkIn, to: search.checkOut }}
            onChange={(r) => {
              setErrors({})
              update({ checkIn: r.from, checkOut: r.to })
            }}
          />
        </div>
        {(errors.checkIn || errors.checkOut) && (
          <p role="alert" className="mt-3 flex items-center gap-2 text-sm text-danger">
            <AlertCircle className="size-4" aria-hidden /> {errors.checkIn ?? errors.checkOut}
          </p>
        )}
      </section>

      <section aria-labelledby="guests-h" className="grid gap-6 md:grid-cols-2 md:gap-12">
        <div>
          <h2 id="guests-h" className="font-display text-[28px]">
            Đi cùng mấy người?
          </h2>
          <div className="mt-6 grid gap-6">
            <Stepper label="Người lớn" value={search.adults} min={1} max={6} onChange={(n) => update({ adults: n })} />
            <Stepper label="Trẻ em" hint="Dưới 12 tuổi" value={search.children} min={0} max={4} onChange={(n) => update({ children: n })} />
          </div>
        </div>
        <div>
          <h2 className="font-display text-[28px]">Loại phòng</h2>
          <div role="group" aria-label="Loại phòng" className="mt-6 flex flex-wrap gap-2">
            {ROOM_TYPES.map((t) => (
              <Chip key={t.value} pressed={search.type === t.value} onClick={() => update({ type: t.value, room: null })}>
                {t.value === 'any' ? 'Tất cả' : t.label}
              </Chip>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="code-h">
        <h2 id="code-h" className="font-display text-[28px]">
          Mã ưu đãi
        </h2>
        <form
          className="mt-5 flex max-w-lg items-end gap-4"
          onSubmit={(e) => {
            e.preventDefault()
            applyCode()
          }}
        >
          <Field label="Mã" optional className="flex-1" hint={`Thử nhập ${OFFERS[0].code} hoặc ${OFFERS[1].code}`}>
            <Input value={code} onChange={(e) => setCode(e.target.value.toUpperCase())} autoComplete="off" />
          </Field>
          <Button type="submit" variant="outline" size="sm" className="mb-7">
            Áp dụng
          </Button>
        </form>
        {codeMsg && (
          <div className="mt-2 max-w-lg">
            <FormMessage tone={codeMsg.tone}>{codeMsg.text}</FormMessage>
          </div>
        )}
      </section>

      <div className="flex justify-end border-t border-line pt-8">
        <Button size="lg" onClick={next}>
          Tiếp tục chọn phòng
        </Button>
      </div>
    </div>
  )
}

function StepRoom({ search, rate, update }: StepProps & { rate: RateId }) {
  const { format } = useCurrency()
  const [availability, setAvailability] = useState<Availability | null>(null)
  const [loadError, setLoadError] = useState<string | null>(null)
  const [attempt, setAttempt] = useState(0)
  const query = searchToParams({ checkIn: search.checkIn, checkOut: search.checkOut, adults: search.adults, children: search.children })

  useEffect(() => {
    let live = true
    setAvailability(null)
    setLoadError(null)
    fetch(`/api/availability?${query}`)
      .then(async (r) => {
        const json = (await r.json()) as { rooms?: { slug: string; available: boolean; fits: boolean }[]; error?: string }
        if (!r.ok || !json.rooms) throw new Error(json.error ?? 'Không thể kiểm tra phòng trống.')
        if (live) setAvailability(Object.fromEntries(json.rooms.map((x) => [x.slug, x])))
      })
      .catch((e: Error) => live && setLoadError(e.message || 'Không thể kiểm tra phòng trống.'))
    return () => {
      live = false
    }
  }, [query, attempt])

  const rooms = ROOMS.filter((r) => search.type === 'any' || r.type === search.type)
  const nights = nightsBetween(search.checkIn!, search.checkOut!)

  return (
    <section aria-labelledby="room-h">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 id="room-h" className="font-display text-title">
            Chọn phòng & gói giá
          </h2>
          <p className="mt-2 text-muted">
            {formatShort(search.checkIn!)} – {formatShort(search.checkOut!)} · {nights} đêm · {guestsLabel(search.adults, search.children)}
          </p>
        </div>
        <Button variant="ghost" size="sm" onClick={() => update({ step: 1 })}>
          Đổi ngày
        </Button>
      </div>

      {loadError && (
        <div className="mt-8">
          <FormMessage tone="error">
            {loadError}{' '}
            <button type="button" className="underline underline-offset-4" onClick={() => setAttempt((a) => a + 1)}>
              Thử lại
            </button>
          </FormMessage>
        </div>
      )}

      <ul className="mt-8 grid gap-6" aria-busy={!availability && !loadError}>
        {rooms.map((room) => (
          <RoomOption
            key={room.slug}
            room={room}
            search={search}
            rate={rate}
            status={availability?.[room.slug]}
            loading={!availability && !loadError}
            selected={search.room === room.slug}
            onPick={(r) => update({ room: room.slug, rate: r })}
            format={format}
          />
        ))}
      </ul>
      {search.type !== 'any' && (
        <button type="button" className="mt-6 text-[15px] text-glacier-deep underline underline-offset-4" onClick={() => update({ type: 'any' })}>
          Hiện tất cả hạng phòng
        </button>
      )}

      <div className="mt-10 flex items-center justify-between gap-4 border-t border-line pt-8">
        <Button variant="ghost" onClick={() => update({ step: 1 })}>
          Quay lại
        </Button>
        <Button size="lg" disabled={!search.room || !availability?.[search.room]?.available || !availability?.[search.room]?.fits} onClick={() => update({ step: 3 })}>
          Nhập thông tin khách
        </Button>
      </div>
    </section>
  )
}

function RoomOption({
  room,
  search,
  rate,
  status,
  loading,
  selected,
  onPick,
  format,
}: {
  room: Room
  search: Search
  rate: RateId
  status?: { available: boolean; fits: boolean }
  loading: boolean
  selected: boolean
  onPick: (r: RateId) => void
  format: (n: number) => string
}) {
  const blocked = !loading && status && !status.available
  const tooSmall = !loading && status && !status.fits
  const off = blocked || tooSmall
  return (
    <li className={cx('grid gap-5 border p-4 transition-colors md:grid-cols-[220px_1fr] md:gap-7 md:p-5', selected ? 'border-ink bg-surface' : 'border-line', off && 'opacity-70')}>
      <Photo image={room.images[0]} ratio="4/3" className="rounded-[var(--radius-xs)]" />
      <div className="flex min-w-0 flex-col">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h3 className="font-display text-[25px] leading-tight">{room.name}</h3>
            <p className="mt-1 flex items-center gap-3 text-sm text-muted">
              {room.size} m² <span aria-hidden>·</span>
              <span className="inline-flex items-center gap-1">
                <Users className="size-3.5" strokeWidth={1.5} aria-hidden /> tối đa {room.maxGuests} khách
              </span>
              <span aria-hidden>·</span> {room.view}
            </p>
          </div>
          {blocked && <Badge tone="danger">Hết phòng</Badge>}
          {tooSmall && !blocked && <Badge tone="neutral">Tối đa {room.maxGuests} khách</Badge>}
        </div>
        {loading ? (
          <div className="mt-5 grid gap-3 sm:grid-cols-2" aria-hidden>
            <div className="skeleton h-[92px]" />
            <div className="skeleton h-[92px]" />
          </div>
        ) : off ? (
          <p className="mt-5 text-[15px] text-muted">
            {blocked
              ? `Đã kín lịch vào ${soldOutNights(room.slug, search.checkIn!, search.checkOut!).map(formatShort).join(', ')}. Vui lòng chọn ngày khác.`
              : `Phòng này ở tối đa ${room.maxGuests} khách. Với nhóm ${search.adults + search.children} người, bạn hãy chọn căn rộng hơn hoặc gọi lễ tân để ghép căn.`}
          </p>
        ) : (
          <div role="radiogroup" aria-label={`Gói giá cho ${room.name}`} className="mt-5 grid gap-3 sm:grid-cols-2">
            {RATES.map((r) => {
              const q = quoteStay({ room: room.slug, checkIn: search.checkIn!, checkOut: search.checkOut!, adults: search.adults, rate: r.id, offer: search.offer })
              const checked = selected && rate === r.id
              return (
                <button
                  key={r.id}
                  type="button"
                  role="radio"
                  aria-checked={checked}
                  onClick={() => onPick(r.id)}
                  className={cx('flex flex-col items-start gap-1 border p-4 text-left transition-colors', checked ? 'border-ink bg-ink text-white' : 'border-line-strong hover:border-ink')}
                >
                  <span className="flex w-full items-baseline justify-between gap-3">
                    <span className="eyebrow">{r.name}</span>
                    <span className="font-display text-[20px]">{q ? format(q.total) : '—'}</span>
                  </span>
                  <span className={cx('text-sm', checked ? 'text-white/80' : 'text-muted')}>{r.detail}</span>
                </button>
              )
            })}
          </div>
        )}
      </div>
    </li>
  )
}

function StepDetails({ search, rate, update, onConfirmed }: StepProps & { rate: RateId; onConfirmed: (b: StoredBooking) => void }) {
  const { add } = useStays()
  const [form, setForm] = useState({ name: '', email: '', phone: '', arrival: ARRIVAL_TIMES[1], requests: '', terms: false })
  const [errors, setErrors] = useState<FieldErrors>({})
  const [status, setStatus] = useState<{ loading: boolean; error?: string; conflict?: boolean }>({ loading: false })
  const set = (k: keyof typeof form, v: string | boolean) => {
    setForm((f) => ({ ...f, [k]: v }))
    if (errors[k]) setErrors((e) => ({ ...e, [k]: '' }))
  }
  const payload = { ...search, rate, ...form, requests: [form.arrival && `Giờ đến dự kiến: ${form.arrival}`, form.requests].filter(Boolean).join('. ') }

  const submit = async () => {
    const errs = validateBooking(payload)
    setErrors(errs)
    if (Object.keys(errs).length) {
      setStatus({ loading: false, error: 'Vui lòng kiểm tra lại các mục được đánh dấu.' })
      return
    }
    setStatus({ loading: true })
    const res = await postJson<{ reference: string; total: number; offer: string | null }>('/api/bookings', payload)
    if (!res.ok) {
      setErrors(res.fieldErrors ?? {})
      setStatus({ loading: false, error: res.error, conflict: !!res.fieldErrors?.room })
      return
    }
    const booking: StoredBooking = {
      kind: 'room',
      reference: res.data.reference,
      room: search.room!,
      checkIn: search.checkIn!,
      checkOut: search.checkOut!,
      adults: search.adults,
      children: search.children,
      rate,
      offer: res.data.offer ?? undefined,
      total: res.data.total,
      name: form.name.trim(),
      email: form.email.trim(),
      createdAt: new Date().toISOString(),
      status: 'confirmed',
    }
    add(booking)
    onConfirmed(booking)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <section aria-labelledby="details-h">
      <h2 id="details-h" className="font-display text-title">
        Thông tin của bạn
      </h2>
      <p className="mt-2 text-muted">Nhà chú Đông dùng thông tin này để gửi mã xác nhận và sắp xếp đón tiếp. Chưa thu tiền ngay trên web.</p>
      <form
        noValidate
        className="mt-10 grid gap-8"
        onSubmit={(e) => {
          e.preventDefault()
          void submit()
        }}
      >
        <div className="grid gap-8 md:grid-cols-2">
          <Field label="Họ và tên" error={errors.name}>
            <Input value={form.name} onChange={(e) => set('name', e.target.value)} autoComplete="name" />
          </Field>
          <Field label="Email" error={errors.email}>
            <Input type="email" value={form.email} onChange={(e) => set('email', e.target.value)} autoComplete="email" />
          </Field>
          <Field label="Số điện thoại" optional error={errors.phone} hint="Để tài xế liên hệ nếu bạn cần đón sân bay hoặc chỉ đường">
            <Input type="tel" value={form.phone} onChange={(e) => set('phone', e.target.value)} autoComplete="tel" />
          </Field>
          <Field label="Giờ dự kiến tới nơi">
            <Select value={form.arrival} onChange={(e) => set('arrival', e.target.value)}>
              {ARRIVAL_TIMES.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </Select>
          </Field>
        </div>
        <Field label="Ghi chú thêm" optional error={errors.requests} hint="Dị ứng món ăn, nôi cho bé, đặt trước gà nướng tối hoặc xe đón từ Liên Khương">
          <Textarea value={form.requests} onChange={(e) => set('requests', e.target.value)} maxLength={500} />
        </Field>
        <Checkbox
          checked={form.terms}
          onChange={(e) => set('terms', e.target.checked)}
          error={errors.terms}
          label={rate === 'advance' ? 'Tôi đồng ý điều kiện đặt phòng. Gói Đặt sớm thanh toán trước và hỗ trợ dời ngày 1 lần.' : 'Tôi đồng ý điều kiện đặt phòng, được hủy miễn phí trước ngày nhận phòng 5 ngày.'}
        />
        {status.error && (
          <FormMessage tone="error">
            {status.error}
            {status.conflict && (
              <>
                {' '}
                <button type="button" className="underline underline-offset-4" onClick={() => update({ step: 2, room: null })}>
                  Chọn hạng phòng khác
                </button>
              </>
            )}
          </FormMessage>
        )}
        <div className="flex items-center justify-between gap-4 border-t border-line pt-8">
          <Button variant="ghost" onClick={() => update({ step: 2 })}>
            Quay lại
          </Button>
          <Button type="submit" size="lg" loading={status.loading}>
            Xác nhận đặt phòng
          </Button>
        </div>
      </form>
    </section>
  )
}

function Summary({ search, rate }: { search: Search; rate: RateId }) {
  const { format } = useCurrency()
  const room = ROOMS.find((r) => r.slug === search.room)
  const quote = useMemo(
    () => (room && search.checkIn && search.checkOut ? quoteStay({ room: room.slug, checkIn: search.checkIn, checkOut: search.checkOut, adults: search.adults, rate, offer: search.offer }) : null),
    [room, search.checkIn, search.checkOut, search.adults, search.offer, rate],
  )
  const offer = findOffer(search.offer)
  const row = (label: ReactNode, value: ReactNode, tone?: 'save') => (
    <div className="flex items-baseline justify-between gap-4 text-[15px]">
      <dt className="text-muted">{label}</dt>
      <dd className={tone === 'save' ? 'text-success' : ''}>{value}</dd>
    </div>
  )
  return (
    <div className="border border-line bg-surface">
      {room ? <Photo image={room.images[0]} ratio="16/9" /> : <Photo image="exterior" ratio="16/9" />}
      <div className="p-6 md:p-7">
        <p className="caps text-muted">Tóm tắt đặt phòng</p>
        <h2 className="mt-2 font-display text-[26px] leading-tight">{room?.name ?? 'Tà Đùng Topview Homestay'}</h2>
        <dl className="mt-6 grid gap-3">
          {row('Nhận phòng', search.checkIn ? formatLong(search.checkIn) : '—')}
          {row('Trả phòng', search.checkOut ? formatLong(search.checkOut) : '—')}
          {row('Số khách', guestsLabel(search.adults, search.children))}
          {room && row('Gói giá', RATES.find((r) => r.id === rate)!.name)}
          {offer && row('Ưu đãi', offer.name)}
        </dl>
        {quote && (
          <dl className="mt-6 grid gap-3 border-t border-line pt-5">
            {row(`${format(quote.nightly)} × ${quote.nights} đêm`, format(quote.room))}
            {quote.rateSaving > 0 && row('Giảm đặt sớm', `−${format(quote.rateSaving)}`, 'save')}
            {quote.offerSaving > 0 && row(quote.offer?.name ?? 'Ưu đãi', `−${format(quote.offerSaving)}`, 'save')}
            {row('Phí dịch vụ lưu trú', format(quote.cityTax, { cents: true }))}
            <div className="mt-2 flex items-baseline justify-between border-t border-line pt-4">
              <dt className="eyebrow">Tổng cộng</dt>
              <dd className="font-display text-[26px]">{format(quote.total, { cents: true })}</dd>
            </div>
          </dl>
        )}
        {quote?.offerError && <p className="mt-4 text-sm text-danger">{quote.offerError}</p>}
        <p className="mt-5 text-sm text-muted">Thanh toán bằng VNĐ. Giá USD chỉ mang tính quy đổi tham khảo.</p>
      </div>
    </div>
  )
}

function Confirmation({ booking }: { booking: StoredBooking }) {
  const { format } = useCurrency()
  const room = ROOMS.find((r) => r.slug === booking.room)!
  const heading = useRef<HTMLHeadingElement>(null)
  useEffect(() => heading.current?.focus(), [])
  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="mx-auto grid max-w-4xl gap-10 md:grid-cols-[1fr_1fr] md:items-center">
      <Photo image={room.images[0]} ratio="4/5" className="rounded-[var(--radius-xs)]" />
      <div role="status">
        <CircleCheck className="size-9 text-success" strokeWidth={1.25} aria-hidden />
        <h2 ref={heading} tabIndex={-1} className="mt-5 font-display text-display focus:outline-none">
          {BOOKING_PAGE.confirmTitle}
        </h2>
        <p className="mt-4 text-[17px] text-muted">{BOOKING_PAGE.confirmBody}</p>
        <dl className="mt-8 grid gap-3 border-t border-line pt-6 text-[15px]">
          {[
            ['Mã xác nhận', <span className="font-medium tracking-wide">{booking.reference}</span>],
            ['Hạng phòng', room.name],
            ['Ngày lưu trú', `${formatShort(booking.checkIn)} – ${formatShort(booking.checkOut)} · ${nightsBetween(booking.checkIn, booking.checkOut)} đêm`],
            ['Số khách', guestsLabel(booking.adults, booking.children)],
            ['Tổng chi phí', format(booking.total, { cents: true })],
          ].map(([k, v]) => (
            <div key={String(k)} className="flex justify-between gap-6">
              <dt className="text-muted">{k}</dt>
              <dd className="text-right">{v}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-9 flex flex-wrap gap-3">
          <ButtonLink to="/stays">Xem lịch lưu trú</ButtonLink>
          <Button variant="outline" icon={<CalendarPlus className="size-4" strokeWidth={1.5} />} onClick={() => downloadICS({ title: `Lưu trú tại Tà Đùng Topview (${room.name})`, from: booking.checkIn, to: booking.checkOut, reference: booking.reference })}>
            Thêm vào lịch
          </Button>
        </div>
      </div>
    </motion.div>
  )
}

import { Check } from 'lucide-react'
import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react'

import { Accordion } from '../components/Accordion'
import { ArrowLink } from '../components/ArrowLink'
import { Button } from '../components/Button'
import { ChoiceGroup, TextArea, TextField } from '../components/Field'
import { PageHeader } from '../components/PageHeader'
import { Photo } from '../components/Photo'
import { Stepper } from '../components/Stepper'
import { CONSULT, IMG, SITE } from '../content'
import { postJson } from '../lib/api'
import { cx } from '../lib/cx'
import { formatDay } from '../lib/format'
import { readJson, removeKey, writeJson } from '../lib/storage'
import { useDocumentTitle } from '../lib/useDocumentTitle'
import { isOpenDay, todayIso, validateConsultStep, type FieldErrors } from '../shared/validation'

const KEY = 'halde:booking'
const STEPS = ['Dự án của bạn', 'Ngày và giờ', 'Thông tin của bạn']

type Form = { type: string; room: string; budget: string; date: string; time: string; name: string; email: string; phone: string; notes: string }
type Booking = Form & { reference: string }
const EMPTY: Form = { type: 'showroom', room: '', budget: '', date: '', time: '', name: '', email: '', phone: '', notes: '' }

const addDays = (iso: string, n: number) => {
  const d = new Date(iso + 'T12:00:00Z')
  d.setUTCDate(d.getUTCDate() + n)
  return d.toISOString().slice(0, 10)
}

type Slots = { state: 'idle' } | { state: 'loading' } | { state: 'error' } | { state: 'ready'; slots: { time: string; available: boolean }[] }

function useSlots(date: string) {
  const [slots, setSlots] = useState<Slots>({ state: 'idle' })
  const [nonce, setNonce] = useState(0)
  useEffect(() => {
    if (!date) return setSlots({ state: 'idle' })
    let live = true
    setSlots({ state: 'loading' })
    fetch(`/api/slots?date=${date}`)
      .then((r) => (r.ok ? (r.json() as Promise<{ slots: { time: string; available: boolean }[] }>) : Promise.reject(r.status)))
      .then((j) => live && setSlots({ state: 'ready', slots: j.slots }))
      .catch(() => live && setSlots({ state: 'error' }))
    return () => {
      live = false
    }
  }, [date, nonce])
  return { slots, retry: () => setNonce((n) => n + 1) }
}

export function Consultation() {
  useDocumentTitle('Book a visit')
  const [booking, setBooking] = useState<Booking | null>(() => readJson<Booking | null>(KEY, null))
  return (
    <>
      <PageHeader
        eyebrow="Book a visit"
        title={['Đến ngồi', '{s}it a while']}
        lede="Đặt một tiếng cùng nhà thiết kế tại showroom, buổi tư vấn thiết kế dài hơn hoặc gọi video. Chúng tôi xác nhận qua email trong vòng một ngày làm việc.orking day."
      />
      <section className="container-page grid gap-14 pb-28 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:gap-20">
        <div>{booking ? <Confirmed booking={booking} onReset={() => (removeKey(KEY), setBooking(null))} /> : <BookingForm onDone={(b) => (writeJson(KEY, b), setBooking(b))} />}</div>
        <aside className="flex flex-col gap-10">
          <Photo src={IMG.showroom} alt="Sàn showroom" ratio="4 / 3" />
          <div>
            <p className="label-track text-muted">Showroom</p>
            <address className="mt-3 text-[15px] leading-relaxed not-italic">{SITE.address.join(', ')}</address>
            <dl className="mt-4 space-y-1 text-[14px]">
              {SITE.hours.map((h) => (
                <div key={h.days} className="flex justify-between gap-4 border-b border-line pb-1.5">
                  <dt className="text-muted">{h.days}</dt>
                  <dd>{h.time}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div>
            <h2 className="font-serif text-[1.375rem] uppercase">Câu hỏi</h2>
            <Accordion items={CONSULT.faq} className="mt-4" />
          </div>
        </aside>
      </section>
    </>
  )
}

function Confirmed({ booking, onReset }: { booking: Booking; onReset: () => void }) {
  const type = CONSULT.types.find((t) => t.id === booking.type)
  const ref = useRef<HTMLHeadingElement>(null)
  useEffect(() => ref.current?.focus(), [])
  return (
    <div role="status" className="border border-line bg-linen p-8 sm:p-12">
      <span className="grid size-12 place-items-center rounded-full bg-espresso text-cream">
        <Check className="size-5" strokeWidth={1.5} aria-hidden />
      </span>
      <h2 ref={ref} tabIndex={-1} className="mt-8 font-display text-[clamp(2rem,1.5rem+1.6vw,3rem)] focus:outline-none">
        Đã nhận lịch hẹn
      </h2>
      <p className="mt-4 max-w-md text-[15.5px] text-ink-2">
        Thank you, {booking.name.split(' ')[0]}. We have sent a confirmation to {booking.email}. Reference <strong className="font-semibold">{booking.reference}</strong>.
      </p>
      <dl className="mt-10 grid gap-6 border-t border-line-strong pt-6 sm:grid-cols-3">
        <div>
          <dt className="label-track text-muted">Lịch hẹn</dt>
          <dd className="mt-2 text-[15px]">
            {type?.title}, {type?.duration}
          </dd>
        </div>
        <div>
          <dt className="label-track text-muted">Thời gian</dt>
          <dd className="mt-2 text-[15px]">
            {formatDay(booking.date)}, {booking.time}
          </dd>
        </div>
        <div>
          <dt className="label-track text-muted">Bạn đang làm gì</dt>
          <dd className="mt-2 text-[15px]">
            {booking.room}, {booking.budget}
          </dd>
        </div>
      </dl>
      <div className="mt-12 flex flex-wrap items-center gap-x-10 gap-y-5">
        <ArrowLink to="/collection">Xem trước khi tới</ArrowLink>
        <Button variant="ghost" size="sm" onClick={onReset}>
          Đặt lịch khác
        </Button>
      </div>
    </div>
  )
}

function BookingForm({ onDone }: { onDone: (b: Booking) => void }) {
  const [step, setStep] = useState(0)
  const [form, setForm] = useState<Form>(EMPTY)
  const [errors, setErrors] = useState<FieldErrors>({})
  const [submitting, setSubmitting] = useState(false)
  const [serverError, setServerError] = useState('')
  const top = useRef<HTMLDivElement>(null)
  const today = todayIso()
  const days = useMemo(() => Array.from({ length: 28 }, (_, i) => addDays(today, i + 1)).filter(isOpenDay).slice(0, 15), [today])
  const { slots, retry } = useSlots(form.date)

  const set = <K extends keyof Form>(k: K, v: Form[K]) => {
    setForm((f) => ({ ...f, [k]: v, ...(k === 'date' ? { time: '' } : {}) }))
    setErrors((e) => {
      const { [k]: _drop, ...rest } = e
      return rest
    })
  }

  const goto = (n: number) => {
    setStep(n)
    setServerError('')
    top.current?.scrollIntoView({ block: 'start' })
    window.setTimeout(() => top.current?.querySelector<HTMLElement>('input,button')?.focus(), 50)
  }

  async function submit(e: FormEvent) {
    e.preventDefault()
    const errs = validateConsultStep(step, form)
    setErrors(errs)
    if (Object.keys(errs).length) return
    if (step < STEPS.length - 1) return goto(step + 1)
    setSubmitting(true)
    setServerError('')
    const res = await postJson<{ reference: string }>('/api/consultations', form)
    setSubmitting(false)
    if (!res.ok) {
      const fe = res.fieldErrors ?? {}
      setErrors(fe)
      setServerError(res.error)
      if (fe.type || fe.room || fe.budget) setStep(0)
      else if (fe.date || fe.time) setStep(1)
      return
    }
    onDone({ ...form, reference: res.data.reference })
  }

  return (
    <div ref={top} className="scroll-mt-28">
      <Stepper steps={STEPS} current={step} onSelect={(n) => n < step && goto(n)} />
      <form onSubmit={submit} noValidate className="mt-10" aria-label={STEPS[step]}>
        {step === 0 && (
          <div className="flex flex-col gap-10">
            <fieldset>
              <legend className="mb-4 label-track text-ink-2">Lịch hẹn</legend>
              <div className="grid gap-3 sm:grid-cols-3">
                {CONSULT.types.map((t) => (
                  <label key={t.id} className="relative">
                    <input type="radio" name="type" value={t.id} checked={form.type === t.id} onChange={() => set('type', t.id)} className="peer sr-only" />
                    <span className="flex h-full cursor-pointer flex-col border border-line-strong p-5 transition-colors peer-checked:border-espresso peer-checked:bg-espresso peer-checked:text-cream peer-focus-visible:outline-2 peer-focus-visible:outline-offset-3 peer-focus-visible:outline-ink hover:border-ink [&_.meta]:text-muted peer-checked:[&_.meta]:text-cream-muted">
                      <span className="font-serif text-[1.125rem] uppercase">{t.title}</span>
                      <span className="meta mt-1 text-[13px]">
                        {t.duration} · {t.price}
                      </span>
                      <span className="meta mt-3 text-[13.5px] leading-snug">{t.body}</span>
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>
            <ChoiceGroup label="Bạn đang làm không gian nào?" name="room" options={CONSULT.rooms} value={form.room} onChange={(v) => set('room', v)} error={errors.room} />
            <ChoiceGroup label="Budget, roughly" name="budget" options={CONSULT.budgets} value={form.budget} onChange={(v) => set('budget', v)} error={errors.budget} />
          </div>
        )}

        {step === 1 && (
          <div className="flex flex-col gap-10">
            <fieldset aria-describedby={errors.date ? 'date-err' : undefined}>
              <legend className="mb-4 label-track text-ink-2">Chọn ngày</legend>
              <div className="grid grid-cols-3 gap-2 sm:grid-cols-5">
                {days.map((d) => {
                  const dt = new Date(d + 'T12:00:00')
                  return (
                    <label key={d} className="relative">
                      <input type="radio" name="date" value={d} checked={form.date === d} onChange={() => set('date', d)} className="peer sr-only" aria-label={formatDay(d)} />
                      <span className="flex min-h-[4.5rem] cursor-pointer flex-col items-center justify-center border border-line-strong py-2 transition-colors peer-checked:border-espresso peer-checked:bg-espresso peer-checked:text-cream peer-focus-visible:outline-2 peer-focus-visible:outline-offset-3 peer-focus-visible:outline-ink hover:border-ink">
                        <span className="text-[11px] tracking-[0.12em] uppercase">{dt.toLocaleDateString('vi-VN', { weekday: 'short' })}</span>
                        <span className="font-serif text-[1.375rem] leading-tight">{dt.getDate()}</span>
                        <span className="text-[11px]">{dt.toLocaleDateString('vi-VN', { month: 'short' })}</span>
                      </span>
                    </label>
                  )
                })}
              </div>
              {errors.date && (
                <p id="date-err" role="alert" className="mt-3 text-[13px] text-danger">
                  {errors.date}
                </p>
              )}
            </fieldset>
            <fieldset aria-describedby={errors.time ? 'time-err' : undefined} aria-busy={slots.state === 'loading'}>
              <legend className="mb-4 label-track text-ink-2">Chọn giờ</legend>
              {slots.state === 'idle' && <p className="text-[14px] text-muted">Chọn ngày để xem khung giờ còn trống.</p>}
              {slots.state === 'loading' && (
                <div className="grid grid-cols-3 gap-2 sm:grid-cols-6" aria-label="Đang tải khung giờ">
                  {Array.from({ length: 6 }, (_, i) => (
                    <div key={i} className="skeleton h-11" />
                  ))}
                </div>
              )}
              {slots.state === 'error' && (
                <div role="alert" className="flex flex-wrap items-center gap-4 text-[14px] text-danger">
                  Không tải được khung giờ của ngày này.
                  <Button variant="outline" size="sm" onClick={retry}>
                    Thử lại
                  </Button>
                </div>
              )}
              {slots.state === 'ready' && (
                <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
                  {slots.slots.map((s) => (
                    <label key={s.time} className="relative">
                      <input
                        type="radio"
                        name="time"
                        value={s.time}
                        disabled={!s.available}
                        checked={form.time === s.time}
                        onChange={() => set('time', s.time)}
                        className="peer sr-only"
                        aria-label={`${s.time}${s.available ? '' : ', taken'}`}
                      />
                      <span
                        className={cx(
                          'flex h-11 items-center justify-center border text-[14px] tabular-nums transition-colors peer-focus-visible:outline-2 peer-focus-visible:outline-offset-3 peer-focus-visible:outline-ink',
                          s.available
                            ? 'cursor-pointer border-line-strong peer-checked:border-espresso peer-checked:bg-espresso peer-checked:text-cream hover:border-ink'
                            : 'cursor-not-allowed border-line bg-linen text-muted line-through',
                        )}
                      >
                        {s.time}
                      </span>
                    </label>
                  ))}
                </div>
              )}
              {errors.time && (
                <p id="time-err" role="alert" className="mt-3 text-[13px] text-danger">
                  {errors.time}
                </p>
              )}
            </fieldset>
          </div>
        )}

        {step === 2 && (
          <div className="grid gap-8 sm:grid-cols-2">
            <TextField label="Họ và tên" autoComplete="name" value={form.name} onChange={(e) => set('name', e.target.value)} error={errors.name} />
            <TextField label="Email" type="email" autoComplete="email" value={form.email} onChange={(e) => set('email', e.target.value)} error={errors.email} />
            <TextField label="Số điện thoại" type="tel" autoComplete="tel" optional value={form.phone} onChange={(e) => set('phone', e.target.value)} error={errors.phone} />
            <TextArea
              label="Cần lưu ý thêm điều gì?"
              optional
              className="sm:col-span-2"
              placeholder="Bản vẽ, kích thước, món bạn muốn xem…"
              value={form.notes}
              onChange={(e) => set('notes', e.target.value)}
              error={errors.notes}
            />
          </div>
        )}

        {serverError && (
          <p role="alert" className="mt-8 border-l-2 border-danger pl-4 text-[14px] text-danger">
            {serverError}
          </p>
        )}

        <div className="mt-12 flex items-center justify-between gap-4 border-t border-line pt-8">
          {step > 0 ? (
            <Button variant="ghost" onClick={() => goto(step - 1)}>
              Quay lại
            </Button>
          ) : (
            <span />
          )}
          <Button type="submit" icon={step < 2} loading={submitting}>
            {step < 2 ? 'Continue' : 'Gửi yêu cầu đặt lịch'}
          </Button>
        </div>
      </form>
    </div>
  )
}

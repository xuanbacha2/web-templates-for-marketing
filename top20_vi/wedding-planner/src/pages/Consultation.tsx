import { CalendarX2, Check, LoaderCircle, Store, Video } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useRef, useState, type FormEvent } from 'react'
import { useSearchParams } from 'react-router'

import { Badge } from '../components/Badge'
import { Button, ButtonLink } from '../components/Button'
import { Card } from '../components/Card'
import { Field, Input, Select, Textarea } from '../components/Field'
import { useToast } from '../components/Toast'
import { BRAND, CONSULTATION } from '../data'
import { postJson } from '../lib/api'
import { cx } from '../lib/cx'
import { longDate } from '../lib/format'
import { useLocalState } from '../lib/store'
import { useDocumentTitle } from '../lib/useDocumentTitle'
import { bookableDays, validateConsultation, type FieldErrors } from '../shared/validation'

type Booking = { reference: string; type: string; date: string; time: string; name: string; interest: string }
type Slot = { time: string; available: boolean }

const STEPS = ['Hình thức gặp', 'Chọn ngày & giờ', 'Thông tin hai bạn']

export function Consultation() {
  useDocumentTitle('Đặt lịch tư vấn')
  const toast = useToast()
  const [params] = useSearchParams()
  const initialInterest = CONSULTATION.interests.find((i) => i === params.get('interest')) ?? (params.get('interest') ? 'Tổ chức trọn gói' : '')
  const [step, setStep] = useState(0)
  const [form, setForm] = useState({ type: 'video', interest: initialInterest, date: '', time: '', name: '', email: '', guests: '', weddingDate: '', notes: '' })
  const [errors, setErrors] = useState<FieldErrors>({})
  const [slots, setSlots] = useState<{ state: 'idle' | 'loading' | 'ready' | 'error'; list: Slot[] }>({ state: 'idle', list: [] })
  const [busy, setBusy] = useState(false)
  const [formError, setFormError] = useState<string>()
  const [bookings, setBookings] = useLocalState<Booking[]>('consultations', [])
  const [done, setDone] = useState<Booking | null>(null)
  const days = bookableDays()
  const headingRef = useRef<HTMLHeadingElement>(null)
  const set = (k: keyof typeof form, v: string) => setForm((f) => ({ ...f, [k]: v }))

  useEffect(() => {
    if (!form.date) return
    let live = true
    setSlots({ state: 'loading', list: [] })
    fetch(`/api/slots?date=${form.date}`)
      .then((r) => (r.ok ? (r.json() as Promise<{ slots: Slot[] }>) : Promise.reject(r)))
      .then((d: { slots: Slot[] }) => live && setSlots({ state: 'ready', list: d.slots }))
      .catch(() => live && setSlots({ state: 'error', list: [] }))
    return () => {
      live = false
    }
  }, [form.date])

  useEffect(() => {
    headingRef.current?.focus()
  }, [step, done])

  const pick = (keys: string[]) => {
    const all = validateConsultation({ ...form, guests: form.guests || undefined })
    return Object.fromEntries(Object.entries(all).filter(([k]) => keys.includes(k)))
  }
  const next = () => {
    const errs = pick(step === 0 ? ['type', 'interest'] : ['date', 'time'])
    setErrors(errs)
    if (!Object.keys(errs).length) setStep(step + 1)
  }
  const submit = async (e: FormEvent) => {
    e.preventDefault()
    if (step < 2) return next()
    const body = { ...form, guests: form.guests || undefined }
    const errs = validateConsultation(body)
    setErrors(errs)
    if (Object.keys(errs).length) {
      if (errs.type || errs.interest) setStep(0)
      else if (errs.date || errs.time) setStep(1)
      return
    }
    setBusy(true)
    setFormError(undefined)
    const res = await postJson<{ reference: string }>('/api/consultations', body)
    setBusy(false)
    if (!res.ok) {
      setErrors(res.fieldErrors ?? {})
      return setFormError(res.error)
    }
    const b: Booking = { reference: res.data.reference, type: form.type, date: form.date, time: form.time, name: form.name.trim(), interest: form.interest }
    setBookings([b, ...bookings])
    setDone(b)
  }

  if (done)
    return (
      <section className="frame flex min-h-[70svh] flex-col items-center justify-center gap-6 px-5 py-20 text-center">
        <span className="round inline-flex size-16 items-center justify-center rounded-full bg-ink text-white">
          <Check className="size-7" aria-hidden />
        </span>
        <h1 ref={headingRef} tabIndex={-1} className="display text-[clamp(44px,6vw,78px)] focus:outline-none">
          Hẹn sớm gặp {done.name}
        </h1>
        <p className="max-w-md text-[16px] text-body">
          Lịch {done.type === 'video' ? 'gọi video trực tuyến' : 'gặp tại văn phòng Thảo Điền'} của bạn đã được giữ vào {longDate(done.date)} lúc {done.time}. Chi tiết đã được gửi qua email kèm mã đặt lịch{' '}
          <strong className="font-medium text-ink">{done.reference}</strong>.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <ButtonLink to="/planning">Mở bộ công cụ lập kế hoạch</ButtonLink>
          <Button
            variant="outline"
            onClick={() => {
              setDone(null)
              setStep(0)
              setForm({ ...form, date: '', time: '', notes: '' })
            }}
          >
            Đặt thêm lịch khác
          </Button>
        </div>
      </section>
    )

  return (
    <div className="frame grid lg:grid-cols-[1fr_1.4fr]">
      <aside className="flex flex-col gap-6 border-b border-line px-5 pt-14 pb-10 sm:px-10 lg:border-r lg:border-b-0 lg:px-20 lg:pt-20">
        <p className="eyebrow">Tư vấn cùng planner</p>
        <h1 className="display animate-rise text-[clamp(44px,5.2vw,74px)]">{CONSULTATION.title}</h1>
        <p className="max-w-md text-[16px] leading-relaxed text-body">{CONSULTATION.body}</p>
        <div className="text-[14px] text-body">
          <p>{BRAND.studio}</p>
          <p>{BRAND.hours}</p>
          <p>{BRAND.phone}</p>
        </div>
        {bookings.length > 0 && (
          <Card tone="paper" className="mt-4 flex flex-col gap-3 p-5">
            <h2 className="text-[14px] font-medium text-ink">Lịch hẹn đã đặt của bạn</h2>
            <ul className="flex flex-col gap-3">
              {bookings.map((b) => (
                <li key={b.reference} className="flex items-start justify-between gap-3 border-t border-line pt-3 text-[14px]">
                  <span>
                    <span className="block text-ink">
                      {longDate(b.date)}, {b.time}
                    </span>
                    <span className="text-muted">
                      {b.type === 'video' ? 'Gọi video' : 'Tại văn phòng Thảo Điền'} · {b.reference}
                    </span>
                  </span>
                  <Button
                    variant="ghost"
                    size="sm"
                    icon={<CalendarX2 className="size-4" aria-hidden />}
                    onClick={() => {
                      setBookings(bookings.filter((x) => x.reference !== b.reference))
                      toast(`Đã hủy lịch ${b.reference}`)
                    }}
                    aria-label={`Hủy lịch tư vấn ${b.reference}`}
                  >
                    Hủy
                  </Button>
                </li>
              ))}
            </ul>
          </Card>
        )}
      </aside>

      <form onSubmit={submit} noValidate className="flex flex-col gap-8 px-5 py-10 sm:px-10 lg:px-16 lg:py-20">
        <ol className="flex flex-wrap gap-2" aria-label="Tiến trình đặt lịch">
          {STEPS.map((s, i) => (
            <li key={s}>
              <Badge tone={i === step ? 'ink' : i < step ? 'success' : 'neutral'}>
                {i < step && <Check className="size-3.5" aria-hidden />}
                <span>
                  <span className="sr-only">{i < step ? 'Đã xong: ' : i === step ? 'Hiện tại: ' : ''}</span>
                  {i + 1}. {s}
                </span>
              </Badge>
            </li>
          ))}
        </ol>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={step} initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }} transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }} className="flex flex-col gap-8">
            <h2 ref={headingRef} tabIndex={-1} className="display text-[40px] focus:outline-none">
              {step === 0 ? 'Hai bạn muốn trao đổi theo cách nào?' : step === 1 ? 'Chọn ngày và khung giờ phù hợp' : 'Một vài thông tin cơ bản'}
            </h2>
            {step === 0 && (
              <>
                <fieldset>
                  <legend className="mb-3 text-[13px] font-medium text-ink">Hình thức gặp mặt</legend>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {CONSULTATION.types.map((t) => {
                      const on = form.type === t.id
                      const Icon = t.id === 'video' ? Video : Store
                      return (
                        <label
                          key={t.id}
                          className={cx(
                            'flex cursor-pointer items-start gap-4 rounded-[var(--radius-md)] border p-5 transition-colors has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ink',
                            on ? 'border-ink bg-paper' : 'border-line hov:border-ink/60',
                          )}
                        >
                          <input type="radio" name="type" value={t.id} checked={on} onChange={() => set('type', t.id)} className="sr-only" />
                          <Icon className="mt-0.5 size-5 text-ink" strokeWidth={1.5} aria-hidden />
                          <span className="flex flex-col gap-1">
                            <span className="text-[16px] font-medium text-ink">{t.label}</span>
                            <span className="text-[14px] text-muted">{t.note}</span>
                          </span>
                        </label>
                      )
                    })}
                  </div>
                </fieldset>
                <Field label="Dịch vụ hai bạn đang cân nhắc" error={errors.interest}>
                  <Select value={form.interest} onChange={(e) => set('interest', e.target.value)}>
                    <option value="">Chọn một mục</option>
                    {CONSULTATION.interests.map((i) => (
                      <option key={i}>{i}</option>
                    ))}
                  </Select>
                </Field>
              </>
            )}
            {step === 1 && (
              <>
                <fieldset>
                  <legend className="mb-3 text-[13px] font-medium text-ink">Ngày gặp</legend>
                  <div className="grid grid-cols-3 gap-2 sm:grid-cols-5">
                    {days.map((d) => {
                      const dt = new Date(d + 'T12:00:00')
                      const on = form.date === d
                      return (
                        <button
                          key={d}
                          type="button"
                          aria-pressed={on}
                          aria-label={longDate(d)}
                          onClick={() => setForm((f) => ({ ...f, date: d, time: '' }))}
                          className={cx('flex flex-col items-center gap-0.5 rounded-[var(--radius-sm)] border py-3 transition-colors', on ? 'border-ink bg-ink text-white' : 'border-line text-ink hov:border-ink')}
                        >
                          <span className={cx('text-[12px]', on ? 'text-white/80' : 'text-muted')}>{dt.toLocaleDateString('vi-VN', { weekday: 'short' })}</span>
                          <span className="text-[22px] leading-none">{dt.getDate()}</span>
                          <span className={cx('text-[12px]', on ? 'text-white/80' : 'text-muted')}>{dt.toLocaleDateString('vi-VN', { month: 'short' })}</span>
                        </button>
                      )
                    })}
                  </div>
                  {errors.date && <p className="mt-2 text-[13px] text-danger">{errors.date}</p>}
                </fieldset>
                <fieldset aria-busy={slots.state === 'loading'}>
                  <legend className="mb-3 text-[13px] font-medium text-ink">Khung giờ</legend>
                  {!form.date ? (
                    <p className="text-[14px] text-muted">Chọn một ngày ở trên để xem các khung giờ còn trống.</p>
                  ) : slots.state === 'loading' ? (
                    <p className="flex items-center gap-2 text-[14px] text-muted" role="status">
                      <LoaderCircle className="size-4 animate-spin" aria-hidden /> Đang kiểm tra lịch trống…
                    </p>
                  ) : slots.state === 'error' ? (
                    <p className="text-[14px] text-danger" role="alert">
                      Chưa tải được khung giờ của ngày này. Bạn bấm lại vào ngày đó để thử lại nhé.
                    </p>
                  ) : slots.list.every((s) => !s.available) ? (
                    <p className="text-[14px] text-muted">Ngày này đã kín lịch. Bạn chọn ngày kế tiếp nhé.</p>
                  ) : (
                    <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
                      {slots.list.map((s) => (
                        <button
                          key={s.time}
                          type="button"
                          disabled={!s.available}
                          aria-pressed={form.time === s.time}
                          onClick={() => set('time', s.time)}
                          className={cx(
                            'h-11 rounded-full border text-[14px] tabular-nums transition-colors disabled:cursor-not-allowed disabled:border-dashed disabled:text-faint disabled:line-through',
                            form.time === s.time ? 'border-ink bg-ink text-white' : 'border-line text-ink hov:border-ink',
                          )}
                        >
                          <span className="sr-only">{s.available ? '' : 'Đã kín: '}</span>
                          {s.time}
                        </button>
                      ))}
                    </div>
                  )}
                  {errors.time && <p className="mt-2 text-[13px] text-danger">{errors.time}</p>}
                </fieldset>
              </>
            )}
            {step === 2 && (
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Tên hai bạn" error={errors.name}>
                  <Input autoComplete="name" value={form.name} onChange={(e) => set('name', e.target.value)} placeholder="Minh Anh & Quốc Bảo" />
                </Field>
                <Field label="Email nhận xác nhận" error={errors.email}>
                  <Input type="email" autoComplete="email" value={form.email} onChange={(e) => set('email', e.target.value)} placeholder="ban@example.com" />
                </Field>
                <Field label="Ngày cưới dự kiến" optional error={errors.weddingDate}>
                  <Input type="date" value={form.weddingDate} onChange={(e) => set('weddingDate', e.target.value)} />
                </Field>
                <Field label="Số khách dự kiến" optional error={errors.guests}>
                  <Input inputMode="numeric" value={form.guests} onChange={(e) => set('guests', e.target.value.replace(/\D/g, ''))} placeholder="130" />
                </Field>
                <Field label="Điều hai bạn muốn chia sẻ thêm" optional error={errors.notes} className="sm:col-span-2">
                  <Textarea value={form.notes} onChange={(e) => set('notes', e.target.value)} placeholder="Địa điểm đang ưng, có làm lễ gia tiên cùng ngày không, khoảng ngân sách dự trù..." />
                </Field>
                <p className="text-[14px] text-muted sm:col-span-2">
                  {form.type === 'video' ? 'Gọi video trực tuyến' : 'Gặp tại văn phòng Thảo Điền'} vào {form.date ? longDate(form.date) : 'ngày chưa chọn'} lúc {form.time || 'giờ chưa chọn'}.
                </p>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
        {formError && (
          <p role="alert" className="rounded-[var(--radius-sm)] bg-danger-soft px-4 py-3 text-[14px] text-danger">
            {formError}
          </p>
        )}
        <div className="flex flex-wrap items-center gap-3 border-t border-line pt-6">
          {step > 0 && (
            <Button variant="outline" onClick={() => setStep(step - 1)}>
              Quay lại
            </Button>
          )}
          <Button type="submit" loading={busy} arrow={step < 2}>
            {step < 2 ? 'Tiếp tục' : 'Xác nhận đặt lịch'}
          </Button>
        </div>
      </form>
    </div>
  )
}

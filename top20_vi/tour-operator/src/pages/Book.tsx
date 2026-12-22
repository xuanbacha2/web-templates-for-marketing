import { ArrowLeft, ArrowRight, CalendarCheck, Check, Mail, ShieldCheck } from 'lucide-react'
import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react'
import { Link, useParams, useSearchParams } from 'react-router'

import { Badge } from '../components/Badge'
import { Button, ButtonLink } from '../components/Button'
import { Counter } from '../components/Counter'
import { Checkbox, Field, FormMessage, Input, Select, Textarea } from '../components/Field'
import { PageHero } from '../components/PageHero'
import { Photo } from '../components/Photo'
import { Steps } from '../components/Steps'
import { ADD_ONS, BRAND, COUNTRIES, ROOM_TYPES, TOURS } from '../data'
import { postJson } from '../lib/api'
import { cx } from '../lib/cx'
import { useStore, type Trip } from '../lib/store'
import { useDocumentTitle } from '../lib/useDocumentTitle'
import { addDays, formatDate, money } from '../shared/departures'
import { MAX_PARTY, quote, validateBookingStep, type BookingInput, type FieldErrors } from '../shared/validation'
import { NotFound } from './NotFound'
import { useDepartures } from './Tour'

const STEPS = ['Chọn chuyến', 'Thông tin khách', 'Xác nhận']
const STEP_OF: Record<string, number> = { tour: 0, date: 0, adults: 0, children: 0, room: 0, addOns: 0, name: 1, email: 1, phone: 1, country: 1, notes: 1, terms: 2 }
const draftKey = (slug: string) => `chantroi.draft.${slug}`

function loadDraft(slug: string): Partial<BookingInput> {
  try {
    return JSON.parse(localStorage.getItem(draftKey(slug)) ?? '{}') as Partial<BookingInput>
  } catch {
    return {}
  }
}

export function Book() {
  const { slug = '' } = useParams()
  const [params] = useSearchParams()
  const tour = TOURS.find((t) => t.slug === slug)
  useDocumentTitle(tour ? `Đặt tour ${tour.title}` : 'Không tìm thấy cung đường')
  const { addTrip } = useStore()
  const deps = useDepartures(tour?.slug)

  const [form, setForm] = useState<BookingInput>(() => {
    const draft = loadDraft(slug)
    const adults = Number(params.get('adults'))
    return {
      tour: slug,
      date: params.get('date') ?? draft.date ?? '',
      adults: adults >= 1 && adults <= MAX_PARTY ? adults : (draft.adults ?? 2),
      children: draft.children ?? 0,
      room: draft.room ?? 'shared',
      addOns: draft.addOns ?? [],
      name: draft.name ?? '',
      email: draft.email ?? '',
      phone: draft.phone ?? '',
      country: draft.country ?? '',
      notes: draft.notes ?? '',
      terms: false,
    }
  })
  const [step, setStep] = useState(0)
  const [errors, setErrors] = useState<FieldErrors>({})
  const [status, setStatus] = useState<'idle' | 'loading' | 'error'>('idle')
  const [serverError, setServerError] = useState('')
  const [done, setDone] = useState<Trip | null>(null)
  const top = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (done) return
    const { terms: _t, ...rest } = form
    try {
      localStorage.setItem(draftKey(slug), JSON.stringify(rest))
    } catch {
      /* ignore */
    }
  }, [form, slug, done])

  const dep = deps.list.find((d) => d.date === form.date)
  const q = useMemo(() => (tour && dep ? quote(tour, dep.price, form) : null), [tour, dep, form])

  if (!tour) return <NotFound />

  const update = <K extends keyof BookingInput>(key: K, value: BookingInput[K]) => {
    setForm((f) => ({ ...f, [key]: value }))
    if (errors[key]) setErrors(({ [key]: _gone, ...rest }) => rest)
  }

  const go = (n: number) => {
    setStep(n)
    requestAnimationFrame(() => top.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }))
  }

  const focusFirstError = (errs: FieldErrors) => {
    requestAnimationFrame(() => {
      const el = document.querySelector<HTMLElement>('[aria-invalid="true"]')
      el?.focus()
    })
    return errs
  }

  const next = (e: FormEvent) => {
    e.preventDefault()
    const errs = validateBookingStep(step, form)
    if (Object.keys(errs).length) return setErrors(focusFirstError(errs))
    if (step < 2) return go(step + 1)
    void submit()
  }

  async function submit() {
    setStatus('loading')
    setServerError('')
    const res = await postJson<{ reference: string; total: number; deposit: number }>('/api/bookings', form)
    if (!res.ok) {
      setStatus('error')
      setServerError(res.error)
      if (res.fieldErrors) {
        setErrors(res.fieldErrors)
        const first = Math.min(...Object.keys(res.fieldErrors).map((k) => STEP_OF[k] ?? 2))
        if (first < step) go(first)
      }
      return
    }
    const { terms: _t, ...rest } = form
    const trip: Trip = { ...rest, reference: res.data.reference, total: res.data.total, deposit: res.data.deposit, createdAt: new Date().toISOString(), status: 'Requested' }
    addTrip(trip)
    try {
      localStorage.removeItem(draftKey(slug))
    } catch {
      /* ignore */
    }
    setStatus('idle')
    setDone(trip)
    requestAnimationFrame(() => top.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }))
  }

  const party = form.adults + form.children

  return (
    <>
      <PageHero
        size="sm"
        photo={tour.photo}
        eyebrow={done ? 'Đã tiếp nhận yêu cầu' : `Bước ${step + 1} / 3`}
        title={done ? 'Suất của bạn đang được giữ tạm' : `Đặt cung ${tour.title}`}
        crumbs={[{ label: 'Cung đường', to: '/tours' }, { label: tour.title, to: `/tours/${tour.slug}` }, { label: 'Đặt tour' }]}
      />
      <div ref={top} className="mx-auto mt-12 grid max-w-[1400px] scroll-mt-6 gap-10 px-5 sm:px-8 lg:grid-cols-[minmax(0,1fr)_400px] lg:px-12">
        {done ? (
          <section aria-labelledby="done-title" className="flex flex-col gap-8 rounded-[var(--radius-md)] bg-surface p-6 shadow-card sm:p-10">
            <span className="inline-flex size-14 items-center justify-center rounded-full bg-success-soft text-success"><Check className="size-7" aria-hidden /></span>
            <div className="flex flex-col gap-3" role="status">
              <h2 id="done-title" className="display text-[clamp(2rem,1.4rem+1.8vw,3rem)]">Cảm ơn {done.name.split(' ').slice(-1)[0]}.</h2>
              <p className="max-w-xl text-[15px] leading-relaxed text-body">
                Chúng tôi đang giữ tạm {party} suất cho đợt khởi hành ngày {formatDate(done.date)}. Điều hành viên sẽ gửi email xác nhận về {done.email} trong vòng 24 giờ và hướng dẫn cọc giữ chỗ.
              </p>
            </div>
            <dl className="grid gap-4 rounded-[var(--radius-sm)] bg-paper p-5 sm:grid-cols-3">
              <div><dt className="text-[12px] text-body">Mã đặt chỗ</dt><dd className="text-[18px] font-semibold text-ink">{done.reference}</dd></div>
              <div><dt className="text-[12px] text-body">Tổng chi phí</dt><dd className="text-[18px] font-semibold text-ink">{money(done.total)}</dd></div>
              <div><dt className="text-[12px] text-body">Tiền cọc (20%)</dt><dd className="text-[18px] font-semibold text-ink">{money(done.deposit)}</dd></div>
            </dl>
            <ol className="flex flex-col gap-4 text-[14px] text-ink">
              {[
                { icon: Mail, t: 'Email xác nhận lịch trình', b: 'Gửi chi tiết điểm đón xe, danh sách đồ cần chuẩn bị và số điện thoại leader trong ngày.' },
                { icon: ShieldCheck, t: 'Chốt suất bằng khoản cọc 20%', b: 'Chuyển khoản giữ chỗ sau khi nhận xác nhận. Phần còn lại đóng trước ngày khởi hành 7 ngày.' },
                { icon: CalendarCheck, t: 'Gọi kiểm tra thể lực & trang bị', b: 'Trước ngày đi 5 ngày, leader gọi rà soát giày dép, áo mưa, chế độ ăn và dự báo thời tiết rừng.' },
              ].map((s) => (
                <li key={s.t} className="flex gap-4">
                  <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-peach"><s.icon className="size-4" aria-hidden /></span>
                  <div><p className="font-semibold">{s.t}</p><p className="text-body">{s.b}</p></div>
                </li>
              ))}
            </ol>
            <div className="flex flex-wrap gap-3">
              <ButtonLink to="/trips">Xem Chuyến đi của tôi</ButtonLink>
              <ButtonLink to="/tours" variant="outline">Xem thêm cung khác</ButtonLink>
            </div>
          </section>
        ) : (
          <form onSubmit={next} noValidate className="flex min-w-0 flex-col gap-8" aria-labelledby="book-step">
            <Steps steps={STEPS} current={step} />
            <h2 id="book-step" className="sr-only">{STEPS[step]}</h2>

            {step === 0 && (
              <>
                <fieldset className="flex flex-col gap-3" aria-describedby={errors.date ? 'err-date' : undefined}>
                  <legend className="mb-3 font-sans text-[18px] font-semibold text-ink">Chọn đợt khởi hành</legend>
                  {deps.status === 'loading' && Array.from({ length: 4 }, (_, i) => <div key={i} className="skeleton h-[72px] rounded-[var(--radius-sm)]" aria-hidden />)}
                  {deps.status === 'loading' && <p className="sr-only" role="status">Đang tải lịch khởi hành</p>}
                  {deps.status === 'error' && (
                    <FormMessage tone="error">
                      Không tải được lịch khởi hành. <button type="button" className="font-semibold underline" onClick={deps.retry}>Thử lại</button>
                    </FormMessage>
                  )}
                  <div className="grid gap-3 sm:grid-cols-2">
                    {deps.list.map((d) => {
                      const full = d.seatsLeft === 0
                      const checked = form.date === d.date
                      return (
                        <label
                          key={d.date}
                          className={cx(
                            'flex min-h-[72px] cursor-pointer items-center justify-between gap-3 rounded-[var(--radius-sm)] border bg-surface px-4 py-3 transition-[border-color,box-shadow] has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-brand',
                            checked ? 'border-brand shadow-[0_0_0_3px_rgb(62_91_147/0.15)]' : 'border-line hover:border-ink/40',
                            full && 'cursor-not-allowed opacity-55',
                            errors.date && !checked && 'border-danger/50',
                          )}
                        >
                          <input type="radio" name="date" value={d.date} checked={checked} disabled={full} onChange={() => update('date', d.date)} className="sr-only" />
                          <span className="flex flex-col">
                            <span className="text-[14px] font-semibold text-ink">{formatDate(d.date, { day: '2-digit', month: '2-digit' })} – {formatDate(addDays(d.date, tour.days - 1))}</span>
                            <span className="text-[12px] text-body">Mùa {d.season.toLowerCase()} · {full ? 'Đã đủ khách' : `Còn ${d.seatsLeft} suất`}</span>
                          </span>
                          <span className="text-right">
                            <span className="block text-[15px] font-semibold text-ink">{money(d.price)}</span>
                            {checked && <Badge tone="brand" className="mt-1 h-6">Đang chọn</Badge>}
                          </span>
                        </label>
                      )
                    })}
                  </div>
                  {errors.date && <p id="err-date" role="alert" className="text-[13px] text-danger">{errors.date}</p>}
                </fieldset>

                <fieldset className="rounded-[var(--radius-md)] bg-surface px-5 py-2 shadow-card">
                  <legend className="sr-only">Số lượng khách</legend>
                  <div className="divide-y divide-line">
                    <Counter label="Người lớn" note="Từ 12 tuổi trở lên" value={form.adults} min={1} max={MAX_PARTY - form.children} onChange={(n) => update('adults', n)} />
                    <Counter label="Trẻ em" note="Từ 6 đến 11 tuổi, tính 75% giá người lớn" value={form.children} min={0} max={MAX_PARTY - form.adults} onChange={(n) => update('children', n)} />
                  </div>
                  {(errors.adults || errors.children) && <p role="alert" className="pb-3 text-[13px] text-danger">{errors.adults ?? errors.children}</p>}
                </fieldset>

                <fieldset className="flex flex-col gap-3">
                  <legend className="mb-3 font-sans text-[18px] font-semibold text-ink">Lều trại / phòng nghỉ</legend>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {ROOM_TYPES.map((r) => (
                      <label key={r.id} className={cx('flex min-h-16 cursor-pointer items-center gap-3 rounded-[var(--radius-sm)] border bg-surface px-4 py-3 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-brand', form.room === r.id ? 'border-brand' : 'border-line hover:border-ink/40')}>
                        <input type="radio" name="room" value={r.id} checked={form.room === r.id} onChange={() => update('room', r.id)} className="size-4 accent-[var(--color-brand)]" />
                        <span><span className="block text-[14px] font-semibold text-ink">{r.label}</span><span className="text-[12px] text-body">{r.note}</span></span>
                      </label>
                    ))}
                  </div>
                </fieldset>

                <fieldset className="flex flex-col gap-1">
                  <legend className="mb-3 font-sans text-[18px] font-semibold text-ink">Dịch vụ đi kèm</legend>
                  {ADD_ONS.map((a) => (
                    <Checkbox
                      key={a.id}
                      checked={form.addOns.includes(a.id)}
                      onChange={(e) => update('addOns', e.target.checked ? [...form.addOns, a.id] : form.addOns.filter((x) => x !== a.id))}
                      label={<>{a.label} <span className="text-body">· {money(a.price)} {a.id === 'guide' ? '/ ngày' : '/ khách'}</span></>}
                    />
                  ))}
                </fieldset>
              </>
            )}

            {step === 1 && (
              <div className="grid gap-5 rounded-[var(--radius-md)] bg-surface p-5 shadow-card sm:grid-cols-2 sm:p-7">
                <Field label="Họ tên người đại diện" error={errors.name} className="sm:col-span-2">
                  <Input autoComplete="name" placeholder="Ví dụ: Nguyễn Minh Quân" value={form.name} onChange={(e) => update('name', e.target.value)} />
                </Field>
                <Field label="Email nhận xác nhận" error={errors.email}>
                  <Input type="email" autoComplete="email" placeholder="ten@email.vn" value={form.email} onChange={(e) => update('email', e.target.value)} />
                </Field>
                <Field label="Số điện thoại / Zalo" hint="Ví dụ: 0909 123 456" error={errors.phone}>
                  <Input type="tel" autoComplete="tel" value={form.phone} onChange={(e) => update('phone', e.target.value)} />
                </Field>
                <Field label="Tỉnh / Thành phố đang sinh sống" error={errors.country} className="sm:col-span-2">
                  <Select value={form.country} onChange={(e) => update('country', e.target.value)}>
                    <option value="">Chọn tỉnh / thành phố</option>
                    {COUNTRIES.map((c) => <option key={c}>{c}</option>)}
                  </Select>
                </Field>
                <Field label="Ghi chú thể lực & ăn uống" optional hint="Ăn chay, dị ứng thực phẩm, tiền sử đau gối, size giày nếu cần mượn…" error={errors.notes} className="sm:col-span-2">
                  <Textarea value={form.notes} onChange={(e) => update('notes', e.target.value)} />
                </Field>
              </div>
            )}

            {step === 2 && (
              <div className="flex flex-col gap-6">
                <dl className="grid gap-4 rounded-[var(--radius-md)] bg-surface p-6 shadow-card sm:grid-cols-2">
                  {[
                    ['Đợt khởi hành', dep ? `${formatDate(form.date)} – ${formatDate(addDays(form.date, tour.days - 1))}` : form.date, 0],
                    ['Số khách', `${form.adults} người lớn${form.children ? `, ${form.children} trẻ em` : ''}`, 0],
                    ['Lưu trú', ROOM_TYPES.find((r) => r.id === form.room)?.label ?? '', 0],
                    ['Dịch vụ thêm', form.addOns.length ? ADD_ONS.filter((a) => form.addOns.includes(a.id)).map((a) => a.label).join(', ') : 'Không chọn', 0],
                    ['Người đại diện', `${form.name} · ${form.email}`, 1],
                    ['Liên hệ', `${form.phone} · ${form.country}`, 1],
                  ].map(([k, v, s]) => (
                    <div key={k as string} className="flex items-start justify-between gap-3 border-b border-line pb-3 last:border-0 sm:[&:nth-last-child(2)]:border-0">
                      <div><dt className="text-[12px] text-body">{k}</dt><dd className="text-[14px] font-medium text-ink">{v}</dd></div>
                      <button type="button" onClick={() => go(s as number)} className="min-h-10 shrink-0 text-[13px] font-medium text-brand underline-offset-2 hov:underline" aria-label={`Sửa ${(k as string).toLowerCase()}`}>Sửa</button>
                    </div>
                  ))}
                </dl>
                <Checkbox
                  checked={form.terms}
                  onChange={(e) => update('terms', e.target.checked)}
                  error={errors.terms}
                  label={<>Tôi đồng ý điều khoản giữ chỗ: cọc 20% khi điều hành viên xác nhận suất, được hoàn cọc hoặc dời lịch miễn phí nếu báo trước 15 ngày.</>}
                />
                {status === 'error' && serverError && <FormMessage tone="error">{serverError}</FormMessage>}
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line pt-6">
              {step > 0 ? (
                <Button variant="ghost" onClick={() => go(step - 1)} icon={<ArrowLeft className="size-4" aria-hidden />}>Quay lại</Button>
              ) : (
                <Link to={`/tours/${tour.slug}`} className="inline-flex min-h-10 items-center gap-2 text-[14px] font-medium text-ink hov:underline"><ArrowLeft className="size-4" aria-hidden />Chi tiết cung đường</Link>
              )}
              <Button type="submit" size="lg" loading={status === 'loading'} iconRight={step < 2 ? <ArrowRight className="size-4" aria-hidden /> : undefined}>
                {step < 2 ? `Tiếp tục: ${STEPS[step + 1]}` : 'Gửi yêu cầu giữ chỗ'}
              </Button>
            </div>
            <p className="text-[12px] text-body">Dữ liệu nhập dở được lưu tạm trên thiết bị của bạn. Website demo này không thu tiền thật.</p>
          </form>
        )}

        <aside aria-label="Tóm tắt chi phí" className="lg:sticky lg:top-6 lg:self-start">
          <div className="overflow-hidden rounded-[var(--radius-md)] bg-surface shadow-lift">
            <Photo name={tour.photo} alt="" className="aspect-[16/9] w-full object-cover" />
            <div className="flex flex-col gap-4 p-6">
              <div>
                <p className="text-[12px] tracking-wide text-body uppercase">{tour.days} ngày · {tour.route}</p>
                <h2 className="mt-1 font-sans text-[18px] leading-snug font-semibold">{tour.title}</h2>
              </div>
              {q && dep ? (
                <dl className="flex flex-col gap-2 border-t border-line pt-4 text-[14px]">
                  <div className="flex justify-between gap-2"><dt className="text-body">{form.adults} × người lớn ({money(dep.price)})</dt><dd className="shrink-0 text-ink">{money(dep.price * form.adults)}</dd></div>
                  {form.children > 0 && <div className="flex justify-between gap-2"><dt className="text-body">{form.children} × trẻ em ({money(q.childPrice)})</dt><dd className="shrink-0 text-ink">{money(q.childPrice * form.children)}</dd></div>}
                  {q.supplement > 0 && <div className="flex justify-between gap-2"><dt className="text-body">Phụ thu lều / phòng đơn</dt><dd className="shrink-0 text-ink">{money(q.supplement)}</dd></div>}
                  {q.extras.map((x) => <div key={x.id} className="flex justify-between gap-3"><dt className="text-body">{x.label}</dt><dd className="shrink-0 text-ink">{money(x.total)}</dd></div>)}
                  <div className="mt-2 flex items-baseline justify-between gap-2 border-t border-line pt-3"><dt className="font-semibold text-ink">Tổng cộng</dt><dd className="display text-[1.6rem] text-ink" aria-live="polite">{money(q.total)}</dd></div>
                  <div className="flex justify-between gap-2 text-[13px]"><dt className="text-body">Tiền cọc giữ chỗ (20%)</dt><dd className="font-medium text-ink">{money(q.deposit)}</dd></div>
                </dl>
              ) : (
                <p className="border-t border-line pt-4 text-[14px] text-body">Chọn một đợt khởi hành để xem bảng tính chi phí chi tiết.</p>
              )}
              <p className="flex items-start gap-2 rounded-[var(--radius-sm)] bg-paper p-3 text-[12px] text-body"><ShieldCheck className="mt-0.5 size-4 shrink-0 text-success" aria-hidden />Cần hỏi thêm? Gọi {BRAND.phone} ({BRAND.hours}).</p>
            </div>
          </div>
        </aside>
      </div>
    </>
  )
}

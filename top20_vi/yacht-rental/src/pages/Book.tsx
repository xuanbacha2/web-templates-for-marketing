import { ArrowLeft, CircleCheck } from 'lucide-react'
import { useCallback, useEffect, useMemo, useRef, useState, type FormEvent } from 'react'
import { Link, useParams, useSearchParams } from 'react-router'

import { Alert } from '../components/Alert'
import { Button, ButtonLink } from '../components/Button'
import { Calendar } from '../components/Calendar'
import { Container } from '../components/Container'
import { Counter } from '../components/Counter'
import { Checkbox, SelectField, TextArea, TextField } from '../components/Field'
import { Frame } from '../components/Frame'
import { Nav } from '../components/Nav'
import { OptionCard } from '../components/OptionCard'
import { Photo } from '../components/Photo'
import { PriceSummary } from '../components/PriceSummary'
import { Stepper } from '../components/Stepper'
import { booking, bookedNights, countries, extras, findDestination, findYacht, occasions, type Yacht } from '../content'
import { postJson } from '../lib/api'
import { longDate, money, plural } from '../lib/format'
import { now, update, useStore, type Draft } from '../lib/store'
import { useTitle } from '../lib/useTitle'
import { isIso, nightsBetween } from '../shared/dates'
import { quote, type Quote } from '../shared/pricing'
import { detailFields, extrasFields, tripFields, validateBooking, type FieldErrors } from '../shared/validation'
import { NotFound } from './NotFound'

export function Book() {
  const { slug } = useParams()
  const y = findYacht(slug)
  return y ? <Booking key={y.slug} y={y} /> : <NotFound />
}

function fresh(y: Yacht, params: URLSearchParams): Draft {
  const from = params.get('from') ?? ''
  const to = params.get('to') ?? ''
  const g = Number(params.get('guests'))
  return {
    yacht: y.slug,
    from: isIso(from) ? from : '',
    to: isIso(to) ? to : '',
    guests: Number.isInteger(g) && g >= 1 && g <= y.guests ? g : Math.min(2, y.guests),
    port: findDestination(y.destination)!.ports[0],
    catering: 'chef',
    crew: [],
    toys: [],
    services: [],
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    country: '',
    occasion: '',
    notes: '',
    agree: false,
    step: 0,
  }
}

const stepOf = (key: string) => (tripFields.includes(key) ? 0 : extrasFields.includes(key) ? 1 : detailFields.includes(key) ? 2 : 3)

function Booking({ y }: { y: Yacht }) {
  useTitle(`Đặt ${y.name}`)
  const [params] = useSearchParams()
  const saved = useStore((s) => s.draft)
  const [d, setD] = useState<Draft>(() => {
    const f = fresh(y, params)
    if (saved && saved.yacht === y.slug && (!params.get('from') || (saved.from === f.from && saved.to === f.to))) return saved
    return f
  })
  const [errors, setErrors] = useState<FieldErrors>({})
  const [busy, setBusy] = useState(false)
  const [formError, setFormError] = useState('')
  const [done, setDone] = useState<{ reference: string; quote: Quote } | null>(null)
  const top = useRef<HTMLDivElement>(null)
  const dest = findDestination(y.destination)!
  const booked = useMemo(() => bookedNights(y), [y])
  const isBooked = useCallback((x: string) => booked.has(x), [booked])

  const latest = useRef(d)
  useEffect(() => {
    if (done) window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
  }, [done])
  function patch(p: Partial<Draft>) {
    const next = { ...latest.current, ...p }
    latest.current = next
    setD(next)
    update((s) => ({ ...s, draft: next }))
    setErrors((e) => {
      const keys = Object.keys(p)
      if (p.from !== undefined || p.to !== undefined) keys.push('from', 'to')
      return Object.fromEntries(Object.entries(e).filter(([k]) => !keys.includes(k)))
    })
  }
  const text = (key: 'firstName' | 'lastName' | 'email' | 'phone' | 'country' | 'occasion' | 'notes') => ({
    name: key,
    value: d[key],
    error: errors[key],
    onChange: (e: { target: { value: string } }) => patch({ [key]: e.target.value }),
  })

  const n = d.from && d.to && d.to > d.from ? nightsBetween(d.from, d.to) : 0
  const q = quote(y, { nights: n || y.minNights, guests: d.guests, crew: d.crew, toys: d.toys, services: d.services, catering: d.catering })

  function focusError() {
    requestAnimationFrame(() => document.querySelector<HTMLElement>('[aria-invalid="true"], [data-error-anchor]')?.focus())
  }
  function goto(step: number) {
    patch({ step })
    top.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
  function check(step: number) {
    const r = validateBooking({ ...d, agree: step === 3 ? d.agree : true })
    if (r.ok) return true
    const relevant = Object.fromEntries(Object.entries(r.fields).filter(([k]) => stepOf(k) <= step))
    if (!Object.keys(relevant).length) return true
    setErrors(relevant)
    const first = Math.min(...Object.keys(relevant).map(stepOf))
    if (first !== d.step) patch({ step: first })
    focusError()
    return false
  }
  function next(e: FormEvent) {
    e.preventDefault()
    if (d.step < 3) {
      if (check(d.step)) goto(d.step + 1)
      return
    }
    void submit()
  }
  async function submit() {
    setFormError('')
    if (!check(3)) return
    setBusy(true)
    const res = await postJson<{ reference: string; quote: Quote }>('/api/bookings', d)
    setBusy(false)
    if (!res.ok) {
      setErrors(res.fields)
      setFormError(res.error)
      const keys = Object.keys(res.fields)
      if (keys.length) patch({ step: Math.min(...keys.map(stepOf)) })
      focusError()
      return
    }
    const { reference, quote: total } = res.data
    update((s) => ({
      ...s,
      draft: null,
      bookings: [{ reference, yacht: y.slug, from: d.from, to: d.to, guests: d.guests, port: d.port, total: total.total, deposit: total.deposit, status: 'requested', createdAt: now() }, ...s.bookings],
    }))
    setDone(res.data)
  }

  const header = (
    <Frame>
      <Nav />
      <div className="px-4 pt-8 pb-10 sm:px-[22px]">
        <Link to={`/collection/${y.slug}`} className="inline-flex min-h-10 items-center gap-2 text-[14px] text-muted hover:text-ink">
          <ArrowLeft aria-hidden className="size-4" /> Quay lại {y.name}
        </Link>
        <h1 className="mt-3 font-serif text-display text-ink">{done ? booking.sent : `Thuê tàu ${y.name}`}</h1>
      </div>
    </Frame>
  )

  if (done)
    return (
      <>
        {header}
        <Container className="py-16 lg:py-20">
          <div className="max-w-[720px]">
            <Alert tone="success" title={`Mã yêu cầu ${done.reference}`}>
              {y.name}, {longDate(d.from)} – {longDate(d.to)}, {plural(d.guests, 'khách')}. Tổng ước tính {money(done.quote.total)}.
            </Alert>
            <ol className="mt-10 border-t border-line">
              {[
                ['Trong vòng 24 giờ', 'Điều phối viên kiểm tra lịch bến, giữ tàu tạm thời và gửi hợp đồng thuê chi tiết.'],
                ['Đặt cọc giữ lịch', `Thanh toán cọc ${money(done.quote.deposit)} để khóa lịch. Phần còn lại và quỹ APA 20% thanh toán trước ngày xuất bến 7 ngày.`],
                ['Trước khi rời bến', `Thuyền trưởng gọi trao đổi lộ trình theo con nước và chốt thực đơn BBQ. Điểm đón tại ${d.port}.`],
              ].map(([t, x], i) => (
                <li key={t} className="flex gap-6 border-b border-line py-6">
                  <span className="font-serif text-[22px] text-muted">0{i + 1}</span>
                  <span>
                    <span className="block text-[17px] font-medium text-ink">{t}</span>
                    <span className="mt-1 block text-[15px] leading-relaxed text-muted">{x}</span>
                  </span>
                </li>
              ))}
            </ol>
            <div className="mt-10 flex flex-wrap gap-4">
              <ButtonLink to="/trips">Xem chuyến đi của tôi</ButtonLink>
              <ButtonLink to="/collection" variant="outline">
                Xem thêm đội tàu
              </ButtonLink>
            </div>
          </div>
        </Container>
      </>
    )

  return (
    <>
      {header}
      <div ref={top} className="scroll-mt-4" />
      <Container className="grid gap-12 py-12 lg:grid-cols-[1fr_380px] lg:gap-16 lg:py-16">
        <form onSubmit={next} noValidate className="min-w-0">
          <Stepper steps={booking.steps} current={d.step} onStep={goto} />
          {formError && <Alert tone="error" title={formError} className="mt-8" />}

          {d.step === 0 && (
            <fieldset className="mt-10">
              <legend className="font-serif text-[34px] text-ink">Thời gian & bến xuất phát</legend>
              <div className="mt-6 border border-line bg-shell p-5 sm:p-6" data-error-anchor={errors.from || errors.to ? true : undefined} tabIndex={errors.from || errors.to ? -1 : undefined}>
                <Calendar value={{ from: d.from, to: d.to }} onChange={(r) => patch({ from: r.from, to: r.to })} isBooked={isBooked} label={`Lịch trống ${y.name}`} />
                <p className="mt-5 text-[15px] text-ink-2" aria-live="polite">
                  {d.from && d.to ? `${longDate(d.from)} – ${longDate(d.to)}, ${plural(n, 'đêm')}` : d.from ? `Từ ${longDate(d.from)}. Chọn tiếp ngày cập bến.` : `Chọn ngày lên tàu. Hải trình tối thiểu ${plural(y.minNights, 'đêm')}.`}
                </p>
                {(errors.from || errors.to) && <p className="mt-2 text-[14px] text-danger">{errors.from ?? errors.to}</p>}
              </div>
              <div className="mt-8 border-y border-line py-6">
                <Counter label="Số khách" value={d.guests} max={y.guests} onChange={(g) => patch({ guests: g })} hint={`${y.name} phục vụ tối đa ${y.guests} khách ngủ đêm`} error={errors.guests} />
              </div>
              <fieldset className="mt-8">
                <legend className="text-[15px] font-medium text-ink">Bến xuất phát</legend>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  {dest.ports.map((p) => (
                    <OptionCard key={p} type="radio" name="port" checked={d.port === p} onChange={() => patch({ port: p })} title={p} text={dest.label} />
                  ))}
                </div>
                {errors.port && <p className="mt-2 text-[14px] text-danger">{errors.port}</p>}
              </fieldset>
            </fieldset>
          )}

          {d.step === 1 && (
            <div className="mt-10 flex flex-col gap-12">
              <fieldset>
                <legend className="font-serif text-[34px] text-ink">Ẩm thực trên boong</legend>
                <div className="mt-6 grid gap-3">
                  {extras.catering.map((c) => (
                    <OptionCard key={c.id} type="radio" name="catering" checked={d.catering === c.id} onChange={() => patch({ catering: c.id })} title={c.label} text={c.text} price={c.perGuestDay === 0 ? 'Đã gồm' : `${c.perGuestDay > 0 ? '+' : '−'}${money(Math.abs(c.perGuestDay))} / khách / ngày`} />
                  ))}
                </div>
              </fieldset>
              {(
                [
                  ['crew', 'Nhân sự bổ sung', extras.crew],
                  ['toys', 'Đồ chơi biển & câu mực đêm', extras.toys],
                  ['services', 'Đưa đón, sự kiện & flycam', extras.services],
                ] as const
              ).map(([key, title, list]) => (
                <fieldset key={key}>
                  <legend className="font-serif text-[34px] text-ink">{title}</legend>
                  <div className="mt-6 grid gap-3 sm:grid-cols-2">
                    {list.map((x) => (
                      <OptionCard
                        key={x.id}
                        name={key}
                        checked={d[key].includes(x.id)}
                        onChange={(on) => patch({ [key]: on ? [...d[key], x.id] : d[key].filter((v) => v !== x.id) })}
                        title={x.label}
                        text={x.text}
                        price={`${money(x.price)}${x.unit === 'day' ? ' / ngày' : ' / chuyến'}`}
                      />
                    ))}
                  </div>
                  {errors[key] && <p className="mt-2 text-[14px] text-danger">{errors[key]}</p>}
                </fieldset>
              ))}
            </div>
          )}

          {d.step === 2 && (
            <fieldset className="mt-10">
              <legend className="font-serif text-[34px] text-ink">Thông tin trưởng đoàn</legend>
              <div className="mt-6 grid gap-6 sm:grid-cols-2">
                <TextField label="Tên" autoComplete="given-name" {...text('firstName')} />
                <TextField label="Họ và tên đệm" autoComplete="family-name" {...text('lastName')} />
                <TextField label="Email" type="email" autoComplete="email" {...text('email')} />
                <TextField label="Số điện thoại" type="tel" autoComplete="tel" placeholder="0938 660 888" {...text('phone')} />
                <SelectField label="Khu vực sinh sống" placeholder="Chọn khu vực" options={countries} {...text('country')} />
                <SelectField label="Dịp tổ chức" placeholder="Chọn dịp" options={occasions} {...text('occasion')} />
                <TextArea label="Ghi chú thêm cho thuyền trưởng & bếp tàu" optional className="sm:col-span-2" hint="Dị ứng hải sản, có trẻ nhỏ/người lớn tuổi, yêu cầu trang trí cầu hôn hoặc rượu vang riêng." {...text('notes')} />
              </div>
            </fieldset>
          )}

          {d.step === 3 && (
            <div className="mt-10">
              <h2 className="font-serif text-[34px] text-ink">Kiểm tra lại yêu cầu</h2>
              <dl className="mt-6 border-t border-line">
                {[
                  ['Lịch trình', d.from && d.to ? `${longDate(d.from)} – ${longDate(d.to)}, ${plural(n, 'đêm')}` : 'Chưa chọn', 0],
                  ['Số khách', plural(d.guests, 'khách'), 0],
                  ['Bến xuất phát', d.port, 0],
                  ['Ẩm thực', extras.catering.find((c) => c.id === d.catering)?.label ?? '', 1],
                  ['Dịch vụ thêm', [...extras.crew, ...extras.toys, ...extras.services].filter((x) => [...d.crew, ...d.toys, ...d.services].includes(x.id)).map((x) => x.label).join(', ') || 'Không có', 1],
                  ['Trưởng đoàn', `${d.lastName} ${d.firstName}, ${d.email}, ${d.phone}`, 2],
                  ['Dịp tổ chức', d.occasion, 2],
                ].map(([k, v, step]) => (
                  <div key={k as string} className="grid grid-cols-[120px_1fr_auto] items-baseline gap-4 border-b border-line py-4 sm:grid-cols-[160px_1fr_auto]">
                    <dt className="text-[15px] text-muted">{k}</dt>
                    <dd className="text-[16px] text-ink">{v}</dd>
                    <dd>
                      <button type="button" onClick={() => goto(step as number)} className="inline-flex min-h-10 items-center text-[14px] text-ink underline underline-offset-4" aria-label={`Đổi ${String(k).toLowerCase()}`}>
                        Sửa
                      </button>
                    </dd>
                  </div>
                ))}
              </dl>
              <p className="mt-6 text-[14px] leading-relaxed text-muted">{booking.apaNote}</p>
              <Checkbox
                className="mt-6"
                label="Tôi đồng ý với điều khoản thuê tàu và hiểu đây là yêu cầu kiểm tra lịch, chưa thu phí ngay."
                checked={d.agree}
                error={errors.agree}
                onChange={(e) => patch({ agree: e.target.checked })}
              />
            </div>
          )}

          <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6">
            {d.step > 0 ? (
              <Button type="button" variant="outline" onClick={() => goto(d.step - 1)}>
                Quay lại
              </Button>
            ) : (
              <span />
            )}
            <Button type="submit" loading={busy}>
              {d.step < 3 ? `Tiếp tục: ${booking.steps[d.step + 1]}` : 'Gửi yêu cầu thuê tàu'}
            </Button>
          </div>
        </form>

        <aside aria-label="Tóm tắt hải trình" className="lg:pt-0">
          <div className="sticky top-6 border border-line bg-shell">
            <div className="aspect-[16/9] overflow-hidden">
              <Photo name={y.image} alt="" />
            </div>
            <div className="p-6">
              <p className="text-[14px] text-muted">
                {y.type} · {dest.label}
              </p>
              <p className="mt-1 font-serif text-[30px] leading-none text-ink">{y.name}</p>
              <p className="mt-4 text-[15px] text-ink-2">
                {d.from && d.to ? `${longDate(d.from)} – ${longDate(d.to)}` : 'Chưa chọn ngày'}
                <br />
                {plural(d.guests, 'khách')} · Từ {d.port}
              </p>
              <PriceSummary className="mt-5 border-t border-line pt-4" quote={q} nightsLabel={n ? plural(n, 'đêm') : `${plural(y.minNights, 'đêm')} (tối thiểu)`} />
              <p className="mt-5 flex gap-2 text-[13px] leading-snug text-muted">
                <CircleCheck aria-hidden className="mt-px size-4 shrink-0" />
                {booking.depositNote}
              </p>
            </div>
          </div>
        </aside>
      </Container>
    </>
  )
}

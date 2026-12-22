import { useState, type FormEvent } from 'react'
import { useSearchParams } from 'react-router'

import { BikeImage } from '../components/art/Media'
import { BookingDone, DateTimeFields } from '../components/BookingBits'
import { Button, ButtonLink } from '../components/Button'
import { Check, Field, FormMessage, Input, Select } from '../components/Field'
import { Card, PageHeader } from '../components/Primitives'
import { BIKES, DEALERS, findBike } from '../data'
import { postJson } from '../lib/api'
import { longDate } from '../lib/format'
import { useStore } from '../lib/store'
import { useDocumentTitle } from '../lib/useDocumentTitle'
import { LICENCES, validateTestRide, type FieldErrors } from '../shared/validation'

export function TestRide() {
  useDocumentTitle('Đăng ký lái thử')
  const [params] = useSearchParams()
  const { addBooking } = useStore()
  const [form, setForm] = useState({
    bike: findBike(params.get('bike') ?? '')?.slug ?? '',
    dealer: '',
    date: '',
    time: '',
    licence: '',
    name: '',
    email: '',
    phone: '',
    consent: false,
  })
  const [errors, setErrors] = useState<FieldErrors>({})
  const [formError, setFormError] = useState<string>()
  const [busy, setBusy] = useState(false)
  const [done, setDone] = useState<string>()
  const bike = findBike(form.bike)
  const set = <K extends keyof typeof form>(k: K, v: (typeof form)[K]) => setForm((f) => ({ ...f, [k]: v }))

  async function submit(e: FormEvent) {
    e.preventDefault()
    setFormError(undefined)
    const errs = validateTestRide(form)
    setErrors(errs)
    if (Object.keys(errs).length) {
      const first = Object.keys(errs)[0]
      document.querySelector<HTMLElement>(`[name="${first}"], [data-field="${first}"] input`)?.focus()
      return
    }
    setBusy(true)
    const res = await postJson<{ reference: string }>('/api/test-rides', form)
    setBusy(false)
    if (!res.ok) {
      setFormError(res.error)
      if (res.fieldErrors) setErrors(res.fieldErrors)
      return
    }
    const dealer = DEALERS.find((d) => d.id === form.dealer)!
    addBooking({ id: res.data.reference, kind: 'Lái thử', title: `Lái thử ${bike!.name}`, date: form.date, time: form.time, place: dealer.name, createdAt: new Date().toISOString() })
    setDone(res.data.reference)
  }

  return (
    <>
      <PageHeader eyebrow="45 phút miễn phí · đủ 8 mẫu Honda BigBike" title="Đăng ký" accent="lái thử" body="Trải nghiệm thực tế cùng kỹ thuật viên dẫn đường tại Honda DreamWing TP.HCM, Hà Nội và Đà Nẵng. Vui lòng mang bằng lái A/A2 bản gốc và giày kín mũi; mũ fullface và găng tay có sẵn." />
      <div className="container-page grid grid-cols-[minmax(0,1fr)] items-start gap-[6px] lg:grid-cols-[1fr_1.4fr]">
        <Card className="flex flex-col gap-4 p-6 md:p-8 lg:sticky lg:top-6">
          <div className="flex aspect-[10/6] items-center justify-center rounded-[var(--radius-sm)] bg-canvas">
            {bike ? <BikeImage bike={bike} paint={bike.defaultPaint} className="w-[92%]" /> : <p className="px-6 text-center text-muted">Chọn một mẫu xe để xem trước tại đây.</p>}
          </div>
          {bike && (
            <div>
              <p className="text-xl font-semibold tracking-tight">{bike.name}</p>
              <p className="text-muted">
                {bike.category} · {bike.a2 ? 'Phù hợp người mới có bằng A/A2.' : 'Khuyến nghị có kinh nghiệm chạy xe PKL từ 1 năm.'}
              </p>
            </div>
          )}
        </Card>
        {done ? (
          <BookingDone
            title="Đã đặt lịch lái thử."
            reference={done}
            actions={
              <>
                <ButtonLink to="/account?tab=bookings">Xem lịch đã đặt</ButtonLink>
                <ButtonLink to={`/models/${form.bike}`} variant="outline">
                  Quay lại {bike?.name}
                </ButtonLink>
              </>
            }
          >
            Hẹn bạn vào {longDate(form.date)} lúc {form.time} tại {DEALERS.find((d) => d.id === form.dealer)?.name}. Tư vấn viên sẽ gọi số {form.phone} xác nhận trước một ngày.
          </BookingDone>
        ) : (
          <Card className="p-6 md:p-8">
            <form onSubmit={submit} noValidate className="grid gap-5 md:grid-cols-2">
              <Field label="Dòng xe muốn lái thử" error={errors.bike}>
                {(p) => (
                  <Select {...p} name="bike" value={form.bike} onChange={(e) => set('bike', e.target.value)}>
                    <option value="">Chọn dòng xe</option>
                    {BIKES.map((b) => (
                      <option key={b.slug} value={b.slug}>
                        {b.name}
                      </option>
                    ))}
                  </Select>
                )}
              </Field>
              <Field label="Showroom Honda DreamWing" error={errors.dealer}>
                {(p) => (
                  <Select {...p} name="dealer" value={form.dealer} onChange={(e) => set('dealer', e.target.value)}>
                    <option value="">Chọn showroom</option>
                    {DEALERS.map((d) => (
                      <option key={d.id} value={d.id}>
                        {d.name}
                      </option>
                    ))}
                  </Select>
                )}
              </Field>
              <DateTimeFields date={form.date} time={form.time} onDate={(v) => set('date', v)} onTime={(v) => set('time', v)} errors={errors} />
              <Field label="Bằng lái mô tô" error={errors.licence} className="md:col-span-2">
                {(p) => (
                  <Select {...p} name="licence" value={form.licence} onChange={(e) => set('licence', e.target.value)}>
                    <option value="">Chọn tình trạng bằng lái</option>
                    {LICENCES.map((l) => (
                      <option key={l.value} value={l.value}>
                        {l.label}
                      </option>
                    ))}
                  </Select>
                )}
              </Field>
              <Field label="Họ và tên" error={errors.name}>
                {(p) => <Input {...p} name="name" autoComplete="name" placeholder="Nguyễn Quốc Huy" value={form.name} onChange={(e) => set('name', e.target.value)} />}
              </Field>
              <Field label="Số điện thoại" error={errors.phone}>
                {(p) => <Input {...p} name="phone" type="tel" autoComplete="tel" placeholder="0909 123 456" value={form.phone} onChange={(e) => set('phone', e.target.value)} />}
              </Field>
              <Field label="Email" error={errors.email} className="md:col-span-2">
                {(p) => <Input {...p} name="email" type="email" autoComplete="email" placeholder="ban@email.vn" value={form.email} onChange={(e) => set('email', e.target.value)} />}
              </Field>
              <div className="md:col-span-2">
                <Check name="consent" checked={form.consent} onChange={(e) => set('consent', e.target.checked)} label="Tôi xác nhận mang theo bằng lái Hạng A/A2 bản gốc và giày kín mũi khi đến lái thử." aria-invalid={errors.consent ? true : undefined} aria-describedby={errors.consent ? 'consent-error' : undefined} />
                {errors.consent && (
                  <p id="consent-error" role="alert" className="text-sm text-red-ink">
                    {errors.consent}
                  </p>
                )}
              </div>
              {formError && (
                <div className="md:col-span-2">
                  <FormMessage tone="error">{formError}</FormMessage>
                </div>
              )}
              <div className="md:col-span-2">
                <Button type="submit" size="lg" loading={busy} className="w-full sm:w-auto">
                  Xác nhận lịch lái thử
                </Button>
              </div>
            </form>
          </Card>
        )}
      </div>
    </>
  )
}

import { Clock, MapPin, Phone } from 'lucide-react'
import { useState, type FormEvent } from 'react'

import { BookingDone, DateTimeFields } from '../components/BookingBits'
import { Button, ButtonLink } from '../components/Button'
import { Check, Field, FormMessage, Input, Select, Textarea } from '../components/Field'
import { Accordion, Card, PageHeader } from '../components/Primitives'
import { BIKES, DEALERS, FAQS, SERVICE_TYPES } from '../data'
import { postJson } from '../lib/api'
import { longDate, money } from '../lib/format'
import { useStore } from '../lib/store'
import { useDocumentTitle } from '../lib/useDocumentTitle'
import { validateService, type FieldErrors } from '../shared/validation'

export function Services() {
  useDocumentTitle('Bảo dưỡng & Xưởng DreamWing')
  const { addBooking } = useStore()
  const [form, setForm] = useState({ model: '', plate: '', mileage: '', services: [] as string[], dealer: '', date: '', time: '', name: '', email: '', phone: '', notes: '' })
  const [errors, setErrors] = useState<FieldErrors>({})
  const [formError, setFormError] = useState<string>()
  const [busy, setBusy] = useState(false)
  const [done, setDone] = useState<string>()
  const set = <K extends keyof typeof form>(k: K, v: (typeof form)[K]) => setForm((f) => ({ ...f, [k]: v }))
  const estimate = form.services.reduce((s, id) => s + (SERVICE_TYPES.find((t) => t.id === id)?.price ?? 0), 0)

  async function submit(e: FormEvent) {
    e.preventDefault()
    setFormError(undefined)
    const errs = validateService(form)
    setErrors(errs)
    if (Object.keys(errs).length) {
      const first = Object.keys(errs)[0]
      document.querySelector<HTMLElement>(`[name="${first}"], [data-field="${first}"] input`)?.focus()
      return
    }
    setBusy(true)
    const res = await postJson<{ reference: string }>('/api/service-bookings', { ...form, mileage: Number(form.mileage) })
    setBusy(false)
    if (!res.ok) {
      setFormError(res.error)
      if (res.fieldErrors) setErrors(res.fieldErrors)
      return
    }
    const dealer = DEALERS.find((d) => d.id === form.dealer)!
    const label = BIKES.find((b) => b.slug === form.model)?.name ?? 'Xe Honda BigBike khác'
    addBooking({ id: res.data.reference, kind: 'Bảo dưỡng', title: `Bảo dưỡng ${label} (${form.plate.toUpperCase()})`, date: form.date, time: form.time, place: dealer.name, createdAt: new Date().toISOString() })
    setDone(res.data.reference)
  }

  return (
    <>
      <PageHeader eyebrow="Kỹ thuật viên đào tạo bởi Honda Việt Nam tại mọi xưởng DreamWing" title="Bảo dưỡng &" accent="chăm sóc xe" body="Đặt lịch trực tuyến trong 2 phút để không phải chờ đợi. Cố vấn kỹ thuật gửi báo giá rõ từng hạng mục và chỉ thay thế phụ tùng khi bạn đồng ý." />
      <section className="container-page" aria-label="Bảng gói bảo dưỡng">
        <ul className="grid gap-[6px] sm:grid-cols-2 lg:grid-cols-5">
          {SERVICE_TYPES.map((t) => (
            <li key={t.id}>
              <Card className="flex h-full flex-col gap-2 p-6">
                <p className="text-[16px] font-medium">{t.name}</p>
                <p className="text-[14px] text-muted">{t.detail}</p>
                <div className="mt-auto flex items-end justify-between pt-4">
                  <p className="text-xl font-semibold tabular">{t.price ? money(t.price) : 'Miễn phí'}</p>
                  <p className="flex items-center gap-1 text-sm text-muted">
                    <Clock className="size-3.5" aria-hidden /> {t.duration}
                  </p>
                </div>
              </Card>
            </li>
          ))}
        </ul>
      </section>

      <section className="container-page mt-[6px] grid grid-cols-[minmax(0,1fr)] items-start gap-[6px] lg:grid-cols-[1.5fr_1fr]" aria-labelledby="book-title">
        {done ? (
          <BookingDone
            title="Đã tiếp nhận lịch bảo dưỡng."
            reference={done}
            actions={
              <>
                <ButtonLink to="/account?tab=bookings">Xem lịch đã đặt</ButtonLink>
                <Button variant="outline" onClick={() => { setDone(undefined); setForm((f) => ({ ...f, services: [], date: '', time: '', notes: '' })) }}>
                  Đặt thêm lịch khác
                </Button>
              </>
            }
          >
            Mang xe đến vào {longDate(form.date)} lúc {form.time}. Xưởng sẽ gọi hoặc nhắn tin tới số {form.phone} khi xe hoàn tất.
          </BookingDone>
        ) : (
          <Card className="p-6 md:p-8">
            <h2 id="book-title" className="mb-6 text-2xl font-semibold tracking-tight">
              Đặt lịch bảo dưỡng DreamWing
            </h2>
            <form onSubmit={submit} noValidate className="grid gap-5 md:grid-cols-2">
              <Field label="Dòng xe của bạn" error={errors.model}>
                {(p) => (
                  <Select {...p} name="model" value={form.model} onChange={(e) => set('model', e.target.value)}>
                    <option value="">Chọn dòng xe</option>
                    {BIKES.map((b) => (
                      <option key={b.slug} value={b.slug}>
                        {b.name}
                      </option>
                    ))}
                    <option value="other">Dòng mô tô Honda khác</option>
                  </Select>
                )}
              </Field>
              <Field label="Biển số xe" error={errors.plate}>
                {(p) => <Input {...p} name="plate" autoCapitalize="characters" placeholder="59A3-123.45" value={form.plate} onChange={(e) => set('plate', e.target.value)} />}
              </Field>
              <Field label="Số km đã đi (ODO)" error={errors.mileage} hint="Nhập số km hiện tại trên đồng hồ xe.">
                {(p) => <Input {...p} name="mileage" inputMode="numeric" placeholder="6000" value={form.mileage} onChange={(e) => set('mileage', e.target.value.replace(/[^\d]/g, ''))} />}
              </Field>
              <Field label="Xưởng Honda DreamWing" error={errors.dealer}>
                {(p) => (
                  <Select {...p} name="dealer" value={form.dealer} onChange={(e) => set('dealer', e.target.value)}>
                    <option value="">Chọn xưởng gần bạn</option>
                    {DEALERS.map((d) => (
                      <option key={d.id} value={d.id}>
                        {d.name}
                      </option>
                    ))}
                  </Select>
                )}
              </Field>
              <fieldset className="md:col-span-2" data-field="services" aria-describedby={errors.services ? 'services-error' : undefined}>
                <legend className="mb-1 text-sm font-medium">Chọn hạng mục bảo dưỡng</legend>
                <div className="grid sm:grid-cols-2">
                  {SERVICE_TYPES.map((t) => (
                    <Check
                      key={t.id}
                      checked={form.services.includes(t.id)}
                      onChange={(e) => set('services', e.target.checked ? [...form.services, t.id] : form.services.filter((s) => s !== t.id))}
                      label={`${t.name} · ${t.price ? money(t.price) : 'Miễn phí'}`}
                    />
                  ))}
                </div>
                {errors.services && (
                  <p id="services-error" role="alert" className="text-sm text-red-ink">
                    {errors.services}
                  </p>
                )}
              </fieldset>
              <DateTimeFields date={form.date} time={form.time} onDate={(v) => set('date', v)} onTime={(v) => set('time', v)} errors={errors} timeLabel="Giờ mang xe đến xưởng" />
              <Field label="Họ và tên" error={errors.name}>
                {(p) => <Input {...p} name="name" autoComplete="name" placeholder="Trần Hoàng Nam" value={form.name} onChange={(e) => set('name', e.target.value)} />}
              </Field>
              <Field label="Số điện thoại" error={errors.phone}>
                {(p) => <Input {...p} name="phone" type="tel" autoComplete="tel" placeholder="0903 123 456" value={form.phone} onChange={(e) => set('phone', e.target.value)} />}
              </Field>
              <Field label="Email" error={errors.email} className="md:col-span-2">
                {(p) => <Input {...p} name="email" type="email" autoComplete="email" placeholder="ban@email.vn" value={form.email} onChange={(e) => set('email', e.target.value)} />}
              </Field>
              <Field label="Tình trạng xe hoặc yêu cầu thêm" optional error={errors.notes} className="md:col-span-2">
                {(p) => <Textarea {...p} name="notes" placeholder="Ví dụ: kiểm tra bố thắng trước, căng lại sên..." value={form.notes} onChange={(e) => set('notes', e.target.value)} />}
              </Field>
              {formError && (
                <div className="md:col-span-2">
                  <FormMessage tone="error">{formError}</FormMessage>
                </div>
              )}
              <div className="flex flex-wrap items-center justify-between gap-4 md:col-span-2">
                <p className="text-[16px]">
                  Dự tính công &amp; gói <span className="font-semibold tabular">{money(estimate)}</span> <span className="text-sm text-muted">(chưa gồm phụ tùng phát sinh nếu có)</span>
                </p>
                <Button type="submit" size="lg" loading={busy}>
                  Xác nhận đặt lịch
                </Button>
              </div>
            </form>
          </Card>
        )}
        <div className="flex flex-col gap-[6px]">
          {DEALERS.map((d) => (
            <Card key={d.id} className="p-6">
              <p className="text-lg font-semibold tracking-tight">{d.name}</p>
              <p className="mt-2 flex items-center gap-2 text-muted">
                <MapPin className="size-4 shrink-0" aria-hidden /> {d.address}
              </p>
              <p className="flex items-center gap-2 text-muted">
                <Clock className="size-4 shrink-0" aria-hidden /> {d.hours}
              </p>
              <a href={`tel:${d.phone.replace(/[^\d+]/g, '')}`} className="mt-1 inline-flex min-h-10 items-center gap-2 font-medium text-red-ink hover:underline">
                <Phone className="size-4 shrink-0" aria-hidden /> {d.phone}
              </a>
            </Card>
          ))}
        </div>
      </section>

      <section className="container-page mt-16 grid gap-8 lg:grid-cols-[1fr_1.6fr]" aria-labelledby="faq-title">
        <h2 id="faq-title" className="font-display text-[clamp(2rem,1.4rem+1.8vw,3rem)]">
          Câu hỏi thường gặp
        </h2>
        <Accordion items={FAQS} />
      </section>
    </>
  )
}

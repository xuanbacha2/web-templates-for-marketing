import { Clock, Flame, HeartHandshake, Leaf, Mail, MapPin, Phone } from 'lucide-react'
import { useState, type FormEvent } from 'react'

import { Button } from '../components/Button'
import { StatTile } from '../components/Cards'
import { Photo, Reveal, SectionHeading } from '../components/Display'
import { Field, FormMessage, Input, Select, Textarea } from '../components/Form'
import { PageHeader } from '../components/Layout'
import { ABOUT, BRANCHES, SITE, STATS } from '../data'
import { postJson, useDocumentTitle } from '../lib/hooks'
import { validateContact, type FieldErrors } from '../shared/validation'

const VALUE_ICONS = [Flame, Leaf, HeartHandshake]

export function ContactForm() {
  const [form, setForm] = useState({ name: '', email: '', topic: '', message: '' })
  const [errors, setErrors] = useState<FieldErrors>({})
  const [state, setState] = useState<{ loading?: boolean; error?: string; reference?: string }>({})
  const set = (k: keyof typeof form) => (e: { target: { value: string } }) => setForm((f) => ({ ...f, [k]: e.target.value }))

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    const local = validateContact(form)
    setErrors(local)
    if (Object.keys(local).length) return setState({ error: 'Vui lòng kiểm tra lại các mục được đánh dấu.' })
    setState({ loading: true })
    const res = await postJson<{ reference: string }>('/api/contact', form)
    if (!res.ok) {
      setErrors(res.fieldErrors ?? {})
      return setState({ error: res.error })
    }
    setState({ reference: res.data.reference })
    setForm({ name: '', email: '', topic: '', message: '' })
  }

  if (state.reference)
    return (
      <div className="flex flex-col items-start gap-4">
        <FormMessage tone="success">Đã ghi nhận yêu cầu (mã tiếp nhận {state.reference}). Bộ phận CSKH Phúc Lộc Thọ sẽ phản hồi trong ngày làm việc.</FormMessage>
        <Button variant="outline" onClick={() => setState({})}>
          Gửi thêm yêu cầu khác
        </Button>
      </div>
    )

  return (
    <form onSubmit={submit} noValidate className="grid gap-4 sm:grid-cols-2">
      <Field label="Họ và tên" error={errors.name}>
        <Input autoComplete="name" placeholder="Nguyễn Văn An" value={form.name} onChange={set('name')} />
      </Field>
      <Field label="Email" error={errors.email}>
        <Input type="email" autoComplete="email" placeholder="an@congty.vn" value={form.email} onChange={set('email')} />
      </Field>
      <Field label="Chủ đề liên hệ" error={errors.topic} className="sm:col-span-2">
        <Select value={form.topic} onChange={set('topic')}>
          <option value="">Chọn chủ đề</option>
          {ABOUT.contactTopics.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </Select>
      </Field>
      <Field label="Nội dung chi tiết" error={errors.message} className="sm:col-span-2">
        <Textarea placeholder="Số lượng phần ăn, khung giờ giao hoặc góp ý chi nhánh..." value={form.message} onChange={set('message')} rows={5} />
      </Field>
      {state.error && (
        <div className="sm:col-span-2">
          <FormMessage tone="error">{state.error}</FormMessage>
        </div>
      )}
      <div className="sm:col-span-2">
        <Button type="submit" variant="leaf" size="lg" loading={state.loading}>
          Gửi yêu cầu
        </Button>
      </div>
    </form>
  )
}

export function About() {
  useDocumentTitle('Về Cơm Tấm Phúc Lộc Thọ')
  return (
    <>
      <PageHeader title={ABOUT.title} body={ABOUT.lead} />
      <section className="container-page grid items-center gap-12 py-16 lg:grid-cols-2 lg:py-24">
        <div className="flex flex-col gap-5 text-[16px] leading-relaxed text-muted">
          {ABOUT.body.map((p) => (
            <p key={p}>{p}</p>
          ))}
          <div className="mt-4 grid grid-cols-2 gap-4">
            {STATS.map((s) => (
              <StatTile key={s.label} value={s.value} label={s.label} />
            ))}
          </div>
        </div>
        <div className="relative aspect-square overflow-hidden rounded-[var(--radius-xl)] bg-lime">
          <Photo name="comboDoi" className="absolute top-[4%] left-[2%] w-[74%]" />
          <Photo name="comSuonNuong" className="absolute right-[2%] bottom-[4%] w-[44%] drop-shadow-[var(--shadow-food)]" alt="" />
          <Photo name="traDao" className="absolute top-[4%] right-[6%] w-[22%]" alt="" />
        </div>
      </section>

      <section className="bg-card py-16 lg:py-20" aria-labelledby="values">
        <div className="container-page">
          <SectionHeading title={<span id="values">Tiêu chuẩn giữ nguyên suốt hai thập kỷ</span>} />
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {ABOUT.values.map((v, i) => {
              const Icon = VALUE_ICONS[i]
              return (
                <Reveal key={v.title} delay={i * 0.06} className="flex flex-col gap-3 rounded-[var(--radius-md)] bg-white p-6 shadow-[var(--shadow-card)]">
                  <span className="round flex size-12 items-center justify-center rounded-full bg-forest text-sun">
                    <Icon className="size-5" aria-hidden />
                  </span>
                  <h3 className="text-[19px] font-semibold">{v.title}</h3>
                  <p className="text-[15px] leading-relaxed text-muted">{v.body}</p>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      <section id="branches" className="container-page scroll-mt-28 pt-16 lg:pt-20" aria-labelledby="branches-h">
        <SectionHeading
          title={<span id="branches-h">6 chi nhánh tiêu biểu tại TP.HCM</span>}
          body="Trích chọn 6 cửa hàng trung tâm thuộc hệ thống 40+ chi nhánh Cơm Tấm Phúc Lộc Thọ — phục vụ ăn tại chỗ, mua mang về và giao nóng mỗi ngày."
        />
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {BRANCHES.map((b) => (
            <article key={b.id} className="flex flex-col gap-2 rounded-[var(--radius-md)] border bg-white p-5">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-forest">
                  <MapPin className="size-4 shrink-0 text-leaf" aria-hidden />
                  {b.district}
                </span>
                <span className="text-[13px] text-muted">{b.hours}</span>
              </div>
              <p className="text-[15px] leading-snug text-ink">{b.address}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="contact" className="container-page grid scroll-mt-28 gap-12 py-16 lg:grid-cols-[1fr_1.4fr] lg:py-24" aria-labelledby="contact-h">
        <div className="flex flex-col gap-6">
          <SectionHeading title={<span id="contact-h">Liên hệ & Đặt cơm số lượng lớn</span>} body="Cần đặt cơm trưa công ty từ 20 phần trở lên, xuất hoá đơn VAT hoặc hỗ trợ đơn hàng — gọi hotline 1900 6552 hoặc gửi tin trực tiếp." />
          <ul className="flex flex-col gap-4 text-[15px]">
            <li className="flex items-start gap-3">
              <MapPin className="mt-0.5 size-5 shrink-0 text-leaf" aria-hidden />
              <span>{SITE.address}</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone className="size-5 shrink-0 text-leaf" aria-hidden />
              <a href={SITE.phoneHref} className="inline-flex min-h-10 items-center font-medium hover:underline">
                Hotline: {SITE.phone}
              </a>
            </li>
            <li className="flex items-center gap-3">
              <Mail className="size-5 shrink-0 text-leaf" aria-hidden />
              <a href={`mailto:${SITE.email}`} className="inline-flex min-h-10 items-center hover:underline">
                {SITE.email}
              </a>
            </li>
            <li className="flex items-start gap-3">
              <Clock className="mt-0.5 size-5 shrink-0 text-leaf" aria-hidden />
              <dl className="grid grid-cols-[auto_auto] gap-x-4 gap-y-1">
                {SITE.hours.map((h) => (
                  <div key={h.days} className="contents">
                    <dt className="text-muted">{h.days}</dt>
                    <dd>{h.time}</dd>
                  </div>
                ))}
              </dl>
            </li>
          </ul>
        </div>
        <div className="rounded-[var(--radius-lg)] border p-6 md:p-8">
          <ContactForm />
        </div>
      </section>
    </>
  )
}

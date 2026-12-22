import { Mail, Phone } from 'lucide-react'

import { Alert } from '../components/Alert'
import { Button } from '../components/Button'
import { Container } from '../components/Container'
import { SelectField, TextArea, TextField } from '../components/Field'
import { PageHero } from '../components/PageHero'
import { contact, destinations, site } from '../content'
import { now, update } from '../lib/store'
import { useForm } from '../lib/useForm'
import { useTitle } from '../lib/useTitle'
import { validateEnquiry } from '../shared/validation'

export function Contact() {
  useTitle('Liên hệ')
  const f = useForm({ name: '', email: '', phone: '', topic: contact.topics[0], destination: 'any', guests: '', message: '' }, validateEnquiry, '/api/enquiries')
  return (
    <>
      <PageHero compact eyebrow={contact.eyebrow} title={contact.title} lede={contact.lede} />
      <Container className="grid gap-14 py-16 lg:grid-cols-[1.3fr_0.7fr] lg:gap-20 lg:py-20">
        <div>
          {f.status === 'success' ? (
            <div className="flex flex-col gap-6">
              <Alert tone="success" title="Đã gửi yêu cầu tư vấn">
                Điều phối viên sẽ phản hồi qua {f.values.email} trong vòng 4 giờ làm việc.
              </Alert>
              <Button variant="outline" className="self-start" onClick={f.reset}>
                Gửi yêu cầu khác
              </Button>
            </div>
          ) : (
            <form
              ref={f.ref}
              noValidate
              onSubmit={(e) => f.submit(e, (data, v) => update((s) => ({ ...s, sent: [{ kind: 'enquiry', reference: data.reference, label: `Tư vấn: ${v.topic}`, createdAt: now() }, ...s.sent] })))}
              className="grid gap-6 border border-line bg-shell p-6 sm:grid-cols-2 sm:p-8"
            >
              {f.formError && <Alert tone="error" title={f.formError} className="sm:col-span-2" />}
              <TextField label="Họ và tên" autoComplete="name" {...f.bind('name')} />
              <TextField label="Email" type="email" autoComplete="email" {...f.bind('email')} />
              <TextField label="Số điện thoại" type="tel" autoComplete="tel" placeholder="0938 660 888" optional {...f.bind('phone')} />
              <SelectField label="Nội dung cần hỗ trợ" options={contact.topics} {...f.bind('topic')} />
              <SelectField label="Vịnh biển quan tâm" options={[{ value: 'any', label: 'Chưa chốt vịnh' }, ...destinations.map((d) => ({ value: d.slug, label: d.label }))]} {...f.bind('destination')} />
              <TextField label="Số khách dự kiến" inputMode="numeric" optional {...f.bind('guests')} />
              <TextArea label="Chi tiết yêu cầu" className="sm:col-span-2" hint="Ngày dự kiến, gói nửa ngày hay ngủ đêm, thực đơn BBQ hoặc yêu cầu quay flycam." {...f.bind('message')} />
              <div className="sm:col-span-2">
                <Button type="submit" loading={f.status === 'submitting'}>
                  Gửi yêu cầu tư vấn
                </Button>
              </div>
            </form>
          )}
        </div>
        <aside aria-label="Bến xuất phát và văn phòng" className="flex flex-col gap-10">
          <div className="flex flex-col gap-1">
            <a href={site.phoneHref} className="inline-flex min-h-10 items-center gap-3 text-[18px] text-ink hover:underline">
              <Phone aria-hidden strokeWidth={1.5} className="size-5" /> {site.phone}
            </a>
            <a href={`mailto:${site.email}`} className="inline-flex min-h-10 items-center gap-3 text-[18px] text-ink hover:underline">
              <Mail aria-hidden strokeWidth={1.5} className="size-5" /> {site.email}
            </a>
            <p className="mt-2 text-[15px] text-muted">{site.hours}</p>
          </div>
          {contact.offices.map((o) => (
            <div key={o.city} className="border-t border-line pt-6">
              <h2 className="font-serif text-[30px] text-ink">{o.city}</h2>
              <address className="mt-2 text-[15px] leading-relaxed text-muted not-italic">
                {o.lines.map((l) => (
                  <span key={l} className="block">
                    {l}
                  </span>
                ))}
                <span className="mt-1 block text-ink-2">{o.phone}</span>
              </address>
            </div>
          ))}
        </aside>
      </Container>
    </>
  )
}

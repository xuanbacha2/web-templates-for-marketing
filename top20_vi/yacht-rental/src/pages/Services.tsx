import { Check } from 'lucide-react'

import { Accordion } from '../components/Accordion'
import { Alert } from '../components/Alert'
import { Button } from '../components/Button'
import { Container } from '../components/Container'
import { SelectField, TextField } from '../components/Field'
import { PageHero } from '../components/PageHero'
import { Photo } from '../components/Photo'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { destinations, services, yachtTypes } from '../content'
import { useForm } from '../lib/useForm'
import { now, update } from '../lib/store'
import { useTitle } from '../lib/useTitle'
import { validateListing } from '../shared/validation'

function ListingForm() {
  const f = useForm({ name: '', email: '', yachtName: '', type: '', length: '', year: '', base: '' }, validateListing, '/api/listings')
  if (f.status === 'success')
    return (
      <div className="flex flex-col gap-6">
        <Alert tone="success" title="Đã tiếp nhận thông tin du thuyền">
          Kỹ thuật viên sẽ gọi lại trong vòng 5 ngày để hẹn lịch kiểm tra trực tiếp tại bến.
        </Alert>
        <Button variant="outline" onClick={f.reset} className="self-start">
          Gửi thêm tàu khác
        </Button>
      </div>
    )
  return (
    <form
      ref={f.ref}
      noValidate
      onSubmit={(e) =>
        f.submit(e, (data, v) => update((s) => ({ ...s, sent: [{ kind: 'listing', reference: data.reference, label: `Ký gửi tàu: ${v.yachtName}`, createdAt: now() }, ...s.sent] })))
      }
      className="grid gap-6 sm:grid-cols-2"
    >
      {f.formError && <Alert tone="error" title={f.formError} className="sm:col-span-2" />}
      <TextField label="Họ và tên chủ tàu" autoComplete="name" {...f.bind('name')} />
      <TextField label="Email" type="email" autoComplete="email" {...f.bind('email')} />
      <TextField label="Tên du thuyền" {...f.bind('yachtName')} />
      <SelectField label="Loại tàu" placeholder="Chọn loại tàu" options={yachtTypes} {...f.bind('type')} />
      <TextField label="Chiều dài (mét)" inputMode="decimal" {...f.bind('length')} />
      <TextField label="Năm hạ thủy" inputMode="numeric" {...f.bind('year')} />
      <SelectField label="Vịnh biển neo đậu" placeholder="Chọn vịnh biển" className="sm:col-span-2" options={destinations.map((d) => ({ value: d.slug, label: d.label }))} {...f.bind('base')} />
      <div className="sm:col-span-2">
        <Button type="submit" loading={f.status === 'submitting'}>
          Gửi thông tin tàu
        </Button>
      </div>
    </form>
  )
}

export function Services() {
  useTitle('Dịch vụ')
  return (
    <>
      <PageHero eyebrow={services.eyebrow} title={services.title} lede={services.lede} image="salon" />
      <Container className="py-20 lg:py-28">
        <div className="flex flex-col gap-20 lg:gap-28">
          {services.items.map((s, i) => (
            <Reveal key={s.title} className={`grid items-center gap-10 lg:grid-cols-2 lg:gap-20 ${i % 2 ? 'lg:[&>*:first-child]:order-2' : ''}`}>
              <div className="aspect-[4/3] overflow-hidden">
                <Photo name={s.image} alt="" />
              </div>
              <div>
                <p className="font-serif text-[22px] text-muted">0{i + 1}</p>
                <h2 className="mt-2 font-serif text-title text-ink">{s.title}</h2>
                <p className="mt-4 max-w-[480px] text-[17px] leading-relaxed text-ink-2">{s.text}</p>
                <ul className="mt-8 flex flex-col gap-3">
                  {s.points.map((p) => (
                    <li key={p} className="flex items-center gap-3 text-[16px] text-ink-2">
                      <Check aria-hidden strokeWidth={1.8} className="size-4 text-ink" />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>

      <section id="owners" className="scroll-mt-6 border-y border-line bg-shell py-20 lg:py-28">
        <Container className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <SectionHeading eyebrow={services.ownersEyebrow} title={services.ownersTitle} text={services.ownersText} />
          <ListingForm />
        </Container>
      </section>

      <Container className="grid gap-12 py-20 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20 lg:py-28">
        <SectionHeading eyebrow="Hỏi đáp" title="Trước khi đặt tàu" />
        <Accordion items={services.faqs} defaultOpen={0} />
      </Container>
    </>
  )
}

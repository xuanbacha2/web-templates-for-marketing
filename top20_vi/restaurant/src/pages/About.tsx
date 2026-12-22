import { Button } from '../components/Button'
import { Carousel } from '../components/Carousel'
import { Notice, PageHeader, Photo, SectionHead } from '../components/Display'
import { SelectField, TextArea, TextField } from '../components/Field'
import { ABOUT, BRAND, DAYS, HOME, HOURS, PHOTOS } from '../content'
import { time12 } from '../lib/format'
import { useDocumentTitle } from '../lib/useDocumentTitle'
import { useForm } from '../lib/useForm'
import { validateContact } from '../shared/validation'

function ContactForm() {
  const form = useForm({ topic: '', name: '', email: '', message: '' }, '/api/contact', validateContact)
  if (form.status === 'success')
    return (
      <div className="space-y-4">
        <Notice tone="success" title="Đã gửi tin nhắn">
          {ABOUT.sent}
        </Notice>
        <Button variant="outline" onClick={() => form.reset()}>
          Gửi tin nhắn khác
        </Button>
      </div>
    )
  return (
    <form
      noValidate
      className="space-y-5"
      onSubmit={(e) => {
        e.preventDefault()
        form.submit()
      }}
    >
      <SelectField label={ABOUT.topic} name="topic" value={form.values.topic} error={form.errors.topic} options={ABOUT.topics} onChange={(e) => form.set('topic', e.target.value)} />
      <div className="grid gap-5 sm:grid-cols-2">
        <TextField label={ABOUT.name} name="name" autoComplete="name" value={form.values.name} error={form.errors.name} onChange={(e) => form.set('name', e.target.value)} />
        <TextField label={ABOUT.email} name="email" type="email" autoComplete="email" value={form.values.email} error={form.errors.email} onChange={(e) => form.set('email', e.target.value)} />
      </div>
      <TextArea label={ABOUT.message} name="message" value={form.values.message} error={form.errors.message} onChange={(e) => form.set('message', e.target.value)} />
      {form.status === 'error' && form.message && <Notice tone="error">{form.message}</Notice>}
      <Button type="submit" loading={form.status === 'submitting'}>
        {ABOUT.send}
      </Button>
    </form>
  )
}

export function About() {
  useDocumentTitle(ABOUT.title)
  return (
    <>
      <PageHeader eyebrow={ABOUT.title} title={ABOUT.heading} intro={ABOUT.body[0]} />
      <div className="container-page grid gap-5 md:grid-cols-12">
        <Photo src={PHOTOS.chef} alt={`Bếp trưởng ${BRAND.chef} trong gian bếp nhà hàng Bếp Nhà Mộc`} loading="eager" className="aspect-square md:col-span-5" />
        <div className="flex flex-col justify-end gap-6 md:col-span-6 md:col-start-7">
          <p className="caps text-headline text-balance">{HOME.quote.text}</p>
          <p className="max-w-[52ch] text-[0.9375rem] leading-relaxed text-ink-2">{ABOUT.body[1]}</p>
        </div>
      </div>

      <section aria-labelledby="values-h" className="container-page mt-20 md:mt-32">
        <SectionHead id="values-h" eyebrow="Cách bếp làm nghề" heading="Ba nguyên tắc bếp không đổi" />
        <ul className="mt-8 grid gap-5 md:grid-cols-3">
          {ABOUT.values.map((v, i) => (
            <li key={v.title} className="border-t border-ink pt-4">
              <p className="text-sm text-muted tabular-nums">({i + 1})</p>
              <h3 className="caps mt-2 text-lg">{v.title}</h3>
              <p className="mt-2 text-[0.9375rem] text-ink-2">{v.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="producers-h" className="container-page mt-20 md:mt-32">
        <SectionHead id="producers-h" eyebrow="Đối tác nông sản" heading={ABOUT.producersTitle} />
        <ul className="mt-8 border-t border-line">
          {ABOUT.producers.map((p) => (
            <li key={p.name} className="grid gap-1 border-b border-line py-4 md:grid-cols-2 md:gap-5">
              <span className="caps text-[1.0625rem]">{p.name}</span>
              <span className="text-[0.9375rem] text-ink-2">{p.what}</span>
            </li>
          ))}
        </ul>
        <Carousel slides={HOME.gallery} label="Ảnh không gian Bếp Nhà Mộc" className="mt-12 aspect-[4/3] md:aspect-[2.2]" />
      </section>

      <section aria-labelledby="team-h" className="container-page mt-20 md:mt-32">
        <SectionHead id="team-h" eyebrow="Đội ngũ" heading="Những người bạn sẽ gặp" />
        <ul className="mt-8 grid grid-cols-2 gap-5 md:grid-cols-4">
          {ABOUT.team.map((t) => (
            <li key={t.name} className="border-t border-line pt-3">
              <p className="font-semibold">{t.name}</p>
              <p className="text-sm text-muted">{t.role}</p>
            </li>
          ))}
        </ul>
      </section>

      <section id="contact" aria-labelledby="contact-h" className="container-page mt-20 grid gap-10 md:mt-32 md:grid-cols-12 md:gap-5">
        <div className="md:col-span-5">
          <h2 id="contact-h" className="caps text-headline">
            {ABOUT.visit}
          </h2>
          <address className="mt-4 text-[0.9375rem] leading-relaxed not-italic">
            {BRAND.address.map((l) => (
              <span key={l} className="block">
                {l}
              </span>
            ))}
            <a href={BRAND.phoneHref} className="link-underline mt-2 inline-flex min-h-10 items-center tabular-nums text-rust">
              {BRAND.phone}
            </a>
            <br />
            <a href={BRAND.emailHref} className="link-underline inline-flex min-h-10 items-center text-rust">
              {BRAND.email}
            </a>
          </address>
          <dl className="mt-6 max-w-xs space-y-1 text-[0.9375rem]">
            {[3, 4, 5, 6, 0, 1, 2].map((d) => (
              <div key={d} className="flex justify-between gap-3 border-b border-line py-1.5">
                <dt>{DAYS[d]}</dt>
                <dd className="tabular-nums text-ink-2">{HOURS[d] ? `${time12(HOURS[d]![0])} – ${time12(HOURS[d]![1] + 30)}` : 'Nghỉ'}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="md:col-span-6 md:col-start-7">
          <h2 className="caps text-headline">{ABOUT.contactTitle}</h2>
          <p className="mt-2 mb-6 text-[0.9375rem] text-ink-2">{ABOUT.contactIntro}</p>
          <ContactForm />
        </div>
      </section>
    </>
  )
}

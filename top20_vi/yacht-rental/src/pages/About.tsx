import { ArrowUpRight, MapPin } from 'lucide-react'
import { useState } from 'react'

import { Alert } from '../components/Alert'
import { Button } from '../components/Button'
import { Container } from '../components/Container'
import { SelectField, TextArea, TextField } from '../components/Field'
import { Modal } from '../components/Modal'
import { PageHero } from '../components/PageHero'
import { Photo } from '../components/Photo'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { about, home } from '../content'
import { now, update } from '../lib/store'
import { useForm } from '../lib/useForm'
import { useTitle } from '../lib/useTitle'
import { validateApplication } from '../shared/validation'

function ApplyForm({ role, onDone }: { role: string; onDone: () => void }) {
  const f = useForm({ role, name: '', email: '', link: '', note: '' }, validateApplication, '/api/careers')
  if (f.status === 'success')
    return (
      <div className="flex flex-col gap-6">
        <Alert tone="success" title="Đã gửi hồ sơ ứng tuyển">
          Đội ngũ nhân sự đọc từng hồ sơ và phản hồi trong vòng 7 ngày làm việc.
        </Alert>
        <Button onClick={onDone} className="self-end">
          Đóng
        </Button>
      </div>
    )
  return (
    <form
      ref={f.ref}
      noValidate
      onSubmit={(e) => f.submit(e, (data) => update((s) => ({ ...s, sent: [{ kind: 'application', reference: data.reference, label: `Ứng tuyển: ${about.roles.find((r) => r.id === f.values.role)?.title}`, createdAt: now() }, ...s.sent] })))}
      className="flex flex-col gap-5"
    >
      {f.formError && <Alert tone="error" title={f.formError} />}
      <SelectField label="Vị trí" options={about.roles.map((r) => ({ value: r.id, label: `${r.title} · ${r.place}` }))} {...f.bind('role')} />
      <TextField label="Họ và tên" autoComplete="name" data-autofocus {...f.bind('name')} />
      <TextField label="Email" type="email" autoComplete="email" {...f.bind('email')} />
      <TextField label="Link CV hoặc hồ sơ năng lực" optional placeholder="https://" {...f.bind('link')} />
      <TextArea label="Vì sao bạn muốn đồng hành cùng Sóng Xanh" {...f.bind('note')} />
      <div className="flex justify-end gap-3">
        <Button type="button" variant="outline" onClick={onDone}>
          Hủy
        </Button>
        <Button type="submit" loading={f.status === 'submitting'}>
          Gửi hồ sơ
        </Button>
      </div>
    </form>
  )
}

export function About() {
  useTitle('Về chúng tôi')
  const [role, setRole] = useState('')
  const close = () => setRole('')
  return (
    <>
      <PageHero eyebrow={about.eyebrow} title={about.title} lede={about.lede} image="conDao" />
      <Container className="grid gap-12 py-20 lg:grid-cols-2 lg:gap-20 lg:py-28">
        <Reveal>
          {about.story.map((p, i) => (
            <p key={i} className={i === 0 ? 'font-serif text-[32px] leading-[1.24] text-ink' : 'mt-6 text-[17px] leading-relaxed text-ink-2'}>
              {p}
            </p>
          ))}
        </Reveal>
        <Reveal delay={0.08} className="aspect-[4/3] overflow-hidden">
          <Photo name="cabin" alt="Cabin phòng ngủ chính trên du thuyền đón ánh sáng sớm" />
        </Reveal>
      </Container>

      <section className="border-y border-line bg-shell">
        <Container className="grid lg:grid-cols-3">
          {about.values.map((v, i) => (
            <div key={v.title} className={`py-12 lg:px-10 ${i ? 'border-t border-line lg:border-t-0 lg:border-l' : 'lg:pl-0'}`}>
              <h2 className="font-serif text-[30px] text-ink">{v.title}</h2>
              <p className="mt-3 text-[16px] leading-relaxed text-muted">{v.text}</p>
            </div>
          ))}
        </Container>
      </section>

      <Container className="py-20">
        <dl className="grid grid-cols-2 gap-8 lg:grid-cols-4">
          {home.stats.map((s) => (
            <div key={s.label} className="flex flex-col-reverse">
              <dt className="mt-3 text-[15px] text-muted">{s.label}</dt>
              <dd className="font-serif text-[52px] leading-none text-ink">{s.value}</dd>
            </div>
          ))}
        </dl>
      </Container>

      <section id="careers" className="scroll-mt-6 border-t border-line py-20 lg:py-28">
        <Container>
          <SectionHeading eyebrow={about.careersEyebrow} title={about.careersTitle} text={about.careersText} />
          <ul className="mt-12 border-t border-line">
            {about.roles.map((r) => (
              <li key={r.id} className="grid gap-4 border-b border-line py-6 md:grid-cols-[1.2fr_1fr_1.4fr_auto] md:items-center">
                <h3 className="font-serif text-[28px] leading-tight text-ink">{r.title}</h3>
                <p className="flex items-center gap-2 text-[15px] text-ink-2">
                  <MapPin aria-hidden strokeWidth={1.5} className="size-4 text-muted" />
                  {r.place} · {r.type}
                </p>
                <p className="text-[15px] text-muted">{r.text}</p>
                <Button variant="outline" size="sm" onClick={() => setRole(r.id)} aria-label={`Ứng tuyển: ${r.title}`} icon={<ArrowUpRight aria-hidden strokeWidth={1.6} className="size-4" />}>
                  Ứng tuyển
                </Button>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <Modal open={!!role} onClose={close} title="Ứng tuyển vào Sóng Xanh">
        {role && <ApplyForm role={role} onDone={close} />}
      </Modal>
    </>
  )
}

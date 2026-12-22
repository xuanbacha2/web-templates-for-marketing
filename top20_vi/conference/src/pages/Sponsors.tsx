import { Check, Send } from 'lucide-react'
import { useState } from 'react'

import { Button } from '../components/Button'
import { Container } from '../components/Container'
import { Input, Select, Textarea } from '../components/Field'
import { Marquee } from '../components/Marquee'
import { PageHeader, SectionTitle } from '../components/PageHeader'
import { Tag } from '../components/Tag'
import { Testimonials } from '../components/Testimonials'
import { SITE, SPONSORS } from '../content'
import { postJson } from '../lib/api'
import { cx } from '../lib/cx'
import { useDocumentTitle } from '../lib/useDocumentTitle'
import { EMAIL_RE } from '../shared/tickets'

type Fields = Partial<Record<'name' | 'email' | 'company' | 'package' | 'message', string>>

export function Sponsors() {
  useDocumentTitle('Sponsors')
  const [form, setForm] = useState({ name: '', email: '', company: '', package: '', message: '' })
  const [errors, setErrors] = useState<Fields>({})
  const [state, setState] = useState<'idle' | 'loading' | 'done'>('idle')
  const [formError, setFormError] = useState('')
  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }))

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    const v: Fields = {}
    if (form.name.trim().length < 2) v.name = 'Enter your name.'
    if (!EMAIL_RE.test(form.email.trim())) v.email = 'Enter a valid work email.'
    if (form.company.trim().length < 2) v.company = 'Enter your company.'
    if (!form.package) v.package = 'Pick a package.'
    setErrors(v)
    setFormError('')
    if (Object.keys(v).length) return
    setState('loading')
    const res = await postJson('/api/sponsor-enquiry', form)
    if (!res.ok) {
      setState('idle')
      setErrors(res.fields ?? {})
      return setFormError(res.error)
    }
    setState('done')
  }

  return (
    <>
      <PageHeader eyebrow="Sponsorship" title="Sponsors" strap={SPONSORS.intro} />
      <Marquee items={SPONSORS.current} tone="pink" />
      <section aria-labelledby="pk" className="bg-paper py-14 sm:py-20">
        <Container>
          <SectionTitle>
            <span id="pk">{SPONSORS.title}</span>
          </SectionTitle>
          <ul className="mt-8 grid gap-5 md:grid-cols-3">
            {SPONSORS.packages.map((p, i) => (
              <li
                key={p.id}
                className={cx('flex flex-col rounded-[var(--radius-md)] border-2 border-ink p-6', i === 0 ? 'on-dark bg-forest text-paper' : 'bg-paper')}
              >
                <div className="flex items-center justify-between">
                  <h3 className={cx('display text-[2.2rem]', i === 0 && 'text-lime')}>{p.name}</h3>
                  <Tag tone={i === 0 ? 'lime' : 'pink'}>{p.seats}</Tag>
                </div>
                <p className="display mt-4 text-[3rem]">{p.price}</p>
                <ul className="mt-4 grid gap-2 text-sm">
                  {p.perks.map((x) => (
                    <li key={x} className="flex gap-2">
                      <Check aria-hidden className="mt-0.5 size-4 shrink-0" />
                      {x}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </Container>
      </section>
      <Testimonials />
      <section aria-labelledby="enq" className="grid-paper-orange py-14 sm:py-20">
        <Container className="grid items-start gap-8 lg:grid-cols-[1fr_1.3fr]">
          <div>
            <SectionTitle>
              <span id="enq">Get the deck</span>
            </SectionTitle>
            <p className="mt-4 max-w-md text-lg">
              Tell us a little about your team and we’ll send the full prospectus with audience numbers within one working day.
            </p>
            <p className="mt-6 font-mono text-sm">Or email {SITE.sponsorsEmail}</p>
          </div>
          <div className="rounded-[var(--radius-lg)] border-2 border-ink bg-paper p-6 shadow-[var(--shadow-pop)] sm:p-8">
            {state === 'done' ? (
              <div role="status" className="grid justify-items-start gap-4">
                <span className="grid size-14 place-items-center rounded-full bg-lime ring-2 ring-ink">
                  <Check aria-hidden className="size-6" />
                </span>
                <h3 className="display text-[2.4rem]">Thanks, {form.name.split(' ')[0]}!</h3>
                <p className="text-muted">The prospectus is on its way to {form.email}. A partnerships lead will follow up within a day.</p>
                <Button
                  variant="outline"
                  onClick={() => {
                    setForm({ name: '', email: '', company: '', package: '', message: '' })
                    setState('idle')
                  }}
                >
                  Send another enquiry
                </Button>
              </div>
            ) : (
              <form onSubmit={submit} noValidate className="grid gap-5 sm:grid-cols-2">
                {formError && (
                  <p role="alert" className="rounded-[var(--radius-sm)] border-2 border-danger bg-[#fff0f2] p-3 text-sm font-medium text-danger sm:col-span-2">
                    {formError}
                  </p>
                )}
                <Input label="Name" autoComplete="name" value={form.name} onChange={set('name')} error={errors.name} />
                <Input label="Work email" type="email" autoComplete="email" value={form.email} onChange={set('email')} error={errors.email} />
                <Input label="Company" autoComplete="organization" value={form.company} onChange={set('company')} error={errors.company} />
                <Select
                  label="Package"
                  value={form.package}
                  onChange={set('package')}
                  error={errors.package}
                  placeholder="Choose one"
                  options={SPONSORS.packageOptions}
                />
                <div className="sm:col-span-2">
                  <Textarea label="Anything else?" optional value={form.message} onChange={set('message')} error={errors.message} maxLength={2000} />
                </div>
                <div className="sm:col-span-2">
                  <Button type="submit" size="lg" loading={state === 'loading'} icon={<Send className="size-4" />}>
                    Send enquiry
                  </Button>
                </div>
              </form>
            )}
          </div>
        </Container>
      </section>
    </>
  )
}

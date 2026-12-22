import { ArrowLeft, Check } from 'lucide-react'
import { useEffect, useRef, useState, type FormEvent } from 'react'
import { useSearchParams } from 'react-router'

import { BracketLabel } from '../components/BracketLink'
import { Button, ButtonArrow, ButtonLink } from '../components/Button'
import { ChoiceGroup, Field, FormMessage, Input, Select, Textarea } from '../components/Field'
import { PageHeader } from '../components/PageHeader'
import { Spark } from '../components/Spark'
import { Stepper } from '../components/Stepper'
import { useToast } from '../components/Toast'
import { BRIEF, SITE } from '../content'
import { postJson } from '../lib/api'
import { formatNumber } from '../lib/format'
import { readJson, removeKey, writeJson } from '../lib/storage'
import { useDocumentTitle } from '../lib/useDocumentTitle'
import { validateBriefStep, type BriefInput, type FieldErrors } from '../shared/validation'

const DRAFT_KEY = 'plinth:brief-draft'
const EMPTY: BriefInput = { typology: '', stage: '', location: '', area: 200, budget: '', timeline: '', description: '', name: '', email: '', phone: '', company: '', source: '' }

type Draft = { values: BriefInput; step: number }

export function Contact() {
  useDocumentTitle('Start a project')
  const [params] = useSearchParams()
  const toast = useToast()
  const [{ values: v, step }, setDraft] = useState<Draft>(() => {
    const saved = readJson<Partial<Draft> | null>(DRAFT_KEY, null)
    const values = { ...EMPTY, ...(saved?.values ?? {}) }
    const pre = params.get('typology')
    if (pre && BRIEF.typologies.includes(pre) && !values.typology) values.typology = pre
    return { values, step: Math.min(Math.max(Number(saved?.step) || 0, 0), 3) }
  })
  const [errors, setErrors] = useState<FieldErrors>({})
  const [formError, setFormError] = useState<string>()
  const [loading, setLoading] = useState(false)
  const [reference, setReference] = useState<string>()
  const headingRef = useRef<HTMLHeadingElement>(null)
  const dirty = JSON.stringify(v) !== JSON.stringify(EMPTY)

  useEffect(() => {
    if (!reference) writeJson(DRAFT_KEY, { values: v, step })
  }, [v, step, reference])

  const set = <K extends keyof BriefInput>(k: K, value: BriefInput[K]) => {
    setDraft((d) => ({ ...d, values: { ...d.values, [k]: value } }))
    if (errors[k]) setErrors(({ [k]: _drop, ...rest }) => rest)
  }
  const goTo = (n: number) => {
    setDraft((d) => ({ ...d, step: n }))
    setErrors({})
    setFormError(undefined)
    requestAnimationFrame(() => headingRef.current?.focus())
  }
  const next = (e: FormEvent) => {
    e.preventDefault()
    if (step < 3) {
      const found = validateBriefStep(step, v)
      setErrors(found)
      if (Object.keys(found).length) {
        setFormError('Please check the highlighted fields.')
        return
      }
      goTo(step + 1)
      return
    }
    void submit()
  }
  const submit = async () => {
    setLoading(true)
    setFormError(undefined)
    const res = await postJson<{ reference: string }>('/api/enquiries', v)
    setLoading(false)
    if (res.ok) {
      setReference(res.data.reference)
      removeKey(DRAFT_KEY)
      return
    }
    setFormError(res.error)
    if (res.fieldErrors) {
      setErrors(res.fieldErrors)
      const first = [0, 1, 2].find((s) => Object.keys(validateBriefStep(s, v)).length)
      if (first !== undefined) setDraft((d) => ({ ...d, step: first }))
    }
  }
  const reset = () => {
    setDraft({ values: EMPTY, step: 0 })
    setErrors({})
    setFormError(undefined)
    setReference(undefined)
    removeKey(DRAFT_KEY)
  }

  return (
    <>
      <PageHeader
        eyebrow="Start a project"
        title={['Tell us about', 'your site']}
        intro="Four short steps. We read every brief and reply within three working days. Your answers are kept in this browser until you send them, so you can come back later."
      />
      <section className="container-page grid gap-12 py-14 lg:grid-cols-[1.6fr_1fr] lg:gap-20">
        <div>
          {reference ? (
            <div role="status" className="flex flex-col items-start gap-6 rounded-[var(--radius-lg)] bg-signal p-8 md:p-12">
              <span className="round inline-flex size-14 items-center justify-center rounded-full bg-ink text-signal">
                <Check className="size-6" aria-hidden />
              </span>
              <h2 className="font-display text-[clamp(2.25rem,1.6rem+2vw,3.5rem)]">Brief received</h2>
              <p className="max-w-lg text-[17px] leading-relaxed">
                Thank you, {v.name.split(' ')[0]}. Your reference is <strong className="font-semibold">{reference}</strong>. A partner will read your brief and reply to {v.email} within three working days.
              </p>
              <div className="flex flex-wrap gap-3">
                <ButtonLink to="/work" iconRight={<ButtonArrow />}>
                  Look through the work
                </ButtonLink>
                <Button variant="outline" onClick={reset}>
                  Start another brief
                </Button>
              </div>
            </div>
          ) : (
            <form onSubmit={next} noValidate className="flex flex-col gap-8">
              <Stepper steps={BRIEF.steps} current={step} onSelect={goTo} />
              <h2 ref={headingRef} tabIndex={-1} className="font-display text-[clamp(2rem,1.5rem+1.5vw,3rem)] focus:outline-none">
                {['The project', 'Scope and budget', 'About you', 'Check and send'][step]}
              </h2>
              {formError && <FormMessage tone="error">{formError}</FormMessage>}

              {step === 0 && (
                <>
                  <ChoiceGroup name="typology" label="What are you planning?" options={BRIEF.typologies} value={v.typology} onChange={(x) => set('typology', x)} error={errors.typology} />
                  <ChoiceGroup name="stage" label="Where are you with the site?" options={BRIEF.stages} value={v.stage} onChange={(x) => set('stage', x)} error={errors.stage} />
                  <Field label="Location" hint="City or region is enough" error={errors.location}>
                    {(a) => <Input {...a} value={v.location} onChange={(e) => set('location', e.target.value)} placeholder="Kamakura, Japan" autoComplete="address-level2" />}
                  </Field>
                </>
              )}

              {step === 1 && (
                <>
                  <Field label={`Approximate floor area: ${formatNumber(v.area)} m²`} error={errors.area} hint="Drag, or use the arrow keys">
                    {(a) => (
                      <input
                        {...a}
                        type="range"
                        min={20}
                        max={5000}
                        step={10}
                        value={v.area}
                        onChange={(e) => set('area', Number(e.target.value))}
                        className="h-10 w-full cursor-pointer accent-ink"
                        aria-valuetext={`${formatNumber(v.area)} square metres`}
                      />
                    )}
                  </Field>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field label="Budget for the build" error={errors.budget}>
                      {(a) => (
                        <Select {...a} value={v.budget} onChange={(e) => set('budget', e.target.value)}>
                          <option value="">Choose a range</option>
                          {BRIEF.budgets.map((b) => (
                            <option key={b}>{b}</option>
                          ))}
                        </Select>
                      )}
                    </Field>
                    <Field label="When would you like to start?" error={errors.timeline}>
                      {(a) => (
                        <Select {...a} value={v.timeline} onChange={(e) => set('timeline', e.target.value)}>
                          <option value="">Choose a timeline</option>
                          {BRIEF.timelines.map((b) => (
                            <option key={b}>{b}</option>
                          ))}
                        </Select>
                      )}
                    </Field>
                  </div>
                  <Field label="Tell us about it" error={errors.description} hint={`${v.description.trim().length} / 3,000 characters`}>
                    {(a) => <Textarea {...a} value={v.description} onChange={(e) => set('description', e.target.value)} rows={6} placeholder="Who will use it, what the site is like, what matters most to you." />}
                  </Field>
                </>
              )}

              {step === 2 && (
                <>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field label="Full name" error={errors.name}>
                      {(a) => <Input {...a} value={v.name} onChange={(e) => set('name', e.target.value)} autoComplete="name" />}
                    </Field>
                    <Field label="Email" error={errors.email}>
                      {(a) => <Input {...a} type="email" value={v.email} onChange={(e) => set('email', e.target.value)} autoComplete="email" />}
                    </Field>
                    <Field label="Phone" optional error={errors.phone}>
                      {(a) => <Input {...a} type="tel" value={v.phone} onChange={(e) => set('phone', e.target.value)} autoComplete="tel" />}
                    </Field>
                    <Field label="Company" optional error={errors.company}>
                      {(a) => <Input {...a} value={v.company} onChange={(e) => set('company', e.target.value)} autoComplete="organization" />}
                    </Field>
                  </div>
                  <Field label="How did you hear about us?" optional error={errors.source}>
                    {(a) => (
                      <Select {...a} value={v.source} onChange={(e) => set('source', e.target.value)}>
                        <option value="">Choose one</option>
                        {BRIEF.sources.map((b) => (
                          <option key={b}>{b}</option>
                        ))}
                      </Select>
                    )}
                  </Field>
                </>
              )}

              {step === 3 && (
                <dl className="grid gap-px overflow-hidden rounded-[var(--radius-md)] border border-line bg-line sm:grid-cols-2">
                  {(
                    [
                      ['Project', v.typology],
                      ['Site', v.stage],
                      ['Location', v.location],
                      ['Floor area', `${formatNumber(v.area)} m²`],
                      ['Budget', v.budget],
                      ['Timeline', v.timeline],
                      ['Name', v.name],
                      ['Email', v.email],
                    ] as const
                  ).map(([k, val]) => (
                    <div key={k} className="bg-paper p-4">
                      <dt className="text-[13px] text-muted">{k}</dt>
                      <dd className="mt-1 font-medium break-words">{val}</dd>
                    </div>
                  ))}
                  <div className="bg-paper p-4 sm:col-span-2">
                    <dt className="text-[13px] text-muted">About the project</dt>
                    <dd className="mt-1 whitespace-pre-line">{v.description}</dd>
                  </div>
                </dl>
              )}

              <div className="flex flex-wrap items-center gap-3 border-t border-line pt-6">
                {step > 0 && (
                  <Button variant="ghost" icon={<ArrowLeft className="size-4" aria-hidden />} onClick={() => goTo(step - 1)}>
                    Back
                  </Button>
                )}
                <Button type="submit" size="lg" loading={loading} iconRight={<ButtonArrow />} className="ml-auto">
                  {step < 3 ? 'Continue' : 'Send brief'}
                </Button>
              </div>
              {dirty && (
                <p className="text-[13px] text-muted">
                  Draft saved in this browser.{' '}
                  <button
                    type="button"
                    className="inline-flex min-h-10 items-center font-medium text-ink underline underline-offset-2"
                    onClick={() => {
                      reset()
                      toast('Draft cleared')
                    }}
                  >
                    Clear draft
                  </button>
                </p>
              )}
            </form>
          )}
        </div>
        <aside className="flex flex-col gap-10">
          <div className="rounded-[var(--radius-lg)] bg-night p-8 text-white on-dark">
            <BracketLabel tone="light">Or write to us</BracketLabel>
            <a href={`mailto:${SITE.email}`} className="link-underline mt-6 inline-flex min-h-10 items-center font-display text-[clamp(1.4rem,1.1rem+0.8vw,1.9rem)] normal-case">
              {SITE.email}
            </a>
            <a href={`tel:${SITE.phone.replace(/\s/g, '')}`} className="link-underline mt-1 block text-night-muted hover:text-white">
              <span className="inline-flex min-h-10 items-center">{SITE.phone}</span>
            </a>
          </div>
          {SITE.offices.map((o) => (
            <div key={o.city} className="border-t border-line pt-6">
              <h2 className="flex items-center gap-2 label-track">
                <Spark className="size-4" /> {o.city} studio
              </h2>
              <address className="mt-4 text-[15px] leading-relaxed not-italic">
                {o.lines.map((l) => (
                  <span key={l} className="block">
                    {l}
                  </span>
                ))}
                <span className="mt-1 block text-muted">{o.hours}</span>
              </address>
            </div>
          ))}
        </aside>
      </section>
    </>
  )
}

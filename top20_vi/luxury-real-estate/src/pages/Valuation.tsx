import { useEffect, useMemo, useState, type FormEvent } from 'react'

import { Button } from '../components/Button'
import { AgentMini } from '../components/Cards'
import { Checkbox, Field, FormMessage, Input, Select } from '../components/Field'
import { Container, Section } from '../components/Layout'
import { PageHero } from '../components/PageHero'
import { Segmented } from '../components/Segmented'
import { AGENTS, VALUATION } from '../content'
import { postJson } from '../lib/api'
import { money, shortMoney } from '../lib/format'
import { useStore } from '../lib/store'
import { useDocumentTitle } from '../lib/useDocumentTitle'
import { estimate, validateValuation, VALUATION_AREAS, VALUATION_TYPES, type Estimate } from '../shared/valuation'
import type { FieldErrors } from '../shared/validation'

const KEY = 'crestmoor:valuation:v1'
type Draft = { area: string; type: string; sqft: string; beds: string; baths: string; condition: string; extras: string[]; name: string; email: string; address: string }
const START: Draft = { area: 'kitsilano', type: 'house', sqft: '2400', beds: '4', baths: '3', condition: 'good', extras: [], name: '', email: '', address: '' }

function loadDraft(): Draft {
  try {
    const raw = localStorage.getItem(KEY)
    return raw ? { ...START, ...(JSON.parse(raw) as Partial<Draft>) } : START
  } catch {
    return START
  }
}

/** Which agent values homes in each area. */
const AREA_AGENT: Record<string, string> = {
  'west-end': 'marco-bellini',
  'coal-harbour': 'helena-ward',
  yaletown: 'marco-bellini',
  kitsilano: 'amara-nwosu',
  'british-properties': 'graham-ashby',
  dundarave: 'graham-ashby',
  lonsdale: 'amara-nwosu',
  whistler: 'theo-laurent',
  victoria: 'ines-castell',
}

export function Valuation() {
  useDocumentTitle('Định giá')
  const { addEnquiry } = useStore()
  const [d, setD] = useState<Draft>(loadDraft)
  const [errors, setErrors] = useState<FieldErrors>({})
  const [status, setStatus] = useState<'idle' | 'sending' | 'done' | 'error'>('idle')
  const [error, setError] = useState('')
  const [result, setResult] = useState<{ reference: string; estimate: Estimate } | null>(null)

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(d))
    } catch {
      // ignore
    }
  }, [d])

  const set = <K extends keyof Draft>(k: K, v: Draft[K]) => {
    setD((x) => ({ ...x, [k]: v }))
    if (errors[k]) setErrors(({ [k]: _drop, ...rest }) => rest)
  }
  const live = useMemo(() => estimate({ ...d, sqft: Number(d.sqft), beds: Number(d.beds), baths: Number(d.baths) }), [d])
  const agent = AGENTS.find((a) => a.id === AREA_AGENT[d.area]) ?? AGENTS[0]
  const area = VALUATION_AREAS.find((a) => a.id === d.area)!

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    const payload = { ...d, sqft: Number(d.sqft), beds: Number(d.beds), baths: Number(d.baths) }
    const local = validateValuation(payload).errors
    if (Object.keys(local).length) {
      setErrors(local)
      const first = Object.keys(local)[0]
      requestAnimationFrame(() => (document.querySelector(`[data-field="${first}"] input, [data-field="${first}"] select`) as HTMLElement | null)?.focus())
      return
    }
    setStatus('sending')
    const res = await postJson<{ reference: string; estimate: Estimate }>('/api/valuations', payload)
    if (!res.ok) {
      setErrors(res.fieldErrors ?? {})
      setError(res.error)
      setStatus('error')
      return
    }
    setResult(res.data)
    setStatus('done')
    addEnquiry({ reference: res.data.reference, kind: 'valuation', subject: `Valuation, ${d.address}`, to: agent.name, createdAt: new Date().toISOString() })
  }

  return (
    <>
      <PageHero title="Valuation" lead={VALUATION.intro} />
      <Section className="pt-10 sm:pt-14">
        <Container className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_28rem] lg:gap-16">
          <form noValidate onSubmit={submit} className="min-w-0 space-y-10" aria-describedby="valuation-note">
            <fieldset className="space-y-6">
              <legend className="mb-6 text-2xl font-medium tracking-[-0.03em]">1. Nhà của bạn</legend>
              <div className="grid gap-5 sm:grid-cols-2">
                <div data-field="area">
                  <Field label="Khu vực" error={errors.area}>
                    {(p) => (
                      <Select value={d.area} onChange={(e) => set('area', e.target.value)} {...p}>
                        {VALUATION_AREAS.map((a) => (
                          <option key={a.id} value={a.id}>
                            {a.label}
                          </option>
                        ))}
                      </Select>
                    )}
                  </Field>
                </div>
                <div data-field="sqft">
                  <Field label="Floor area (sq ft)" error={errors.sqft} hint="Interior living space">
                    {(p) => <Input inputMode="numeric" value={d.sqft} onChange={(e) => set('sqft', e.target.value.replace(/[^\d]/g, ''))} {...p} />}
                  </Field>
                </div>
              </div>
              <div>
                <p className="label mb-1.5 text-ink-2">Type</p>
                <Segmented label="Type" className="flex flex-wrap" options={VALUATION_TYPES} value={d.type as (typeof VALUATION_TYPES)[number]['id']} onChange={(v) => set('type', v)} />
              </div>
              <div className="grid grid-cols-2 gap-5">
                <div data-field="beds">
                  <Field label="Bedrooms" error={errors.beds}>
                    {(p) => (
                      <Select value={d.beds} onChange={(e) => set('beds', e.target.value)} {...p}>
                        {Array.from({ length: 8 }, (_, i) => (
                          <option key={i} value={i}>
                            {i === 0 ? 'Studio' : i}
                          </option>
                        ))}
                      </Select>
                    )}
                  </Field>
                </div>
                <div data-field="baths">
                  <Field label="Bathrooms" error={errors.baths}>
                    {(p) => (
                      <Select value={d.baths} onChange={(e) => set('baths', e.target.value)} {...p}>
                        {Array.from({ length: 7 }, (_, i) => (
                          <option key={i + 1} value={i + 1}>
                            {i + 1}
                          </option>
                        ))}
                      </Select>
                    )}
                  </Field>
                </div>
              </div>
              <div>
                <p className="label mb-1.5 text-ink-2">Condition</p>
                <Segmented label="Condition" className="flex flex-wrap" options={VALUATION.conditions} value={d.condition} onChange={(v) => set('condition', v)} />
              </div>
              <fieldset>
                <legend className="label mb-1.5 text-ink-2">Yếu tố thêm</legend>
                <div className="grid sm:grid-cols-2">
                  {VALUATION.extras.map((x) => (
                    <Checkbox
                      key={x.id}
                      label={x.label}
                      checked={d.extras.includes(x.id)}
                      onChange={(e) => set('extras', e.target.checked ? [...d.extras, x.id] : d.extras.filter((y) => y !== x.id))}
                    />
                  ))}
                </div>
              </fieldset>
            </fieldset>

            <fieldset className="space-y-5 border-t border-ink pt-8">
              <legend className="float-left mb-5 w-full text-2xl font-medium tracking-[-0.03em]">2. Đặt lịch định giá tại nhà</legend>
              <p className="text-ink-2">Free and without obligation. {agent.name} will call within one working day to arrange a visit.</p>
              {status === 'error' && error && <FormMessage tone="error">{error}</FormMessage>}
              {status === 'done' && result ? (
                <FormMessage tone="success">
                  <p className="font-medium">Đã đặt lịch định giá</p>
                  <p className="mt-1">
                    Mã tham chiếu <strong className="font-semibold tabular">{result.reference}</strong>. Khoảng giá tham khảo là {money(result.estimate.low)} đến {money(result.estimate.high)}; {agent.name} sẽ tinh chỉnh sau khi xem nhà.
                  </p>
                </FormMessage>
              ) : (
                <>
                  <div data-field="address">
                    <Field label="Street address" error={errors.address}>
                      {(p) => <Input autoComplete="street-address" value={d.address} onChange={(e) => set('address', e.target.value)} {...p} />}
                    </Field>
                  </div>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div data-field="name">
                      <Field label="Name" error={errors.name}>
                        {(p) => <Input autoComplete="name" value={d.name} onChange={(e) => set('name', e.target.value)} {...p} />}
                      </Field>
                    </div>
                    <div data-field="email">
                      <Field label="Email" error={errors.email}>
                        {(p) => <Input type="email" autoComplete="email" value={d.email} onChange={(e) => set('email', e.target.value)} {...p} />}
                      </Field>
                    </div>
                  </div>
                  <Button type="submit" size="lg" loading={status === 'sending'}>
                    {status === 'sending' ? 'Booking' : 'Đặt lịch định giá'}
                  </Button>
                </>
              )}
              <p id="valuation-note" className="text-xs text-muted">
                {VALUATION.disclaimer} Your details are saved on this device until you clear them.
              </p>
            </fieldset>
          </form>

          <aside aria-label="Ước tính nhanh" className="lg:sticky lg:top-6 lg:self-start">
            <div className="on-dark bg-night p-6 text-white sm:p-8">
              <p className="text-sm text-night-muted">Instant estimate, {area.label}</p>
              <div aria-live="polite" aria-atomic="true">
                {live ? (
                  <>
                    <p className="font-display mt-3 text-[clamp(3rem,2rem+2.6vw,4.5rem)] leading-none tracking-[-0.05em] tabular">{shortMoney(live.mid)}</p>
                    <p className="mt-3 text-night-muted tabular">
                      Range {money(live.low)} to {money(live.high)}
                    </p>
                  </>
                ) : (
                  <p className="mt-3 text-xl">Nhập diện tích từ 30 tới 500 m² để xem ước tính.</p>
                )}
              </div>
              {live && (
                <div className="mt-8" aria-hidden>
                  <div className="relative h-2 bg-night-2">
                    <div className="absolute inset-y-0 left-[15%] right-[15%] bg-signal" />
                    <div className="absolute -top-1.5 left-1/2 h-5 w-0.5 -translate-x-1/2 bg-white" />
                  </div>
                  <div className="mt-2 flex justify-between text-xs text-night-muted tabular">
                    <span>{shortMoney(live.low)}</span>
                    <span>{shortMoney(live.high)}</span>
                  </div>
                </div>
              )}
              <dl className="mt-8 grid grid-cols-2 gap-4 border-t border-night-line pt-6 text-sm">
                <div>
                  <dt className="text-night-muted">Giá mỗi m² của bạn</dt>
                  <dd className="mt-1 text-lg tabular">{live ? money(live.psf) : '—'}</dd>
                </div>
                <div>
                  <dt className="text-night-muted">Trung vị khu vực</dt>
                  <dd className="mt-1 text-lg tabular">{money(area.psf)}</dd>
                </div>
              </dl>
            </div>
            <div className="mt-4 border border-ink p-5">
              <p className="mb-4 text-sm text-muted">Chuyên viên định giá khu vực</p>
              <AgentMini id={agent.id} />
            </div>
          </aside>
        </Container>
      </Section>
    </>
  )
}

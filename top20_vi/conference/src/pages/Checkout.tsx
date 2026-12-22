import { ArrowLeft, CreditCard, Lock, Tag as TagIcon, X } from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router'

import { Button } from '../components/Button'
import { Container } from '../components/Container'
import { Input } from '../components/Field'
import { Quantity } from '../components/Quantity'
import { Stepper } from '../components/Stepper'
import { Tag } from '../components/Tag'
import { CHECKOUT, SITE, TIERS } from '../content'
import { postJson } from '../lib/api'
import { cx } from '../lib/cx'
import { money } from '../lib/format'
import { useStore } from '../lib/store'
import { useDocumentTitle } from '../lib/useDocumentTitle'
import { EMAIL_RE, MAX_QTY, findTier, priceOrder, type FieldErrors, type TierId } from '../shared/tickets'

const STEPS = ['Tickets', 'Your details', 'Payment']
const DECLINE_CARD = '4000000000000002'

function luhn(num: string) {
  let sum = 0
  let dbl = false
  for (let i = num.length - 1; i >= 0; i--) {
    let d = Number(num[i])
    if (dbl) {
      d *= 2
      if (d > 9) d -= 9
    }
    sum += d
    dbl = !dbl
  }
  return num.length >= 13 && sum % 10 === 0
}

type CardErrors = Partial<Record<'card' | 'exp' | 'cvc' | 'cardName', string>>

function validateCard(card: string, exp: string, cvc: string, cardName: string): CardErrors {
  const e: CardErrors = {}
  const digits = card.replace(/\D/g, '')
  if (!luhn(digits)) e.card = 'Enter a valid card number.'
  const m = /^(\d{2})\s*\/\s*(\d{2})$/.exec(exp)
  if (!m || Number(m[1]) < 1 || Number(m[1]) > 12) e.exp = 'Use MM / YY.'
  else {
    const end = new Date(2000 + Number(m[2]), Number(m[1]), 1)
    if (end <= new Date()) e.exp = 'This card has expired.'
  }
  if (!/^\d{3,4}$/.test(cvc)) e.cvc = '3 or 4 digits.'
  if (cardName.trim().length < 2) e.cardName = 'Enter the name on the card.'
  return e
}

export function Checkout() {
  useDocumentTitle('Checkout')
  const [params] = useSearchParams()
  const navigate = useNavigate()
  const { addOrder } = useStore()
  const initialTier = (findTier(params.get('tier'))?.id ?? 'full') as TierId

  const [step, setStep] = useState(0)
  const [tierId, setTierId] = useState<TierId>(initialTier)
  const tier = findTier(tierId)!
  const [qty, setQty] = useState(tier.min ?? 1)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [company, setCompany] = useState('')
  const [promoInput, setPromoInput] = useState('')
  const [promo, setPromo] = useState<{ code: string; label: string } | null>(null)
  const [promoState, setPromoState] = useState<'idle' | 'loading'>('idle')
  const [promoError, setPromoError] = useState('')
  const [card, setCard] = useState('')
  const [exp, setExp] = useState('')
  const [cvc, setCvc] = useState('')
  const [cardName, setCardName] = useState('')
  const [errors, setErrors] = useState<FieldErrors & CardErrors>({})
  const [formError, setFormError] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const headingRef = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    if (tier.min && qty < tier.min) setQty(tier.min)
  }, [tier, qty])
  const firstStep = useRef(true)
  useEffect(() => {
    if (firstStep.current) {
      firstStep.current = false
      return
    }
    headingRef.current?.focus()
  }, [step])

  const price = useMemo(() => priceOrder(tierId, qty, promo?.code), [tierId, qty, promo])

  const applyPromo = async () => {
    if (!promoInput.trim()) return setPromoError('Enter a code first.')
    setPromoState('loading')
    setPromoError('')
    const res = await postJson<{ code: string; label: string }>('/api/promo', { code: promoInput })
    setPromoState('idle')
    if (!res.ok) return setPromoError(res.error)
    setPromo({ code: res.data.code, label: res.data.label })
    setPromoInput('')
  }

  const next = () => {
    setFormError('')
    if (step === 0) {
      if (tier.min && qty < tier.min) return setErrors({ qty: `${tier.name} needs at least ${tier.min} tickets.` })
      setErrors({})
      return setStep(1)
    }
    if (step === 1) {
      const e: FieldErrors = {}
      if (name.trim().length < 2) e.name = 'Enter the ticket holder’s full name.'
      if (!EMAIL_RE.test(email.trim())) e.email = 'Enter a valid email address.'
      setErrors(e)
      if (Object.keys(e).length) return
      return setStep(2)
    }
  }

  const pay = async (ev: React.FormEvent) => {
    ev.preventDefault()
    if (step < 2) return next()
    setFormError('')
    const ce = validateCard(card, exp, cvc, cardName)
    setErrors(ce)
    if (Object.keys(ce).length) return
    const digits = card.replace(/\D/g, '')
    setSubmitting(true)
    // Card details stay in the browser; the demo declines one test number.
    await new Promise((r) => setTimeout(r, 700))
    if (digits === DECLINE_CARD) {
      setSubmitting(false)
      setErrors({ card: 'Card declined (demo decline number).' })
      return setFormError('Your card was declined. Try 4242 4242 4242 4242.')
    }
    const res = await postJson<{ ref: string; total: number; discount: number; fees: number }>('/api/orders', {
      tier: tierId,
      qty,
      name,
      email,
      company,
      promo: promo?.code,
    })
    setSubmitting(false)
    if (!res.ok) {
      setErrors(res.fields ?? {})
      setFormError(res.error)
      if (res.fields?.name || res.fields?.email) setStep(1)
      else if (res.fields?.qty || res.fields?.tier) setStep(0)
      return
    }
    addOrder({
      ref: res.data.ref,
      tier: tierId,
      qty,
      name: name.trim(),
      email: email.trim(),
      company: company.trim() || undefined,
      total: res.data.total,
      discount: res.data.discount,
      fees: res.data.fees,
      promo: promo?.code,
      last4: digits.slice(-4),
      createdAt: new Date().toISOString(),
    })
    navigate(`/orders/${res.data.ref}?new=1`)
  }

  return (
    <div className="grid-paper-orange min-h-[80svh] py-10 sm:py-14">
      <Container>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h1 className="display text-[clamp(2.8rem,6vw,4.6rem)]">Checkout</h1>
          <Stepper steps={STEPS} current={step} onSelect={(i) => setStep(i)} />
        </div>
        <form onSubmit={pay} noValidate className="mt-8 grid items-start gap-6 lg:grid-cols-[1fr_24rem]">
          <div className="rounded-[var(--radius-lg)] border-2 border-ink bg-paper p-5 sm:p-8">
            <h2 ref={headingRef} tabIndex={-1} className="display text-[2.2rem] focus:outline-none">
              {step + 1}. {STEPS[step]}
            </h2>
            {formError && (
              <p role="alert" className="mt-4 rounded-[var(--radius-sm)] border-2 border-danger bg-[#fff0f2] p-3 text-sm font-medium text-danger">
                {formError}
              </p>
            )}

            {step === 0 && (
              <div className="mt-6 grid gap-6">
                <fieldset>
                  <legend className="mb-3 text-sm font-semibold">Ticket type</legend>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {TIERS.map((t) => (
                      <label
                        key={t.id}
                        className={cx(
                          'relative flex cursor-pointer flex-col gap-1 rounded-[var(--radius-md)] border-2 p-4 transition-colors has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-cobalt',
                          tierId === t.id ? 'border-ink bg-lime' : 'border-ink/20 hover:border-ink',
                        )}
                      >
                        <input type="radio" name="tier" value={t.id} checked={tierId === t.id} onChange={() => setTierId(t.id)} className="sr-only" />
                        <span className="flex items-center justify-between gap-2">
                          <span className="font-bold">{t.name}</span>
                          <span className="display text-[1.6rem]">{money(t.price)}</span>
                        </span>
                        <span className="text-sm text-ink/75">{t.blurb}</span>
                      </label>
                    ))}
                  </div>
                </fieldset>
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <p className="text-sm font-semibold">How many?</p>
                    <p className="text-sm text-muted">{tier.min ? `At least ${tier.min} for the team rate.` : `Up to ${MAX_QTY} per order.`}</p>
                  </div>
                  <Quantity label="Number of tickets" value={qty} onChange={setQty} min={tier.min ?? 1} max={Math.min(MAX_QTY, tier.left)} />
                </div>
                {errors.qty && <p className="text-sm font-medium text-danger">{errors.qty}</p>}
              </div>
            )}

            {step === 1 && (
              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <Input
                  label="Full name"
                  autoComplete="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  error={errors.name}
                  className="sm:col-span-2"
                />
                <div className="sm:col-span-2">
                  <Input
                    label="Email"
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    error={errors.email}
                    hint="Tickets and receipts go here."
                  />
                </div>
                <div className="sm:col-span-2">
                  <Input
                    label="Company"
                    optional
                    autoComplete="organization"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    hint="Printed on your badge."
                  />
                </div>
                {qty > 1 && (
                  <p className="text-sm text-muted sm:col-span-2">
                    You can name the other {qty - 1} attendees from your confirmation page any time before the event.
                  </p>
                )}
              </div>
            )}

            {step === 2 && (
              <div className="mt-6 grid gap-5">
                <p className="flex items-start gap-2 rounded-[var(--radius-sm)] bg-pink-soft p-3 text-sm">
                  <Lock aria-hidden className="mt-0.5 size-4 shrink-0" />
                  {CHECKOUT.demoNote}
                </p>
                <Input
                  label="Card number"
                  inputMode="numeric"
                  autoComplete="cc-number"
                  placeholder="1234 1234 1234 1234"
                  value={card}
                  maxLength={23}
                  onChange={(e) =>
                    setCard(
                      e.target.value
                        .replace(/\D/g, '')
                        .slice(0, 19)
                        .replace(/(.{4})/g, '$1 ')
                        .trim(),
                    )
                  }
                  error={errors.card}
                />
                <div className="grid grid-cols-2 gap-4">
                  <Input
                    label="Expiry"
                    inputMode="numeric"
                    autoComplete="cc-exp"
                    placeholder="MM / YY"
                    value={exp}
                    onChange={(e) => {
                      const d = e.target.value.replace(/\D/g, '').slice(0, 4)
                      setExp(d.length > 2 ? `${d.slice(0, 2)} / ${d.slice(2)}` : d)
                    }}
                    error={errors.exp}
                  />
                  <Input
                    label="CVC"
                    inputMode="numeric"
                    autoComplete="cc-csc"
                    placeholder="123"
                    value={cvc}
                    onChange={(e) => setCvc(e.target.value.replace(/\D/g, '').slice(0, 4))}
                    error={errors.cvc}
                  />
                </div>
                <Input label="Name on card" autoComplete="cc-name" value={cardName} onChange={(e) => setCardName(e.target.value)} error={errors.cardName} />
              </div>
            )}

            <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t-2 border-ink/10 pt-6">
              {step > 0 ? (
                <Button variant="outline" icon={<ArrowLeft className="size-4" />} onClick={() => setStep(step - 1)} disabled={submitting}>
                  Back
                </Button>
              ) : (
                <span />
              )}
              <Button type="submit" size="lg" chevrons={!submitting} loading={submitting} icon={step === 2 ? <CreditCard className="size-4" /> : undefined}>
                {step < 2 ? 'Continue' : submitting ? 'Processing…' : `Pay ${money(price.total)}`}
              </Button>
            </div>
          </div>

          <aside aria-label="Order summary" className="on-dark rounded-[var(--radius-lg)] bg-forest p-6 text-paper lg:sticky lg:top-28">
            <h2 className="display text-[2rem] text-lime">Your order</h2>
            <p className="mt-1 font-mono text-xs text-on-dark-muted">
              {SITE.edition} · {SITE.dates}
            </p>
            <dl className="mt-5 grid gap-3 text-sm">
              <div className="flex justify-between gap-4">
                <dt>
                  {qty} × {tier.name}
                </dt>
                <dd className="font-semibold tabular-nums">{money(price.subtotal)}</dd>
              </div>
              {promo && (
                <div className="flex justify-between gap-4 text-lime">
                  <dt className="flex items-center gap-2">
                    {promo.label}
                    <button
                      type="button"
                      onClick={() => setPromo(null)}
                      aria-label={`Remove code ${promo.code}`}
                      className="grid size-10 place-items-center rounded-full hover:bg-paper/10"
                    >
                      <X aria-hidden className="size-4" />
                    </button>
                  </dt>
                  <dd className="font-semibold tabular-nums">−{money(price.discount)}</dd>
                </div>
              )}
              <div className="flex justify-between gap-4 text-on-dark-muted">
                <dt>Booking fee (3%)</dt>
                <dd className="tabular-nums">{money(price.fees)}</dd>
              </div>
              <div className="mt-2 flex items-baseline justify-between gap-4 border-t border-dashed border-paper/40 pt-4">
                <dt className="font-semibold">Total</dt>
                <dd className="display text-[2.6rem] tabular-nums">{money(price.total)}</dd>
              </div>
            </dl>
            {!promo && (
              <div className="mt-5">
                <label htmlFor="promo" className="flex items-center gap-2 text-sm font-semibold">
                  <TagIcon aria-hidden className="size-4" /> Promo code
                </label>
                <div className="mt-2 flex gap-2">
                  <input
                    id="promo"
                    value={promoInput}
                    onChange={(e) => setPromoInput(e.target.value.toUpperCase())}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault()
                        applyPromo()
                      }
                    }}
                    placeholder="EARLYBIRD"
                    aria-invalid={promoError ? true : undefined}
                    aria-describedby={promoError ? 'promo-err' : undefined}
                    className="h-11 min-w-0 flex-1 rounded-full border-2 border-paper/30 bg-transparent px-4 font-mono text-sm text-paper uppercase placeholder:text-on-dark-muted focus:border-lime focus:outline-none aria-invalid:border-[#ff8a9b]"
                  />
                  <Button variant="pink" onClick={applyPromo} loading={promoState === 'loading'}>
                    Apply
                  </Button>
                </div>
                {promoError && (
                  <p id="promo-err" className="mt-2 text-sm font-medium text-[#ff9aa9]">
                    {promoError}
                  </p>
                )}
              </div>
            )}
            <div className="mt-5 flex flex-wrap gap-2">
              <Tag tone="lime">Refundable to 1 May</Tag>
              <Tag tone="pink">Free name changes</Tag>
            </div>
          </aside>
        </form>
      </Container>
    </div>
  )
}

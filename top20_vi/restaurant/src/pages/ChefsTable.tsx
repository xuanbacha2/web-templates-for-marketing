import { useMemo } from 'react'

import { Button, ButtonLink } from '../components/Button'
import { Fact, Notice, PageHeader, Photo, Stepper } from '../components/Display'
import { SelectField, TextArea, TextField } from '../components/Field'
import { CHEFS_TABLE, PAIRINGS, PHOTOS } from '../content'
import { cx } from '../lib/cx'
import { money, shortDate } from '../lib/format'
import { useStore } from '../lib/store'
import { useDocumentTitle } from '../lib/useDocumentTitle'
import { useForm } from '../lib/useForm'
import { chefsTableNights } from '../shared/availability'
import { todayISO, validateChefsTable } from '../shared/validation'

type Values = { date: string; seats: number; pairing: string; name: string; email: string; phone: string; notes: string }

export function ChefsTable() {
  useDocumentTitle(CHEFS_TABLE.title)
  const { addPlan } = useStore()
  const nights = useMemo(() => chefsTableNights(todayISO()), [])
  const first = nights.find((n) => n.seatsLeft > 0)
  const form = useForm<Values, { reference: string }>(
    { date: first?.date ?? '', seats: 2, pairing: 'classic', name: '', email: '', phone: '', notes: '' },
    '/api/chefs-table',
    validateChefsTable,
  )
  const night = nights.find((n) => n.date === form.values.date)
  const left = night?.seatsLeft ?? 0
  const pairing = PAIRINGS.find((p) => p.id === form.values.pairing) ?? PAIRINGS[0]

  const pickNight = (date: string) => {
    const n = nights.find((x) => x.date === date)!
    form.set('date', date)
    if (form.values.seats > n.seatsLeft) form.set('seats', Math.max(1, n.seatsLeft))
  }

  return (
    <>
      <PageHeader title={CHEFS_TABLE.title} intro={CHEFS_TABLE.intro} />
      <div className="container-page">
        <Photo src={PHOTOS.chefsTable} alt="Quầy bếp trưởng 8 ghế bọc da hướng thẳng về khu bếp than hoa mở" loading="eager" className="aspect-[4/3] md:aspect-[2.3]" />
        <dl className="mt-6 grid grid-cols-2 gap-5 md:grid-cols-4">
          {CHEFS_TABLE.facts.map((f) => (
            <Fact key={f.label} label={f.label}>
              {f.value}
            </Fact>
          ))}
        </dl>
      </div>

      <section aria-labelledby="book-h" className="container-page mt-16 grid gap-8 md:mt-24 md:grid-cols-12 md:gap-5">
        <div className="md:col-span-4">
          <h2 id="book-h" className="caps text-headline">
            {CHEFS_TABLE.pick}
          </h2>
          <p className="mt-2 max-w-sm text-[0.9375rem] text-ink-2">{CHEFS_TABLE.policy}</p>
        </div>
        <div className="md:col-span-8">
          {form.status === 'success' && form.result ? (
            <div className="space-y-5">
              <Notice tone="success" title={CHEFS_TABLE.success}>
                {CHEFS_TABLE.successBody(form.result.reference)}
              </Notice>
              <div className="flex flex-wrap gap-3">
                <ButtonLink to="/reserve#plans">Xem lịch đặt của bạn</ButtonLink>
                <Button variant="ghost" onClick={() => form.reset()}>
                  Đặt thêm buổi khác
                </Button>
              </div>
            </div>
          ) : (
            <form
              noValidate
              className="space-y-6"
              onSubmit={async (e) => {
                e.preventDefault()
                const res = await form.submit()
                if (res)
                  addPlan({
                    reference: res.reference,
                    kind: 'chefs-table',
                    title: CHEFS_TABLE.title,
                    date: form.values.date,
                    time: CHEFS_TABLE.time,
                    party: form.values.seats,
                    name: form.values.name,
                    email: form.values.email,
                    detail: pairing.label,
                    createdAt: Date.now(),
                    status: 'requested',
                  })
              }}
            >
              <div data-field="date">
                <div role="radiogroup" aria-label={CHEFS_TABLE.pick} className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                  {nights.map((n) => {
                    const checked = n.date === form.values.date
                    return (
                      <button
                        key={n.date}
                        type="button"
                        role="radio"
                        aria-checked={checked}
                        disabled={n.seatsLeft === 0}
                        onClick={() => pickNight(n.date)}
                        className={cx(
                          'flex min-h-16 flex-col items-start justify-center rounded-[var(--radius-sm)] border px-4 py-2 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rust disabled:cursor-not-allowed disabled:opacity-55',
                          checked ? 'border-rust bg-rust text-cream' : 'border-line-strong bg-paper hover:border-ink',
                        )}
                      >
                        <span className="text-[0.9375rem] font-semibold">{shortDate(n.date)}</span>
                        <span className={cx('text-[0.8125rem]', checked ? 'text-cream/85' : 'text-muted', n.seatsLeft === 0 && 'line-through')}>
                          {CHEFS_TABLE.seatsLeft(n.seatsLeft)}
                        </span>
                      </button>
                    )
                  })}
                </div>
                {form.errors.date && <p className="mt-2 text-[0.8125rem] font-medium text-danger">{form.errors.date}</p>}
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div data-field="seats" className="flex flex-col gap-1.5">
                  <p className="text-sm font-medium">{CHEFS_TABLE.seatsLabel}</p>
                  <Stepper label={CHEFS_TABLE.seatsLabel} value={form.values.seats} min={1} max={Math.max(1, left)} onChange={(v) => form.set('seats', v)} />
                  {form.errors.seats && <p className="text-[0.8125rem] font-medium text-danger">{form.errors.seats}</p>}
                </div>
                <SelectField
                  label="Ghép rượu vang / trà"
                  name="pairing"
                  value={form.values.pairing}
                  error={form.errors.pairing}
                  onChange={(e) => form.set('pairing', e.target.value)}
                  options={PAIRINGS.map((p) => ({ value: p.id, label: p.price ? `${p.label}, +${money(p.price)}` : p.label }))}
                />
                <TextField label="Họ và tên" name="name" autoComplete="name" value={form.values.name} error={form.errors.name} onChange={(e) => form.set('name', e.target.value)} />
                <TextField label="Email" name="email" type="email" autoComplete="email" value={form.values.email} error={form.errors.email} onChange={(e) => form.set('email', e.target.value)} />
                <TextField label="Số điện thoại" name="phone" type="tel" autoComplete="tel" value={form.values.phone} error={form.errors.phone} onChange={(e) => form.set('phone', e.target.value)} />
              </div>
              <TextArea label="Dị ứng thực phẩm và ghi chú" name="notes" value={form.values.notes} error={form.errors.notes} hint="Quầy bếp nấu chung một thực đơn theo ngày, hãy báo sớm để bếp điều chỉnh." onChange={(e) => form.set('notes', e.target.value)} />
              {form.status === 'error' && form.message && <Notice tone="error">{form.message}</Notice>}
              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-line pt-5">
                <p className="text-sm text-ink-2">
                  Tạm tính{' '}
                  <span className="font-semibold text-ink tabular-nums">{money((CHEFS_TABLE.price + pairing.price) * form.values.seats)}</span> chưa gồm thuế và phí phục vụ
                </p>
                <Button type="submit" size="lg" loading={form.status === 'submitting'} disabled={!first}>
                  {CHEFS_TABLE.request}
                </Button>
              </div>
            </form>
          )}
        </div>
      </section>
    </>
  )
}

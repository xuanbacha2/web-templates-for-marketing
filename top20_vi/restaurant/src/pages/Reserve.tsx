import { CalendarDays } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router'

import { Button } from '../components/Button'
import { Segmented } from '../components/Chip'
import { EmptyState, Notice, PageHeader, Tag } from '../components/Display'
import { Checkbox, SelectField, TextArea, TextField } from '../components/Field'
import { Modal, useToast } from '../components/Overlay'
import { BRAND, HOURS, RESERVE } from '../content'
import { ApiError, getJSON } from '../lib/api'
import { cx } from '../lib/cx'
import { longDate, nowMinutes, time12 } from '../lib/format'
import { useStore, type Plan } from '../lib/store'
import { useDocumentTitle } from '../lib/useDocumentTitle'
import { useForm } from '../lib/useForm'
import type { DayBook } from '../shared/availability'
import { addDaysISO, BOOKING_WINDOW_DAYS, MAX_PARTY, todayISO, validateReservation, weekday } from '../shared/validation'

type Values = {
  date: string
  party: number
  time: string
  menu: string
  seating: string
  occasion: string
  name: string
  email: string
  phone: string
  notes: string
  policy: boolean
}

function nextOpenDay(from: string) {
  for (let i = 0; i < 7; i++) {
    const d = addDaysISO(from, i)
    if (HOURS[weekday(d)]) return d
  }
  return from
}

type Book = { state: 'idle' } | { state: 'loading' } | { state: 'error'; message: string } | { state: 'ready'; book: DayBook }

function useBook(date: string, party: number) {
  const [book, setBook] = useState<Book>({ state: 'idle' })
  useEffect(() => {
    if (!date) return setBook({ state: 'idle' })
    const ctrl = new AbortController()
    setBook({ state: 'loading' })
    const after = date === todayISO() ? `&after=${nowMinutes()}` : ''
    // A short debounce while a date is being typed; the abort covers late replies.
    const timer = window.setTimeout(() => {
      getJSON<DayBook>(`/api/availability?date=${date}&party=${party}${after}`, ctrl.signal)
        .then((b) => setBook({ state: 'ready', book: b }))
        .catch((e: unknown) => {
          if ((e as Error).name === 'AbortError') return
          const err = e instanceof ApiError ? e : null
          setBook({ state: 'error', message: err ? (Object.values(err.errors)[0] ?? err.message) : 'Không tải được khung giờ trống.' })
        })
    }, 150)
    return () => {
      window.clearTimeout(timer)
      ctrl.abort()
    }
  }, [date, party])
  return book
}

function PlanRow({ plan, onCancel }: { plan: Plan; onCancel: () => void }) {
  const past = plan.date < todayISO()
  const kind = plan.kind === 'table' ? 'Bàn ăn' : plan.kind === 'chefs-table' ? 'Quầy bếp trưởng' : 'Sự kiện'
  return (
    <li className={cx('grid gap-3 border-b border-line py-4 sm:grid-cols-[1fr_auto] sm:items-center', (past || plan.status === 'cancelled') && 'text-muted')}>
      <div>
        <div className="flex flex-wrap items-center gap-2">
          <p className="font-semibold text-ink">{plan.title}</p>
          <Tag tone={plan.status === 'cancelled' ? 'line' : plan.status === 'requested' ? 'amber' : 'rust'}>
            {plan.status === 'cancelled' ? RESERVE.cancelled : plan.status === 'requested' ? 'Chờ xác nhận' : past ? RESERVE.past : 'Đã xác nhận'}
          </Tag>
          <span className="text-xs text-muted">{kind}</span>
        </div>
        <p className="mt-1 text-sm text-ink-2">
          {longDate(plan.date)} lúc {time12(plan.time)}, {plan.party} khách
          {plan.detail ? `, ${plan.detail}` : ''}
        </p>
        <p className="text-xs text-muted">Mã tham chiếu {plan.reference}</p>
      </div>
      {plan.status !== 'cancelled' && !past && (
        <Button variant="ghost" size="sm" onClick={onCancel} className="justify-self-start">
          {RESERVE.cancel}
          <span className="sr-only">: {plan.title}, {longDate(plan.date)}</span>
        </Button>
      )}
    </li>
  )
}

export function Reserve() {
  useDocumentTitle(RESERVE.title)
  const [params] = useSearchParams()
  const { plans, addPlan, cancelPlan } = useStore()
  const toast = useToast()
  const today = todayISO()
  const initialMenu = RESERVE.menus.some((m) => m.value === params.get('menu')) ? params.get('menu')! : 'a-la-carte'
  const initialParty = Math.min(MAX_PARTY, Math.max(1, Number(params.get('party')) || 2))
  const form = useForm<Values, { reference: string }>(
    { date: nextOpenDay(today), party: initialParty, time: '', menu: initialMenu, seating: 'dining', occasion: '', name: '', email: '', phone: '', notes: '', policy: false },
    '/api/reservations',
    (v) => validateReservation(v, today),
  )
  const book = useBook(form.values.date, form.values.party)
  const [cancelling, setCancelling] = useState<Plan | null>(null)

  // Drop a chosen time that the newly loaded book doesn't offer.
  useEffect(() => {
    if (book.state === 'ready' && form.values.time && !(book.book.status === 'open' && book.book.slots.some((s) => s.time === form.values.time && s.available))) form.set('time', '')
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [book])

  const sorted = useMemo(() => [...plans].sort((a, b) => (a.status === 'cancelled' ? 1 : 0) - (b.status === 'cancelled' ? 1 : 0) || a.date.localeCompare(b.date)), [plans])
  const menuLabel = RESERVE.menus.find((m) => m.value === form.values.menu)?.label ?? ''

  return (
    <>
      <PageHeader title={RESERVE.title} intro={RESERVE.intro} />
      <div className="container-page grid gap-12 lg:grid-cols-12 lg:gap-5">
        <section aria-label="Biểu mẫu đặt bàn" className="lg:col-span-7">
          {form.status === 'success' && form.result ? (
            <div className="space-y-5">
              <Notice tone="success" title={RESERVE.success}>
                {RESERVE.successBody(form.result.reference)}
              </Notice>
              <p className="text-[0.9375rem] text-ink-2">
                {longDate(form.values.date)} lúc {time12(form.values.time)}, {form.values.party} khách, {menuLabel}.
              </p>
              <Button variant="outline" onClick={() => form.reset({ ...form.values, time: '', notes: '', policy: false })}>
                Đặt thêm bàn khác
              </Button>
            </div>
          ) : (
            <form
              noValidate
              className="space-y-7"
              onSubmit={async (e) => {
                e.preventDefault()
                const res = await form.submit()
                if (res)
                  addPlan({
                    reference: res.reference,
                    kind: 'table',
                    title: menuLabel.split(' — ')[0],
                    date: form.values.date,
                    time: form.values.time,
                    party: form.values.party,
                    name: form.values.name,
                    email: form.values.email,
                    detail: RESERVE.seatings.find((s) => s.value === form.values.seating)?.label.toLowerCase(),
                    createdAt: Date.now(),
                    status: 'confirmed',
                  })
              }}
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <TextField
                  label={RESERVE.date}
                  name="date"
                  type="date"
                  min={today}
                  max={addDaysISO(today, BOOKING_WINDOW_DAYS)}
                  value={form.values.date}
                  error={form.errors.date}
                  onChange={(e) => form.set('date', e.target.value)}
                />
                <div data-field="party" className="flex flex-col gap-1.5">
                  <p className="text-sm font-medium">
                    {RESERVE.party}
                  </p>
                  <Segmented
                    label={RESERVE.party}
                    name="party"
                    value={String(form.values.party)}
                    options={Array.from({ length: MAX_PARTY }, (_, i) => ({ value: String(i + 1), label: String(i + 1) }))}
                    onChange={(v) => form.set('party', Number(v))}
                    className="gap-1.5"
                  />
                  {form.errors.party && <p className="text-[0.8125rem] font-medium text-danger">{form.errors.party}</p>}
                </div>
              </div>

              <div data-field="time" className="space-y-2">
                <p className="text-sm font-medium">{RESERVE.time}</p>
                {book.state === 'loading' || book.state === 'idle' ? (
                  <div role="status" aria-label={RESERVE.loadingTimes} className="flex flex-wrap gap-2">
                    {Array.from({ length: 8 }, (_, i) => (
                      <span key={i} className="skeleton h-11 w-20 rounded-[var(--radius-sm)]" />
                    ))}
                  </div>
                ) : book.state === 'error' ? (
                  <Notice tone="error">{book.message}</Notice>
                ) : book.book.status !== 'open' ? (
                  <Notice tone="info">
                    {book.book.status === 'closed' ? RESERVE.closed : RESERVE.full}
                  </Notice>
                ) : (
                  <Segmented
                    label={RESERVE.time}
                    name="time"
                    value={form.values.time}
                    options={book.book.slots.map((s) => ({ value: s.time, label: time12(s.time), disabled: !s.available }))}
                    onChange={(v) => form.set('time', v)}
                  />
                )}
                {form.errors.time && <p className="text-[0.8125rem] font-medium text-danger">{form.errors.time}</p>}
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <SelectField label={RESERVE.menu} name="menu" value={form.values.menu} error={form.errors.menu} options={RESERVE.menus} onChange={(e) => form.set('menu', e.target.value)} />
                <SelectField label={RESERVE.occasion} name="occasion" value={form.values.occasion} error={form.errors.occasion} options={RESERVE.occasions} onChange={(e) => form.set('occasion', e.target.value)} />
              </div>
              <div data-field="seating" className="space-y-2">
                <p className="text-sm font-medium">{RESERVE.seating}</p>
                <Segmented label={RESERVE.seating} name="seating" value={form.values.seating} options={RESERVE.seatings} onChange={(v) => form.set('seating', v)} />
              </div>
              <div className="grid gap-5 sm:grid-cols-2">
                <TextField label={RESERVE.name} name="name" autoComplete="name" value={form.values.name} error={form.errors.name} onChange={(e) => form.set('name', e.target.value)} />
                <TextField label={RESERVE.phone} name="phone" type="tel" autoComplete="tel" value={form.values.phone} error={form.errors.phone} onChange={(e) => form.set('phone', e.target.value)} />
                <TextField label={RESERVE.email} name="email" type="email" autoComplete="email" value={form.values.email} error={form.errors.email} onChange={(e) => form.set('email', e.target.value)} className="sm:col-span-2" />
              </div>
              <TextArea label={RESERVE.notes} name="notes" value={form.values.notes} error={form.errors.notes} onChange={(e) => form.set('notes', e.target.value)} />
              <Checkbox name="policy" label={RESERVE.policy} checked={form.values.policy} error={form.errors.policy} onChange={(v) => form.set('policy', v)} />
              {form.status === 'error' && form.message && <Notice tone="error">{form.message}</Notice>}
              <Button type="submit" size="lg" loading={form.status === 'submitting'}>
                {RESERVE.submit}
              </Button>
            </form>
          )}
        </section>

        <aside className="space-y-5 lg:col-span-4 lg:col-start-9">
          <div className="bg-paper p-6">
            <h2 className="caps text-lg">Lưu ý trước khi đến</h2>
            <ul className="mt-3 space-y-2 text-sm text-ink-2">
              <li>{BRAND.hoursNote}</li>
              <li>Nhóm từ 7 khách trở lên hoặc đặt tiệc riêng tối đa 40 chỗ, vui lòng gửi email về {BRAND.email}.</li>
              <li>Mỗi tối quán vẫn giữ vài ghế tại quầy rượu cho khách ghé trực tiếp.</li>
            </ul>
          </div>
        </aside>
      </div>

      <section id="plans" aria-labelledby="plans-h" className="container-page mt-20 md:mt-28">
        <div className="grid gap-3 md:grid-cols-2 md:gap-5">
          <h2 id="plans-h" className="caps text-headline">
            {RESERVE.plans}
          </h2>
          <p className="text-[0.9375rem] text-ink-2">{RESERVE.plansIntro}</p>
        </div>
        {sorted.length === 0 ? (
          <div className="mt-6">
            <EmptyState title="Chưa có lịch đặt nào">{RESERVE.plansEmpty}</EmptyState>
          </div>
        ) : (
          <ul className="mt-6 border-t border-line">
            {sorted.map((p) => (
              <PlanRow key={p.reference} plan={p} onCancel={() => setCancelling(p)} />
            ))}
          </ul>
        )}
      </section>

      <Modal open={!!cancelling} onClose={() => setCancelling(null)} title={RESERVE.cancelTitle} description={cancelling ? `${cancelling.title}, ${longDate(cancelling.date)} lúc ${time12(cancelling.time)}` : undefined}>
        <p className="text-[0.9375rem] text-ink-2">{RESERVE.cancelBody}</p>
        <div className="mt-6 flex flex-wrap justify-end gap-3">
          <Button variant="ghost" onClick={() => setCancelling(null)} data-autofocus>
            {RESERVE.keep}
          </Button>
          <Button
            onClick={() => {
              if (cancelling) cancelPlan(cancelling.reference)
              toast(
                <span className="inline-flex items-center gap-2">
                  <CalendarDays aria-hidden className="size-4" />
                  Đã hủy mã đặt {cancelling?.reference}
                </span>,
              )
              setCancelling(null)
            }}
          >
            {RESERVE.confirmCancel}
          </Button>
        </div>
      </Modal>
    </>
  )
}

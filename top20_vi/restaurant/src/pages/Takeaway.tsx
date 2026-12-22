import { ShoppingBag, X } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'

import { Button, IconButton } from '../components/Button'
import { EmptyState, Notice, PageHeader, Photo, Stepper } from '../components/Display'
import { SelectField, TextArea, TextField } from '../components/Field'
import { Drawer } from '../components/Overlay'
import { ALL_DISHES, MENU, PHOTOS, TAKEAWAY } from '../content'
import { longDate, money, nowMinutes, shortDate, time12 } from '../lib/format'
import { useStore } from '../lib/store'
import { useDocumentTitle } from '../lib/useDocumentTitle'
import { useForm } from '../lib/useForm'
import { pickupDays, pickupSlots } from '../shared/availability'
import { bagTotal, todayISO, validateTakeaway, type BagLine } from '../shared/validation'
import { DishRow } from './Menu'

type Values = { items: BagLine[]; day: string; time: string; name: string; phone: string; email: string; notes: string }
type Result = { reference: string; total: number }

function useSlots() {
  const today = todayISO()
  const now = nowMinutes()
  return useMemo(
    () =>
      pickupDays(today, 4)
        .map((d) => ({ day: d, times: pickupSlots(d, today, now) }))
        .filter((d) => d.times.length)
        .slice(0, 3),
    // Recomputed when the page mounts; a long-open tab is re-checked by the Worker.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [today],
  )
}

function Bag({ onDone }: { onDone?: () => void }) {
  const { bag, setQty, clearBag, addOrder } = useStore()
  const slots = useSlots()
  const today = todayISO()
  const form = useForm<Values, Result>(
    { items: [], day: slots[0]?.day ?? '', time: slots[0]?.times[0] ?? '', name: '', phone: '', email: '', notes: '' },
    '/api/takeaway-orders',
    (v) => validateTakeaway(v, today),
  )
  const times = slots.find((s) => s.day === form.values.day)?.times ?? []
  const subtotal = bagTotal(bag)

  if (form.status === 'success' && form.result) {
    const when = `${form.values.day === today ? 'hôm nay' : longDate(form.values.day)} lúc ${time12(form.values.time)}`
    return (
      <div className="space-y-4">
        <Notice tone="success" title={TAKEAWAY.success}>
          {TAKEAWAY.successBody(form.result.reference, when)} Tổng cộng {money(form.result.total)}.
        </Notice>
        <Button
          variant="outline"
          onClick={() => {
            form.reset({ ...form.values, items: [], notes: '' })
            onDone?.()
          }}
        >
          {TAKEAWAY.another}
        </Button>
      </div>
    )
  }

  return (
    <div>
      <h2 className="caps text-lg">
        {TAKEAWAY.bagTitle} <span className="text-sm text-muted tabular-nums">({bag.reduce((n, l) => n + l.qty, 0)})</span>
      </h2>
      {bag.length === 0 ? (
        <p data-field="items" className="mt-3 text-sm text-ink-2">
          {TAKEAWAY.bagEmpty}
        </p>
      ) : (
        <ul data-field="items" className="mt-3 divide-y divide-line border-y border-line">
          {bag.map((l) => {
            const d = ALL_DISHES.find((x) => x.id === l.id)!
            return (
              <li key={l.id} className="flex items-center justify-between gap-3 py-3">
                <span className="min-w-0 text-sm">
                  <span className="block font-semibold">{d.name}</span>
                  <span className="text-muted tabular-nums">{money(d.price * l.qty)}</span>
                </span>
                <Stepper label={d.name} value={l.qty} onChange={(v) => setQty(l.id, v)} />
              </li>
            )
          })}
        </ul>
      )}
      {form.errors.items && <p className="mt-2 text-[0.8125rem] font-medium text-danger">{form.errors.items}</p>}
      <div className="mt-4 flex items-center justify-between text-[0.9375rem]">
        <span>{TAKEAWAY.subtotal}</span>
        <span className="font-semibold tabular-nums">{money(subtotal)}</span>
      </div>

      <form
        noValidate
        className="mt-6 space-y-4 border-t border-line pt-6"
        onSubmit={async (e) => {
          e.preventDefault()
          const res = await form.submit({ items: bag })
          if (res) {
            addOrder({ reference: res.reference, day: form.values.day, time: form.values.time, total: res.total, count: bag.reduce((n, l) => n + l.qty, 0), createdAt: Date.now() })
            clearBag()
          }
        }}
      >
        <h3 className="text-sm font-semibold">{TAKEAWAY.checkout}</h3>
        <div className="grid grid-cols-2 gap-3">
          <SelectField
            label={TAKEAWAY.pickupDay}
            name="day"
            value={form.values.day}
            error={form.errors.day}
            options={slots.map((s) => ({ value: s.day, label: s.day === today ? 'Hôm nay' : shortDate(s.day) }))}
            onChange={(e) => {
              const next = slots.find((s) => s.day === e.target.value)
              form.setValues((v) => ({ ...v, day: e.target.value, time: next?.times[0] ?? '' }))
            }}
          />
          <SelectField
            label={TAKEAWAY.pickupTime}
            name="time"
            value={form.values.time}
            error={form.errors.time}
            options={times.map((t) => ({ value: t, label: time12(t) }))}
            onChange={(e) => form.set('time', e.target.value)}
          />
        </div>
        <TextField label={TAKEAWAY.name} name="name" autoComplete="name" value={form.values.name} error={form.errors.name} onChange={(e) => form.set('name', e.target.value)} />
        <TextField label={TAKEAWAY.phone} name="phone" type="tel" autoComplete="tel" value={form.values.phone} error={form.errors.phone} onChange={(e) => form.set('phone', e.target.value)} />
        <TextField label={TAKEAWAY.email} name="email" type="email" autoComplete="email" value={form.values.email} error={form.errors.email} onChange={(e) => form.set('email', e.target.value)} />
        <TextArea label={TAKEAWAY.notes} name="notes" hint={TAKEAWAY.notesHint} value={form.values.notes} error={form.errors.notes} onChange={(e) => form.set('notes', e.target.value)} className="[&_textarea]:min-h-20" />
        {form.status === 'error' && form.message && <Notice tone="error">{form.message}</Notice>}
        <Button type="submit" className="w-full" loading={form.status === 'submitting'}>
          {TAKEAWAY.place}
          {subtotal ? `, ${money(subtotal)}` : ''}
        </Button>
        <p className="text-xs text-muted">{TAKEAWAY.payNote}</p>
      </form>
    </div>
  )
}

export function Takeaway() {
  useDocumentTitle(TAKEAWAY.title)
  const { bagCount, bag, orders } = useStore()
  const [open, setOpen] = useState(false)
  const [wide, setWide] = useState(() => window.matchMedia('(min-width: 64rem)').matches)
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 64rem)')
    const on = () => {
      setWide(mq.matches)
      if (mq.matches) setOpen(false)
    }
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [])
  const sections = MENU.map((c) => ({ ...c, dishes: c.dishes.filter((d) => d.takeaway) })).filter((c) => c.dishes.length)

  return (
    <>
      <PageHeader title={TAKEAWAY.title} intro={TAKEAWAY.intro} />
      <div className="container-page grid gap-10 lg:grid-cols-12 lg:gap-5">
        <div className="min-w-0 lg:col-span-8">
          <Photo src={PHOTOS.takeaway} alt="Hộp cơm Việt mang về văn phòng và tiệc tại gia" loading="eager" className="aspect-[2.2]" />
          <nav aria-label={TAKEAWAY.categoriesLabel} className="scrollbar-none mt-6 flex gap-2 overflow-x-auto">
            {sections.map((c) => (
              <a key={c.id} href={`#ta-${c.id}`} className="round inline-flex h-10 shrink-0 items-center rounded-full border border-line-strong px-4 text-sm font-medium hover:border-ink">
                {c.title}
              </a>
            ))}
          </nav>
          {sections.map((c) => (
            <section key={c.id} id={`ta-${c.id}`} aria-labelledby={`ta-${c.id}-h`} className="mt-10">
              <h2 id={`ta-${c.id}-h`} className="caps text-xl">
                {c.title}
              </h2>
              <ul className="mt-2 border-t border-line">
                {c.dishes.map((d) => (
                  <DishRow key={d.id} dish={d} />
                ))}
              </ul>
            </section>
          ))}

          <section aria-labelledby="orders-h" className="mt-14">
            <h2 id="orders-h" className="caps text-lg">
              {TAKEAWAY.recent}
            </h2>
            {orders.length === 0 ? (
              <div className="mt-3">
                <EmptyState title="Chưa có đơn hàng nào">Đơn mang về đặt tại đây sẽ được lưu để bạn xem nhanh giờ nhận hoặc đặt lại.</EmptyState>
              </div>
            ) : (
              <ul className="mt-3 divide-y divide-line border-y border-line">
                {orders.map((o) => (
                  <li key={o.reference} className="flex flex-wrap items-center justify-between gap-2 py-3 text-sm">
                    <span className="font-semibold">{o.reference}</span>
                    <span className="text-ink-2">
                      {shortDate(o.day)} lúc {time12(o.time)}, {o.count} món
                    </span>
                    <span className="font-semibold tabular-nums">{money(o.total)}</span>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>

        {wide && (
          <aside aria-label={TAKEAWAY.bagTitle} className="lg:col-span-4">
            <div className="bg-paper p-6 lg:sticky lg:top-6">
              <Bag />
            </div>
          </aside>
        )}
      </div>

      {!wide && (
        <>
          <div className="sticky bottom-0 z-30 mt-10 border-t border-line bg-cream/95 py-3 backdrop-blur">
            <div className="container-page">
              <Button className="w-full" onClick={() => setOpen(true)} aria-haspopup="dialog">
                <ShoppingBag aria-hidden className="size-4" />
                {TAKEAWAY.bagTitle} ({bagCount}), {money(bagTotal(bag))}
              </Button>
            </div>
          </div>
          <Drawer open={open} onClose={() => setOpen(false)} label={TAKEAWAY.bagTitle}>
            <div className="-mt-1 mb-2 flex justify-end">
              <IconButton aria-label="Đóng giỏ mang về" onClick={() => setOpen(false)} className="-mr-2">
                <X className="size-5" />
              </IconButton>
            </div>
            <div className="-mx-5 flex-1 overflow-y-auto px-5 pb-6">
              <Bag />
            </div>
          </Drawer>
        </>
      )}
    </>
  )
}

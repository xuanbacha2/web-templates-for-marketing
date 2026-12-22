import { useEffect } from 'react'

import { EVENTS_COPY, type RestaurantEvent } from '../content'
import { longDate, money, time12 } from '../lib/format'
import { useStore } from '../lib/store'
import { useForm } from '../lib/useForm'
import { validateEventBooking } from '../shared/validation'
import { Button, ButtonLink } from './Button'
import { Notice, Stepper } from './Display'
import { TextField } from './Field'
import { Modal } from './Overlay'

type Result = { reference: string; total: number }

/** Seat booking for one event, in a modal. Saves the tickets to Your plans. */
export function EventBooking({ event, onClose }: { event: RestaurantEvent | null; onClose: () => void }) {
  const { addPlan } = useStore()
  const form = useForm<{ event: string; seats: number; name: string; email: string }, Result>(
    { event: '', seats: 2, name: '', email: '' },
    '/api/event-bookings',
    validateEventBooking,
  )
  const { reset } = form
  useEffect(() => {
    if (event) reset({ event: event.id, seats: Math.min(2, Math.max(1, event.seatsLeft)), name: '', email: '' })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [event?.id])

  return (
    <Modal open={!!event} onClose={onClose} title={event?.title ?? ''} description={event ? `${longDate(event.date)}, ${time12(event.time)}` : undefined}>
      {event && form.status === 'success' && form.result ? (
        <div className="space-y-5">
          <Notice tone="success" title={EVENTS_COPY.success}>
            {EVENTS_COPY.successBody(form.result.reference)}
          </Notice>
          <div className="flex flex-wrap gap-3">
            <ButtonLink to="/reserve#plans" onClick={onClose}>
              Xem lịch đặt của bạn
            </ButtonLink>
            <Button variant="ghost" onClick={onClose}>
              Đóng
            </Button>
          </div>
        </div>
      ) : event ? (
        <form
          noValidate
          className="space-y-5"
          onSubmit={async (e) => {
            e.preventDefault()
            const res = await form.submit()
            if (res)
              addPlan({
                reference: res.reference,
                kind: 'event',
                title: event.title,
                date: event.date,
                time: event.time,
                party: form.values.seats,
                name: form.values.name,
                email: form.values.email,
                detail: `${money(res.total)} thanh toán khi đến`,
                createdAt: Date.now(),
                status: 'confirmed',
              })
          }}
        >
          <p className="text-[0.9375rem] leading-relaxed text-ink-2">{event.summary}</p>
          {event.seatsLeft === 0 ? (
            <Notice tone="info" title={EVENTS_COPY.soldOut}>
              Nhắn cho bếp để đăng ký danh sách chờ.
            </Notice>
          ) : (
            <>
              <div data-field="seats" className="flex flex-wrap items-center justify-between gap-3 rounded-[var(--radius-md)] bg-paper p-4">
                <div>
                  <p className="text-sm font-semibold">{EVENTS_COPY.seatsLabel}</p>
                  <p className="text-[0.8125rem] text-muted">
                    {money(event.price)} {EVENTS_COPY.perSeat}, {EVENTS_COPY.seatsLeft(event.seatsLeft).toLowerCase()}
                  </p>
                </div>
                <Stepper label={EVENTS_COPY.seatsLabel} value={form.values.seats} min={1} max={Math.min(8, event.seatsLeft)} onChange={(v) => form.set('seats', v)} />
              </div>
              {form.errors.seats && <p className="-mt-3 text-[0.8125rem] font-medium text-danger">{form.errors.seats}</p>}
              <TextField label="Họ và tên" name="name" autoComplete="name" value={form.values.name} error={form.errors.name} onChange={(e) => form.set('name', e.target.value)} data-autofocus />
              <TextField label="Email" name="email" type="email" autoComplete="email" value={form.values.email} error={form.errors.email} onChange={(e) => form.set('email', e.target.value)} />
              {form.status === 'error' && form.message && !Object.keys(form.errors).length && <Notice tone="error">{form.message}</Notice>}
              <div className="flex items-center justify-between gap-4 border-t border-line pt-5">
                <p className="text-sm text-ink-2">
                  Tổng cộng <span className="font-semibold text-ink tabular-nums">{money(event.price * form.values.seats)}</span>
                </p>
                <Button type="submit" loading={form.status === 'submitting'}>
                  {EVENTS_COPY.confirm}
                </Button>
              </div>
            </>
          )}
        </form>
      ) : null}
    </Modal>
  )
}

/** Event card in the home rail: photo, quoted title, date. */
export function EventCard({ event, wide, onOpen }: { event: RestaurantEvent; wide?: boolean; onOpen: () => void }) {
  return (
    <article className={wide ? 'w-[82vw] shrink-0 sm:w-[46vw] lg:w-[calc(50%-10px)]' : 'w-[62vw] shrink-0 sm:w-[30vw] lg:w-[calc(25%-15px)]'}>
      <button type="button" onClick={onOpen} className="group/ev block w-full text-left focus-visible:outline-offset-4">
        <span className={`block overflow-hidden bg-sand ${wide ? 'aspect-square' : event.seatsLeft % 2 ? 'aspect-[4/5]' : 'aspect-[5/6]'}`}>
          <img
            src={event.photo}
            alt=""
            loading="lazy"
            draggable={false}
            className="size-full object-cover transition-transform duration-[var(--duration-slow)] ease-[var(--ease-out-soft)] group-hover/ev:scale-[1.03]"
          />
        </span>
        <span className="mt-3 block text-[0.9375rem] font-semibold text-ink">“{event.title}”</span>
        <span className="mt-0.5 flex flex-wrap gap-x-3 text-[0.8125rem] text-muted">
          <span>
            {longDate(event.date)}, {time12(event.time)}
          </span>
          <span className={event.seatsLeft === 0 ? 'text-rust' : undefined}>{EVENTS_COPY.seatsLeft(event.seatsLeft)}</span>
        </span>
      </button>
    </article>
  )
}

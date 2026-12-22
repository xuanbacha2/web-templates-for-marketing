import { CalendarPlus, Check, Ticket } from 'lucide-react'
import { Link, useParams, useSearchParams } from 'react-router'

import { Button, ButtonLink } from '../components/Button'
import { Container } from '../components/Container'
import { EmptyState } from '../components/EmptyState'
import { PageHeader } from '../components/PageHeader'
import { TicketCard } from '../components/TicketCard'
import { useToast } from '../components/Toast'
import { SITE } from '../content'
import { downloadIcs } from '../lib/download'
import { money } from '../lib/format'
import { useStore, type Order } from '../lib/store'
import { useDocumentTitle } from '../lib/useDocumentTitle'
import { findTier } from '../shared/tickets'
import { NotFound } from './NotFound'

/** A decorative, deterministic QR-style grid seeded by the booking reference. */
function Code({ seed }: { seed: string }) {
  let h = 2166136261
  for (const c of seed) h = Math.imul(h ^ c.charCodeAt(0), 16777619)
  const n = 21
  const cells: [number, number][] = []
  for (let y = 0; y < n; y++)
    for (let x = 0; x < n; x++) {
      const finder = (x < 7 && y < 7) || (x > n - 8 && y < 7) || (x < 7 && y > n - 8)
      if (finder) continue
      h = Math.imul(h ^ (x * 31 + y), 2654435761)
      if ((h >>> 28) & 1) cells.push([x, y])
    }
  const finder = (x: number, y: number) => (
    <g key={`${x}-${y}`}>
      <rect x={x} y={y} width="7" height="7" fill="currentColor" />
      <rect x={x + 1} y={y + 1} width="5" height="5" fill="#fff" />
      <rect x={x + 2} y={y + 2} width="3" height="3" fill="currentColor" />
    </g>
  )
  return (
    <svg viewBox={`-1 -1 ${n + 2} ${n + 2}`} className="w-full bg-paper text-ink" role="img" aria-label={`Entry code for booking ${seed}`}>
      {cells.map(([x, y]) => (
        <rect key={`${x}.${y}`} x={x} y={y} width="1" height="1" fill="currentColor" />
      ))}
      {finder(0, 0)}
      {finder(n - 7, 0)}
      {finder(0, n - 7)}
    </svg>
  )
}

function OrderTicket({ order }: { order: Order }) {
  const tier = findTier(order.tier)
  return (
    <TicketCard
      notch="bg-paper"
      main={
        <div>
          <p className="font-mono text-xs tracking-[0.08em] text-lime uppercase">Admit {order.qty}</p>
          <h2 className="display mt-2 text-[clamp(2.4rem,5vw,4rem)] text-paper">
            {SITE.edition} · {tier?.name}
          </h2>
          <dl className="mt-6 grid gap-4 text-sm sm:grid-cols-2">
            {[
              ['Booking', order.ref],
              ['Name', order.name],
              ['When', `${SITE.dates}, doors 08:00 ${SITE.timezone}`],
              ['Where', `${SITE.venue}, ${SITE.address}`],
              ['Paid', `${money(order.total)} · card ending ${order.last4}`],
              ['Email', order.email],
            ].map(([k, v]) => (
              <div key={k}>
                <dt className="font-mono text-xs text-on-dark-muted uppercase">{k}</dt>
                <dd className="mt-1 font-semibold break-words text-paper">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      }
      stub={
        <div className="mx-auto max-w-[220px]">
          <div className="bg-paper p-3">
            <Code seed={order.ref} />
          </div>
          <p className="mt-3 text-center font-mono text-sm font-bold text-paper">{order.ref}</p>
        </div>
      }
    />
  )
}

export function OrderPage() {
  const { ref = '' } = useParams()
  const [params] = useSearchParams()
  const { orders } = useStore()
  const toast = useToast()
  const order = orders.find((o) => o.ref === ref)
  useDocumentTitle(order ? `Booking ${order.ref}` : 'Booking not found')
  if (!order) return <NotFound what="booking" back={{ to: '/orders', label: 'My tickets' }} />
  const fresh = params.get('new') === '1'
  return (
    <>
      <PageHeader
        eyebrow={fresh ? 'Payment received (demo)' : 'Your booking'}
        title={fresh ? 'You’re in!' : 'Your ticket'}
        strap={`A confirmation is on its way to ${order.email}.`}
      />
      <Container className="py-12 sm:py-16">
        {fresh && (
          <p role="status" className="mb-8 flex items-center gap-3 rounded-[var(--radius-md)] border-2 border-ink bg-lime p-4 font-semibold">
            <Check aria-hidden className="size-5" /> Booking {order.ref} confirmed. See you in Brooklyn.
          </p>
        )}
        <OrderTicket order={order} />
        <div className="mt-8 flex flex-wrap gap-3">
          <Button
            icon={<CalendarPlus className="size-4" />}
            onClick={() => {
              downloadIcs(
                `assembly-27-${order.ref}.ics`,
                [
                  'BEGIN:VCALENDAR',
                  'VERSION:2.0',
                  'PRODID:-//Assembly//Tickets//EN',
                  'BEGIN:VEVENT',
                  `UID:${order.ref}@assembly.example`,
                  'DTSTART;VALUE=DATE:20270617',
                  'DTEND;VALUE=DATE:20270619',
                  'SUMMARY:Assembly 27',
                  `LOCATION:${SITE.address.replace(/,/g, ' ')}`,
                  'END:VEVENT',
                  'END:VCALENDAR',
                ].join('\r\n'),
              )
              toast('Calendar file downloaded')
            }}
          >
            Add to calendar
          </Button>
          <ButtonLink to="/agenda" variant="outline" chevrons>
            Plan your days
          </ButtonLink>
          <ButtonLink to="/venue" variant="outline">
            Getting there
          </ButtonLink>
        </div>
      </Container>
    </>
  )
}

export function Orders() {
  useDocumentTitle('My tickets')
  const { orders } = useStore()
  return (
    <>
      <PageHeader eyebrow="Saved in this browser" title="My tickets" />
      <Container className="py-12 sm:py-16">
        {orders.length === 0 ? (
          <EmptyState
            icon={<Ticket className="size-7" />}
            title="No tickets yet"
            action={
              <ButtonLink to="/tickets" chevrons>
                Get your ticket
              </ButtonLink>
            }
          >
            Bookings you make on this device show up here with their entry code.
          </EmptyState>
        ) : (
          <ul className="grid gap-4">
            {orders.map((o) => (
              <li key={o.ref}>
                <Link
                  to={`/orders/${o.ref}`}
                  className="flex flex-wrap items-center gap-4 rounded-[var(--radius-md)] border-2 border-ink bg-paper p-5 transition-shadow hover:shadow-[var(--shadow-pop-sm)]"
                >
                  <span className="grid size-12 place-items-center rounded-full bg-lime">
                    <Ticket aria-hidden className="size-5" />
                  </span>
                  <span>
                    <span className="block font-bold">
                      {o.qty} × {findTier(o.tier)?.name}
                    </span>
                    <span className="font-mono text-sm text-muted">
                      {o.ref} · {new Date(o.createdAt).toLocaleDateString('en-US', { dateStyle: 'medium' })}
                    </span>
                  </span>
                  <span className="display ml-auto text-[2rem]">{money(o.total)}</span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </Container>
    </>
  )
}

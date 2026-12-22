import { Inbox, RotateCcw } from 'lucide-react'
import { useEffect, useState, type ReactNode } from 'react'

import { CAREERS, EVENTS, LOCATIONS, MENU } from '../content'
import { ArrowLink, Button, IconButton, type ButtonVariant, type Force } from '../components/Button'
import { DishCard, EventCard, LocationCard, MenuRow, RoleRow } from '../components/Cards'
import { Chip, Segmented } from '../components/Chip'
import { CityMap } from '../components/CityMap'
import { Accordion, Badge, EmptyState, Meta, Notice, OpenDot, PageHeader, Skeleton, Stepper } from '../components/Display'
import { Checkbox, SelectField, TextArea, TextField } from '../components/Field'
import { NewsletterForm } from '../components/NewsletterForm'
import { Modal, useToast } from '../components/Overlay'
import { Spinner } from '../components/Spinner'
import { useDocumentTitle } from '../lib/useDocumentTitle'
import { GiftCardPreview } from './GiftCards'

const COLORS = [
  ['paper', 'Page background'],
  ['cream', 'Photo and card ground'],
  ['sand', 'Quiet fills'],
  ['line', 'Hairlines'],
  ['line-strong', 'Control borders'],
  ['ink', 'Text and primary'],
  ['ink-2', 'Secondary text'],
  ['muted', 'Body copy, nav links'],
  ['faint', 'Sub lines, placeholders'],
  ['ember', 'Accent, focus ring'],
  ['ember-deep', 'Accent pressed'],
  ['ember-soft', 'Accent tint'],
  ['success', 'Open, success'],
  ['danger', 'Errors'],
] as const

const TYPE = [
  { name: 'Wordmark', cls: 'font-display text-wordmark', sample: 'EMBER' },
  { name: 'Display', cls: 'font-display text-display', sample: 'Reservations' },
  { name: 'Aside', cls: 'font-display text-5xl italic font-normal', sample: '(since 2011)' },
  { name: 'Heading', cls: 'font-display text-[3rem]', sample: 'From the fire' },
  { name: 'Title', cls: 'font-display text-[1.75rem]', sample: 'Ember-glazed wings' },
  { name: 'Lead', cls: 'text-[1.0625rem] text-muted', sample: 'Seasonal plates cooked over oak and finished with sea salt.' },
  { name: 'Body', cls: 'text-[0.9375rem]', sample: 'Black garlic, honey, toasted sesame.' },
  { name: 'Label', cls: 'label', sample: 'Location' },
  { name: 'Nav', cls: 'text-sm text-muted', sample: 'Reservations' },
]

const SPACE = [4, 8, 12, 16, 24, 32, 48, 64, 96, 144]
const RADII = ['xs', 'sm', 'md', 'lg']
const SHADOWS = ['card', 'float', 'focus']
const MOTION = [
  { name: 'rise', anim: 'animate-rise', note: 'Hero letters, 1100ms ease-out-soft' },
  { name: 'fade-up', anim: 'animate-fade-up', note: 'Meta row and intros, 700ms' },
  { name: 'settle', anim: 'animate-settle', note: 'Hero photo, 1600ms' },
  { name: 'flicker', anim: 'animate-flicker', note: 'Open-now coal, 2.4s loop' },
  { name: 'shimmer', anim: 'skeleton', note: 'Loading skeletons, 1.4s loop' },
]
const STATES: { label: string; force?: Force; disabled?: boolean; loading?: boolean }[] = [
  { label: 'Default' },
  { label: 'Hover', force: 'hover' },
  { label: 'Focus', force: 'focus' },
  { label: 'Pressed', force: 'pressed' },
  { label: 'Disabled', disabled: true },
  { label: 'Loading', loading: true },
]

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-t`} className="border-t pt-10 pb-16">
      <h2 id={`${id}-t`} className="font-display mb-8 text-[2.5rem]">
        {title}
      </h2>
      {children}
    </section>
  )
}

function Swatch({ name, role }: { name: string; role: string }) {
  const [hex, setHex] = useState('')
  useEffect(() => setHex(getComputedStyle(document.documentElement).getPropertyValue(`--color-${name}`).trim()), [name])
  return (
    <div>
      <div className="h-20 rounded-[var(--radius-sm)] border" style={{ background: `var(--color-${name})` }} />
      <p className="mt-2 text-sm font-medium">{name}</p>
      <p className="text-[0.8125rem] text-muted">
        <span className="font-mono">{hex}</span> {role}
      </p>
    </div>
  )
}

export function Styleguide() {
  useDocumentTitle('Style guide')
  const toast = useToast()
  const [replay, setReplay] = useState(0)
  const [modal, setModal] = useState(false)
  const [chips, setChips] = useState(['gf'])
  const [seg, setSeg] = useState('2')
  const [check, setCheck] = useState(true)
  const dishes = MENU.flatMap((s) => s.items)
  const variants: ButtonVariant[] = ['primary', 'ember', 'secondary', 'ghost']

  return (
    <>
      <PageHeader title="Style guide" aside="(the system)" intro="Tokens live in src/styles.css; every sample below is the real component in the state named." />
      <div className="container-page">
        <nav aria-label="Style guide sections" className="mb-10 flex flex-wrap gap-x-5">
          {['colour', 'type', 'space', 'radii', 'shadows', 'motion', 'buttons', 'forms', 'filters', 'feedback', 'cards', 'overlays'].map((s) => (
            <a key={s} href={`#${s}`} className="inline-flex min-h-10 min-w-10 items-center justify-center text-sm text-muted capitalize hover:text-ink hover:italic">
              {s}
            </a>
          ))}
        </nav>

        <Section id="colour" title="Colour">
          <div className="grid grid-cols-2 gap-6 sm:grid-cols-4 lg:grid-cols-7">
            {COLORS.map(([n, r]) => (
              <Swatch key={n} name={n} role={r} />
            ))}
          </div>
        </Section>

        <Section id="type" title="Type">
          <p className="mb-6 text-sm text-muted">EB Garamond (display, wordmark, italic asides with old-style figures) and Hanken Grotesk (text, labels, controls).</p>
          <div className="divide-y">
            {TYPE.map((t) => (
              <div key={t.name} className="grid gap-2 py-5 md:grid-cols-[160px_1fr] md:items-baseline">
                <p className="text-sm text-muted">{t.name}</p>
                <p className={`${t.cls} min-w-0 truncate`}>{t.sample}</p>
              </div>
            ))}
          </div>
        </Section>

        <Section id="space" title="Spacing">
          <div className="flex flex-wrap items-end gap-6">
            {SPACE.map((s) => (
              <div key={s} className="text-center">
                <div className="bg-ember-soft" style={{ width: s, height: s }} />
                <p className="mt-2 text-[0.8125rem] text-muted tabular-nums">{s}</p>
              </div>
            ))}
          </div>
          <p className="mt-6 text-sm text-muted">Page gutter 30px (16px on phones). Sections sit 96–144px apart.</p>
        </Section>

        <Section id="radii" title="Radii">
          <div className="flex flex-wrap gap-6">
            {RADII.map((r) => (
              <div key={r} className="text-center">
                <div className="size-24 border border-line-strong bg-sand" style={{ borderRadius: `var(--radius-${r})` }} />
                <p className="mt-2 text-sm">{r}</p>
              </div>
            ))}
            <div className="text-center">
              <div className="round size-24 rounded-full border border-line-strong bg-sand" />
              <p className="mt-2 text-sm">round</p>
            </div>
          </div>
        </Section>

        <Section id="shadows" title="Shadows">
          <div className="flex flex-wrap gap-8">
            {SHADOWS.map((s) => (
              <div key={s} className="text-center">
                <div className="size-32 rounded-[var(--radius-md)] bg-paper" style={{ boxShadow: `var(--shadow-${s})` }} />
                <p className="mt-3 text-sm">{s}</p>
              </div>
            ))}
          </div>
        </Section>

        <Section id="motion" title="Motion">
          <Button variant="secondary" size="sm" onClick={() => setReplay((n) => n + 1)}>
            <RotateCcw aria-hidden className="size-4" /> Replay
          </Button>
          <div key={replay} className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {MOTION.map((m) => (
              <div key={m.name} className="overflow-hidden rounded-[var(--radius-md)] border p-5">
                <div className="flex h-20 items-center justify-center">
                  {m.name === 'rise' && <span className={`font-display text-5xl ${m.anim}`}>Salt</span>}
                  {m.name === 'fade-up' && <span className={`text-sm font-semibold ${m.anim}`}>East Village</span>}
                  {m.name === 'settle' && <div className={`size-16 rounded-[var(--radius-sm)] bg-cream ${m.anim}`} />}
                  {m.name === 'flicker' && <OpenDot open />}
                  {m.name === 'shimmer' && <Skeleton className="h-6 w-full" />}
                </div>
                <p className="text-sm font-medium">{m.name}</p>
                <p className="text-[0.8125rem] text-muted">{m.note}</p>
              </div>
            ))}
          </div>
          <p className="mt-4 text-sm text-muted">Easing ease-out-soft cubic-bezier(0.22, 1, 0.36, 1); durations fast 160ms, base 280ms, slow 700ms. Reduced motion turns these off.</p>
        </Section>

        <Section id="buttons" title="Buttons and links">
          <div className="space-y-6">
            {variants.map((v) => (
              <div key={v}>
                <p className="mb-3 text-sm text-muted capitalize">{v}</p>
                <div className="flex flex-wrap gap-3">
                  {STATES.map((s) => (
                    <Button key={s.label} variant={v} force={s.force} disabled={s.disabled} loading={s.loading}>
                      {s.label}
                    </Button>
                  ))}
                </div>
              </div>
            ))}
            <div>
              <p className="mb-3 text-sm text-muted">Sizes, arrow, icon</p>
              <div className="flex flex-wrap items-center gap-3">
                <Button size="sm">Small</Button>
                <Button>Medium</Button>
                <Button size="lg" arrow>
                  Large with arrow
                </Button>
                <IconButton aria-label="Inbox" variant="secondary">
                  <Inbox className="size-4" />
                </IconButton>
                <IconButton aria-label="Inbox, hover" force="hover">
                  <Inbox className="size-4" />
                </IconButton>
              </div>
            </div>
            <div>
              <p className="mb-3 text-sm text-muted">Arrow link</p>
              <div className="flex flex-wrap gap-6">
                <ArrowLink to="/reservations">Default</ArrowLink>
                <ArrowLink to="/reservations" force="hover">
                  Hover
                </ArrowLink>
                <ArrowLink to="/reservations" force="focus">
                  Focus
                </ArrowLink>
                <ArrowLink to="/reservations" muted>
                  Muted
                </ArrowLink>
              </div>
            </div>
          </div>
        </Section>

        <Section id="forms" title="Form controls">
          <div className="grid gap-8 md:grid-cols-3">
            <TextField label="Default" name="sg1" placeholder="Your name" />
            <TextField label="Hover" name="sg2" placeholder="Your name" force="hover" />
            <TextField label="Focus" name="sg3" defaultValue="Ines Calder" force="focus" />
            <TextField label="With hint" name="sg4" hint="We’ll text on the day." placeholder="(212) 555-0100" />
            <TextField label="Error" name="sg5" defaultValue="ines@" error="Enter an email like name@example.com." />
            <TextField label="Disabled" name="sg6" defaultValue="Not editable" disabled />
            <SelectField label="Select" name="sg7" options={LOCATIONS.map((l) => ({ value: l.slug, label: l.name }))} />
            <SelectField label="Select, error" name="sg8" error="Choose a location." options={[{ value: '', label: 'Choose…' }]} />
            <TextArea label="Text area" name="sg9" placeholder="Allergies, accessibility, high chair" />
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            <Checkbox name="c1" label="Interactive" checked={check} onChange={setCheck} />
            <Checkbox name="c2" label="Unchecked" checked={false} onChange={() => {}} />
            <Checkbox name="c3" label="Hover" checked={false} onChange={() => {}} force="hover" />
            <Checkbox name="c4" label="Focus" checked onChange={() => {}} force="focus" />
            <Checkbox name="c5" label="Error" checked={false} onChange={() => {}} error="Please confirm the booking policy." />
            <Checkbox name="c6" label="Disabled" checked onChange={() => {}} disabled />
          </div>
        </Section>

        <Section id="filters" title="Filters and choices">
          <div className="space-y-6">
            <div className="flex flex-wrap gap-2">
              {['v', 'vg', 'gf', 'spicy'].map((d) => (
                <Chip key={d} pressed={chips.includes(d)} onClick={() => setChips((c) => (c.includes(d) ? c.filter((x) => x !== d) : [...c, d]))}>
                  Interactive {d}
                </Chip>
              ))}
            </div>
            <div className="flex flex-wrap gap-2">
              <Chip pressed={false}>Off</Chip>
              <Chip pressed>On</Chip>
              <Chip pressed={false} force="hover">
                Hover
              </Chip>
              <Chip pressed={false} force="focus">
                Focus
              </Chip>
              <Chip pressed={false} force="pressed">
                Pressed
              </Chip>
              <Chip pressed={false} disabled>
                Disabled
              </Chip>
            </div>
            <Segmented
              label="Guests"
              name="sg-seg"
              value={seg}
              onChange={setSeg}
              options={[...['1', '2', '3', '4'].map((v) => ({ value: v, label: v })), { value: '5', label: '5', disabled: true }]}
            />
            <Stepper steps={['Where & when', 'Time', 'Your details']} current={1} />
          </div>
        </Section>

        <Section id="feedback" title="Status and feedback">
          <div className="grid gap-8 lg:grid-cols-2">
            <div className="space-y-4">
              <div className="flex flex-wrap gap-2">
                <Badge>Neutral</Badge>
                <Badge tone="outline">Outline</Badge>
                <Badge tone="ember">Ember</Badge>
                <Badge tone="success">Success</Badge>
                <Badge tone="danger">Danger</Badge>
                <Badge tone="ink">Signature</Badge>
              </div>
              <p className="inline-flex items-center gap-2 text-sm">
                <OpenDot open /> Open until 10pm
              </p>
              <p className="ml-6 inline-flex items-center gap-2 text-sm">
                <OpenDot open={false} /> Opens tomorrow 5pm
              </p>
              <Notice tone="error">We couldn’t reach the server. Check your connection and try again.</Notice>
              <Notice tone="success">You’re on the list. See you in your inbox.</Notice>
              <Notice tone="info">Tell your server about allergies before ordering.</Notice>
              <div className="flex items-center gap-6">
                <Spinner label="Checking the book" />
                <Skeleton className="h-11 w-24" />
                <Skeleton className="h-11 w-24" />
              </div>
              <div className="grid grid-cols-3 gap-4">
                <Meta label="Services" value="Wood-fire kitchen" />
                <Meta label="Location" value="East Village" sub="NY, 212 East 7th Street" to="/locations/east-village" />
                <Meta label="Founder" value="Ines Calder" />
              </div>
              <NewsletterForm />
            </div>
            <div className="space-y-6">
              <EmptyState icon={Inbox} title="No bookings yet" body="When you reserve a table, it appears here." action={<Button variant="secondary">Reserve a table</Button>} />
              <Accordion items={[{ q: 'Do you take walk-ins?', a: 'Yes, counter seats every night.' }, { q: 'Is there a dress code?', a: 'None.' }]} />
            </div>
          </div>
        </Section>

        <Section id="cards" title="Cards and rows">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            <DishCard item={dishes.find((d) => d.id === 'leeks')!} />
            <LocationCard loc={LOCATIONS[1]} />
            <div className="sm:col-span-2">
              <GiftCardPreview design="char" amount={150} to="Sam" from="Ines" message="Dinner’s on me." />
              <div className="mt-6 rounded-[var(--radius-md)] border p-4">
                <CityMap active="west-loop" />
              </div>
            </div>
          </div>
          <ul className="mt-10 divide-y border-y">
            <MenuRow item={dishes.find((d) => d.id === 'wings')!} />
            <MenuRow item={dishes.find((d) => d.id === 'oysters')!} unavailableAt="East Austin" />
          </ul>
          <div className="mt-10 border-b">
            <EventCard event={EVENTS[0]} onBook={() => toast('Book seats opens the event modal')} />
            <EventCard event={EVENTS.find((e) => e.seatsLeft === 0)!} onBook={() => {}} />
          </div>
          <ul className="mt-10 border-b">
            <RoleRow role={CAREERS.roles[0]} onApply={() => toast('Apply opens the application modal')} />
          </ul>
        </Section>

        <Section id="overlays" title="Overlays">
          <div className="flex flex-wrap gap-3">
            <Button onClick={() => setModal(true)}>Open modal</Button>
            <Button variant="secondary" onClick={() => toast('Booking cancelled')}>
              Show toast
            </Button>
          </div>
        </Section>
      </div>
      <Modal open={modal} onClose={() => setModal(false)} title="Cancel this booking?" description="Esc closes, focus is trapped and returns to the trigger.">
        <div className="flex justify-end gap-3">
          <Button variant="secondary" onClick={() => setModal(false)}>
            Keep it
          </Button>
          <Button variant="ember" onClick={() => setModal(false)}>
            Yes, cancel
          </Button>
        </div>
      </Modal>
    </>
  )
}

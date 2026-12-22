import { ArrowRight, Bookmark, RotateCcw, Search, Ticket } from 'lucide-react'
import { useState, type ReactNode } from 'react'

import { Accordion } from '../components/Accordion'
import { Button, ButtonLink, IconButton, type ButtonVariant } from '../components/Button'
import { Container } from '../components/Container'
import { Countdown } from '../components/Countdown'
import { EmptyState } from '../components/EmptyState'
import { Input, SearchInput, Select, Textarea } from '../components/Field'
import { Marquee } from '../components/Marquee'
import { Modal } from '../components/Overlay'
import { PageHeader } from '../components/PageHeader'
import { Quantity } from '../components/Quantity'
import { SaveButton } from '../components/SaveButton'
import { ScallopBadge } from '../components/ScallopBadge'
import { FilterChip, Segmented } from '../components/Segmented'
import { SessionCard } from '../components/SessionCard'
import { SpeakerCard } from '../components/SpeakerCard'
import { Stepper } from '../components/Stepper'
import { Tag, TrackTag, type Tone } from '../components/Tag'
import { StampCard, TicketCard } from '../components/TicketCard'
import { useToast } from '../components/Toast'
import { Wordmark } from '../components/Wordmark'
import { SESSIONS, SPEAKERS, TRACKS, type TrackId } from '../content'
import { useDocumentTitle } from '../lib/useDocumentTitle'

const COLORS: { name: string; token: string; hex: string; note: string; dark?: boolean }[] = [
  { name: 'Forest', token: 'forest', hex: '#0f4d32', note: 'Panels, hero frame', dark: true },
  { name: 'Forest 2', token: 'forest-2', hex: '#0b3d27', note: 'Pressed on forest', dark: true },
  { name: 'Forest line', token: 'forest-line', hex: '#1f6545', note: 'Graph-paper grid', dark: true },
  { name: 'Pink', token: 'pink', hex: '#f7a8ec', note: 'Nav, straps, footer mark' },
  { name: 'Pink soft', token: 'pink-soft', hex: '#fcd9f6', note: 'Keynote rows, notes' },
  { name: 'Pink ink', token: 'pink-ink', hex: '#a3238f', note: 'Pink text on white (AA)', dark: true },
  { name: 'Tangerine', token: 'tangerine', hex: '#ff7a45', note: 'Section fills, badge' },
  { name: 'Tangerine ink', token: 'tangerine-ink', hex: '#b23f0d', note: 'Warnings on white (AA)', dark: true },
  { name: 'Lime', token: 'lime', hex: '#c6f135', note: 'Display on forest, CTAs' },
  { name: 'Lime ink', token: 'lime-ink', hex: '#4a6b00', note: 'Lime text on white (AA)', dark: true },
  { name: 'Cobalt', token: 'cobalt', hex: '#1f2fd8', note: 'Primary action, wordmark', dark: true },
  { name: 'Cobalt 2', token: 'cobalt-2', hex: '#1622a8', note: 'Primary hover', dark: true },
  { name: 'Midnight', token: 'midnight', hex: '#060818', note: 'Footer, dark modals', dark: true },
  { name: 'Ink', token: 'ink', hex: '#0a0a14', note: 'Text, borders, hard shadow', dark: true },
  { name: 'Muted', token: 'muted', hex: '#55566a', note: 'Secondary text (7.0:1)', dark: true },
  { name: 'Cloud', token: 'cloud', hex: '#f3f1ec', note: 'Quiet surfaces' },
  { name: 'Paper', token: 'paper', hex: '#ffffff', note: 'Base' },
  { name: 'Danger', token: 'danger', hex: '#c4122f', note: 'Errors', dark: true },
]

const TYPE = [
  { name: 'Display XL', cls: 'display text-[6rem]', spec: 'Anton 96 / 0.86, uppercase' },
  { name: 'Display L', cls: 'display text-[4.8rem]', spec: 'Anton 77 / 0.86' },
  { name: 'Display M', cls: 'display text-[2.4rem]', spec: 'Anton 38 / 0.86' },
  { name: 'Heading', cls: 'text-2xl font-bold', spec: 'Inter 24 / 700' },
  { name: 'Body L', cls: 'text-lg', spec: 'Inter 18 / 400' },
  { name: 'Body', cls: 'text-base', spec: 'Inter 16 / 400' },
  { name: 'Small', cls: 'text-sm text-muted', spec: 'Inter 14 / muted' },
  { name: 'Mono label', cls: 'font-mono text-sm', spec: 'Space Mono 14, nav and meta' },
]

const SPACE = [4, 8, 12, 16, 24, 32, 48, 64, 96]
const RADII = [
  ['xs', '4px'],
  ['sm', '8px'],
  ['md', '14px'],
  ['lg', '22px'],
  ['pill', '999px'],
]
const SHADOWS = [
  ['card', 'var(--shadow-card)'],
  ['pop', 'var(--shadow-pop)'],
  ['pop-sm', 'var(--shadow-pop-sm)'],
  ['float', 'var(--shadow-float)'],
]
const MOTION = [
  { name: 'fade-up', cls: 'animate-fade-up', spec: '700ms ease-out-soft' },
  { name: 'pop-in', cls: 'animate-pop-in', spec: '520ms spring' },
  { name: 'spin-slow', cls: 'animate-spin-slow', spec: '24s linear, badge' },
  { name: 'wiggle', cls: 'animate-wiggle', spec: '2.8s ease-in-out' },
  { name: 'shimmer', cls: 'skeleton', spec: '1.4s, loading skeleton' },
]

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-h`} className="scroll-mt-24 border-t-2 border-ink py-12">
      <h2 id={`${id}-h`} className="display text-[2.6rem]">
        {title}
      </h2>
      <div className="mt-6">{children}</div>
    </section>
  )
}

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="grid gap-3 py-3 md:grid-cols-[9rem_1fr] md:items-center">
      <p className="font-mono text-xs text-muted uppercase [.on-dark_&]:text-on-dark-muted">{label}</p>
      <div className="flex flex-wrap items-center gap-3">{children}</div>
    </div>
  )
}

export function Styleguide() {
  useDocumentTitle('Style guide')
  const toast = useToast()
  const [replay, setReplay] = useState(0)
  const [seg, setSeg] = useState<'a' | 'b' | 'c'>('a')
  const [chip, setChip] = useState(true)
  const [qty, setQty] = useState(2)
  const [modal, setModal] = useState(false)
  const variants: ButtonVariant[] = ['primary', 'pink', 'lime', 'dark', 'outline', 'light']
  const tones: Tone[] = ['pink', 'cobalt', 'tangerine', 'lime', 'forest', 'ink', 'paper']
  return (
    <>
      <PageHeader eyebrow="Design system" title="Style guide" strap="Every token and component on the site, rendered live." />
      <Container className="pb-20">
        <nav aria-label="Style guide sections" className="flex flex-wrap gap-2 py-8">
          {['colour', 'type', 'space', 'radii', 'shadows', 'motion', 'buttons', 'forms', 'tags', 'navigation', 'cards', 'feedback', 'brand'].map((s) => (
            <a
              key={s}
              href={`#${s}`}
              className="inline-flex h-10 items-center rounded-full border-2 border-ink/20 px-4 text-sm font-semibold capitalize hover:border-ink"
            >
              {s}
            </a>
          ))}
        </nav>

        <Section id="colour" title="Colour">
          <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {COLORS.map((c) => (
              <li key={c.token} className="overflow-hidden rounded-[var(--radius-md)] border-2 border-ink">
                <div className="h-20" style={{ background: `var(--color-${c.token})` }} />
                <div className="p-3">
                  <p className="text-sm font-bold">{c.name}</p>
                  <p className="font-mono text-xs">{c.hex}</p>
                  <p className="mt-1 text-xs text-muted">{c.note}</p>
                </div>
              </li>
            ))}
          </ul>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <div className="grid-paper on-dark grid h-28 place-items-center rounded-[var(--radius-md)] font-mono text-sm text-paper">.grid-paper</div>
            <div className="grid-paper-orange grid h-28 place-items-center rounded-[var(--radius-md)] font-mono text-sm">.grid-paper-orange</div>
          </div>
        </Section>

        <Section id="type" title="Type">
          <p className="mb-4 text-muted">
            Anton for display, Inter for reading, Space Mono for navigation and metadata, Archivo Expanded Black for the wordmark.
          </p>
          <div className="divide-y divide-ink/10">
            {TYPE.map((t) => (
              <div key={t.name} className="grid gap-2 py-4 md:grid-cols-[12rem_1fr] md:items-baseline">
                <p className="font-mono text-xs text-muted">
                  {t.name}
                  <br />
                  {t.spec}
                </p>
                <p className={`${t.cls} min-w-0 overflow-hidden text-ellipsis whitespace-nowrap`}>Meet the minds</p>
              </div>
            ))}
          </div>
        </Section>

        <Section id="space" title="Spacing">
          <div className="flex flex-wrap items-end gap-4">
            {SPACE.map((s) => (
              <div key={s} className="grid justify-items-center gap-2">
                <div className="bg-cobalt" style={{ width: s, height: s }} />
                <span className="font-mono text-xs">{s}px</span>
              </div>
            ))}
          </div>
        </Section>

        <Section id="radii" title="Radii">
          <div className="flex flex-wrap gap-4">
            {RADII.map(([n, v]) => (
              <div key={n} className="grid justify-items-center gap-2">
                <div className="size-20 border-2 border-ink bg-pink" style={{ borderRadius: v }} />
                <span className="font-mono text-xs">
                  {n} · {v}
                </span>
              </div>
            ))}
          </div>
        </Section>

        <Section id="shadows" title="Shadows">
          <div className="flex flex-wrap gap-8">
            {SHADOWS.map(([n, v]) => (
              <div
                key={n}
                className="grid size-32 place-items-center rounded-[var(--radius-md)] border-2 border-ink bg-paper font-mono text-xs"
                style={{ boxShadow: v }}
              >
                {n}
              </div>
            ))}
          </div>
        </Section>

        <Section id="motion" title="Motion">
          <p className="mb-4 text-muted">
            Durations: fast 160ms · base 320ms · slow 700ms · marquee 38s. Easing: ease-out-soft cubic-bezier(.22,1,.36,1), spring cubic-bezier(.34,1.56,.64,1).
            Reduced motion turns them off.
          </p>
          <Button variant="outline" icon={<RotateCcw className="size-4" />} onClick={() => setReplay((n) => n + 1)}>
            Replay
          </Button>
          <div key={replay} className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-5">
            {MOTION.map((m) => (
              <div key={m.name} className="grid justify-items-center gap-3 rounded-[var(--radius-md)] bg-cloud p-5">
                <div className={`size-14 rounded-[var(--radius-sm)] bg-tangerine ${m.cls}`} />
                <p className="text-center font-mono text-xs">
                  {m.name}
                  <br />
                  <span className="text-muted">{m.spec}</span>
                </p>
              </div>
            ))}
          </div>
          <div className="mt-6">
            <Marquee items={['Marquee', 'Pauses on hover', 'Stops for reduced motion']} />
          </div>
        </Section>

        <Section id="buttons" title="Buttons">
          {variants.map((v) => (
            <div key={v} className={v === 'light' ? 'on-dark rounded-[var(--radius-md)] bg-forest px-4' : ''}>
              <Row label={v}>
                <Button variant={v}>Default</Button>
                <Button variant={v} force="hover">
                  Hover
                </Button>
                <Button variant={v} force="focus">
                  Focus
                </Button>
                <Button variant={v} force="pressed">
                  Pressed
                </Button>
                <Button variant={v} disabled>
                  Disabled
                </Button>
                <Button variant={v} loading>
                  Loading
                </Button>
                <Button variant={v} chevrons>
                  Chevrons
                </Button>
              </Row>
            </div>
          ))}
          <Row label="sizes">
            <Button size="sm">Small</Button>
            <Button size="md">Medium</Button>
            <Button size="lg" chevrons>
              Large
            </Button>
            <ButtonLink to="/tickets" variant="primary" chevrons>
              Link button
            </ButtonLink>
          </Row>
          <Row label="icon button">
            {(['paper', 'pink', 'ink', 'ghost'] as const).map((t) => (
              <span key={t} className="flex gap-2 rounded-full bg-cloud p-1">
                <IconButton tone={t} aria-label={`${t} default`}>
                  <ArrowRight className="size-5" />
                </IconButton>
                <IconButton tone={t} force="hover" aria-label={`${t} hover`}>
                  <ArrowRight className="size-5" />
                </IconButton>
                <IconButton tone={t} force="focus" aria-label={`${t} focus`}>
                  <ArrowRight className="size-5" />
                </IconButton>
                <IconButton tone={t} disabled aria-label={`${t} disabled`}>
                  <ArrowRight className="size-5" />
                </IconButton>
              </span>
            ))}
          </Row>
          <Row label="save toggle">
            <SaveButton id="d1-ds" title="Design systems talk" />
            <SaveButton id="d1-ds" title="Design systems talk" force="hover" />
            <SaveButton id="d1-ds" title="Design systems talk" force="focus" />
            <SaveButton id="d1-sync" title="Sync talk" variant="full" />
          </Row>
        </Section>

        <Section id="forms" title="Forms">
          <div className="grid gap-6 md:grid-cols-2">
            <Input label="Default" placeholder="you@company.com" />
            <Input label="Hover" placeholder="you@company.com" force="hover" />
            <Input label="Focus" placeholder="you@company.com" force="focus" />
            <Input label="With hint" optional hint="Printed on your badge." />
            <Input label="Error" defaultValue="ada@" error="Enter a valid email address." />
            <Input label="Disabled" defaultValue="Locked" disabled />
            <Select
              label="Select"
              placeholder="Choose one"
              options={[
                { value: 'a', label: 'Headline' },
                { value: 'b', label: 'Stage' },
              ]}
            />
            <Select label="Select error" placeholder="Choose one" options={[{ value: 'a', label: 'Headline' }]} error="Pick a package." />
            <Textarea label="Textarea" optional placeholder="Anything else?" />
            <div className="grid content-start gap-4">
              <SearchInput label="Search" icon={<Search className="size-4" />} placeholder="Search talks, speakers, rooms" />
              <Quantity label="Quantity" value={qty} onChange={setQty} min={1} max={5} />
            </div>
          </div>
        </Section>

        <Section id="tags" title="Tags & chips">
          <Row label="tones">
            {tones.map((t) => (
              <Tag key={t} tone={t}>
                {t}
              </Tag>
            ))}
          </Row>
          <Row label="tracks">
            {(Object.keys(TRACKS) as TrackId[]).map((t) => (
              <TrackTag key={t} track={t} />
            ))}
          </Row>
          <Row label="filter chip">
            <FilterChip pressed={chip} onClick={() => setChip(!chip)}>
              Toggle me
            </FilterChip>
            <FilterChip pressed={false} onClick={() => {}}>
              Off
            </FilterChip>
            <FilterChip pressed={false} force="hover" onClick={() => {}}>
              Hover
            </FilterChip>
            <FilterChip pressed={false} force="focus" onClick={() => {}}>
              Focus
            </FilterChip>
            <FilterChip pressed onClick={() => {}}>
              <Bookmark aria-hidden className="size-4" /> On
            </FilterChip>
          </Row>
        </Section>

        <Section id="navigation" title="Navigation">
          <Row label="segmented">
            <Segmented
              label="Example segmented"
              value={seg}
              onChange={setSeg}
              options={[
                { value: 'a', label: 'Day 1', sub: 'Thu' },
                { value: 'b', label: 'Day 2', sub: 'Fri' },
                { value: 'c', label: 'Workshops' },
              ]}
            />
            <span className="on-dark rounded-full bg-forest p-2">
              <Segmented
                label="Dark segmented"
                tone="dark"
                value={seg}
                onChange={setSeg}
                options={[
                  { value: 'a', label: 'One' },
                  { value: 'b', label: 'Two' },
                  { value: 'c', label: 'Three' },
                ]}
              />
            </span>
          </Row>
          <Row label="stepper">
            <Stepper steps={['Tickets', 'Your details', 'Payment']} current={1} onSelect={() => toast('Step selected')} />
          </Row>
          <Row label="accordion">
            <div className="w-full max-w-2xl">
              <Accordion
                items={[
                  { q: 'Open item', a: 'Answers expand with a height animation.' },
                  { q: 'Closed item', a: 'Click to open.' },
                ]}
              />
            </div>
          </Row>
        </Section>

        <Section id="cards" title="Cards">
          <div className="grid gap-6 md:grid-cols-[repeat(3,minmax(0,16rem))]">
            <SpeakerCard speaker={SPEAKERS[0]} />
            <SpeakerCard speaker={SPEAKERS[1]} index={1} force="hover" />
            <SpeakerCard speaker={SPEAKERS[2]} index={2} force="focus" />
          </div>
          <div className="mt-8 grid gap-3">
            <SessionCard session={SESSIONS.find((s) => s.id === 'd1-open')!} />
            <SessionCard session={SESSIONS.find((s) => s.id === 'd1-ds')!} force="hover" />
            <SessionCard session={SESSIONS.find((s) => s.id === 'd1-sync')!} clash />
            <SessionCard session={SESSIONS.find((s) => s.id === 'd1-break1')!} />
          </div>
          <div className="mt-8 rounded-[var(--radius-lg)] bg-tangerine p-6">
            <TicketCard
              main={
                <div>
                  <p className="display text-[3rem] text-lime">Ticket card</p>
                  <p className="mt-2 text-on-dark-muted">Notched perforation, stub on the right; stacks on mobile.</p>
                </div>
              }
              stub={<p className="font-mono text-sm">ADMIT ONE</p>}
            />
          </div>
          <div className="mt-8 bg-tangerine p-6">
            <StampCard>
              <p className="display text-center text-[3rem] text-lime">Stamp card</p>
            </StampCard>
          </div>
        </Section>

        <Section id="feedback" title="Feedback">
          <Row label="toast">
            <Button variant="lime" onClick={() => toast('Added to My schedule')}>
              Show toast
            </Button>
          </Row>
          <Row label="modal">
            <Button variant="dark" onClick={() => setModal(true)}>
              Open modal
            </Button>
          </Row>
          <Row label="countdown">
            <Countdown to="2027-06-17T09:00:00-04:00" />
            <span className="rounded-[var(--radius-md)] bg-forest p-2">
              <Countdown to="2027-06-17T09:00:00-04:00" tone="dark" />
            </span>
          </Row>
          <Row label="loading">
            <div className="grid w-full max-w-sm gap-2">
              <div className="skeleton h-5 w-3/4 rounded-full" />
              <div className="skeleton h-5 w-1/2 rounded-full" />
            </div>
          </Row>
          <Row label="error">
            <p role="alert" className="rounded-[var(--radius-sm)] border-2 border-danger bg-[#fff0f2] p-3 text-sm font-medium text-danger">
              Your card was declined. Try 4242 4242 4242 4242.
            </p>
          </Row>
          <div className="mt-4">
            <EmptyState icon={<Ticket className="size-7" />} title="Empty state" action={<Button chevrons>Primary action</Button>}>
              Shown when a list or filter has nothing to show.
            </EmptyState>
          </div>
        </Section>

        <Section id="brand" title="Brand">
          <div className="grid gap-6 md:grid-cols-[1fr_16rem] md:items-center">
            <div className="grid gap-4">
              <Wordmark className="text-5xl" />
              <span className="inline-block w-fit bg-midnight p-4">
                <Wordmark tone="pink" className="text-5xl" />
              </span>
            </div>
            <ScallopBadge big="17–18" small="June 2027" className="w-48 justify-self-center" />
          </div>
        </Section>
      </Container>
      <Modal
        open={modal}
        onClose={() => setModal(false)}
        title="Modal"
        description="Focus is trapped inside; Escape or the close button returns focus to the trigger."
      >
        <div className="flex justify-end gap-2">
          <Button variant="outline" onClick={() => setModal(false)}>
            Cancel
          </Button>
          <Button onClick={() => setModal(false)}>Confirm</Button>
        </div>
      </Modal>
    </>
  )
}

import { Heart, Plus, RotateCcw, Search as SearchIcon } from 'lucide-react'
import { useState, type ReactNode } from 'react'

import { Accordion } from '../components/Accordion'
import { ArrowLink, Button, IconButton, type ButtonVariant } from '../components/Button'
import { AgentCard, DevelopmentCard, Facts, ListingCard, SaveButton } from '../components/Cards'
import { BarList, LineChart, Sparkline } from '../components/Charts'
import { TimeChips } from '../components/EnquiryForm'
import { Checkbox, Field, FormMessage, Input, Select, Textarea } from '../components/Field'
import { LogoMark } from '../components/Header'
import { Badge, BigWord, Container, EmptyState, Stat } from '../components/Layout'
import { Lightbox } from '../components/Lightbox'
import { MapView } from '../components/MapView'
import { Modal } from '../components/Modal'
import { PageHero } from '../components/PageHero'
import { BarSelect, SearchBar } from '../components/SearchBar'
import { Chip, Segmented } from '../components/Segmented'
import { useToast } from '../components/Toast'
import { AGENTS, AREA_INSIGHTS, DEVELOPMENTS, LISTINGS, LOCATIONS, MODES, MONTHS, type Mode } from '../content'
import { DEFAULT_SEARCH, type Search } from '../lib/search'
import { useDocumentTitle } from '../lib/useDocumentTitle'

const COLOURS: { group: string; items: { name: string; hex: string; use: string }[] }[] = [
  {
    group: 'Paper and ink',
    items: [
      { name: 'paper', hex: '#f2f1ee', use: 'Page' },
      { name: 'surface', hex: '#fbfaf8', use: 'Cards, inputs' },
      { name: 'stone', hex: '#e4e2dd', use: 'Placeholders, tracks' },
      { name: 'line', hex: '#d3d0ca', use: 'Hairlines' },
      { name: 'line-strong', hex: '#a9a59e', use: 'Input borders' },
      { name: 'ink', hex: '#141414', use: 'Text, solid buttons' },
      { name: 'ink-2', hex: '#2b2b2b', use: 'Body copy' },
      { name: 'muted', hex: '#5a5853', use: 'Secondary text' },
      { name: 'faint', hex: '#8d8a84', use: 'Placeholders only' },
    ],
  },
  {
    group: 'Night',
    items: [
      { name: 'night', hex: '#1b1b1b', use: 'Search bar, footer' },
      { name: 'night-2', hex: '#2a2a2a', use: 'Hover on night' },
      { name: 'night-line', hex: '#444341', use: 'Lines on night' },
      { name: 'night-muted', hex: '#b3b1ac', use: 'Labels on night' },
    ],
  },
  {
    group: 'Signal',
    items: [
      { name: 'signal', hex: '#e04a33', use: 'Hero field, fills; ink text at AA' },
      { name: 'signal-deep', hex: '#b52b18', use: 'Red text on paper, hovers' },
      { name: 'signal-soft', hex: '#f7ddd6', use: 'Error and highlight tints' },
      { name: 'success', hex: '#2f6b48', use: 'Confirmations' },
      { name: 'danger', hex: '#b52b18', use: 'Errors, falling prices' },
      { name: 'scrim', hex: '#0d0d0d', use: 'Behind dialogs (60%)' },
    ],
  },
]

const TYPE = [
  { name: 'text-mega', cls: 'font-display text-mega', sample: 'Crestmoor', note: 'Hero wordmark, about word. 68–212px, -0.055em' },
  { name: 'text-display', cls: 'font-display text-display', sample: 'Listings', note: 'Page and section words. 52–176px' },
  { name: 'text-title', cls: 'font-display text-title tracking-[-0.05em]', sample: 'Căn tương tự', note: 'Sub-sections. 32–60px' },
  { name: 'text-lead', cls: 'text-lead', sample: 'We help clients find, sell and invest in property.', note: '17–20px, 1.3' },
  { name: 'heading', cls: 'text-2xl font-medium tracking-[-0.03em]', sample: 'Thông tin chính', note: '24px medium' },
  { name: 'body', cls: 'text-base', sample: 'Set back from a quiet crescent behind a screen of mature firs.', note: '16px, 1.5' },
  { name: 'small', cls: 'text-sm text-muted', sample: 'British Properties, 4821 Woodburn Road', note: '14px muted' },
  { name: 'label', cls: 'label', sample: 'Number of rooms', note: '13px medium' },
]

const SPACING = [4, 8, 12, 16, 24, 32, 48, 64, 96, 112]
const RADII = [
  { name: 'none', v: '0', note: 'Photos, bars, cards' },
  { name: 'xs', v: '1px', note: 'Badges, checkboxes' },
  { name: 'sm', v: '2px', note: 'Buttons, inputs' },
  { name: 'md', v: '4px', note: 'Rare' },
]
const SHADOWS = [
  { name: 'card', v: 'var(--shadow-card)' },
  { name: 'float', v: 'var(--shadow-float)' },
  { name: 'pin', v: 'var(--shadow-pin)' },
]
const MOTION = [
  { name: 'rise', cls: 'animate-rise', note: 'Display words: clip up, 1200ms ease-out-soft' },
  { name: 'fade-up', cls: 'animate-fade-up', note: 'Hero copy: 700ms' },
  { name: 'slide-in', cls: 'animate-slide-in', note: 'Hero photograph: 1200ms' },
  { name: 'pulse-pin', cls: 'animate-pulse-pin', note: 'Attention ring' },
  { name: 'shimmer', cls: 'skeleton', note: 'Loading photo placeholder' },
]

function Block({ title, children, id }: { title: string; children: ReactNode; id: string }) {
  return (
    <section id={id} aria-labelledby={`${id}-h`} className="scroll-mt-6 border-t border-ink py-12">
      <h2 id={`${id}-h`} className="mb-8 text-[2rem] leading-none font-medium tracking-[-0.04em]">
        {title}
      </h2>
      {children}
    </section>
  )
}

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="grid gap-3 border-b border-line py-5 md:grid-cols-[10rem_1fr] md:items-center">
      <p className="text-sm text-muted">{label}</p>
      <div className="flex flex-wrap items-center gap-4">{children}</div>
    </div>
  )
}

function State({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex flex-col items-start gap-2">
      {children}
      <span className="state-label text-xs text-muted">{label}</span>
    </div>
  )
}

const VARIANTS: ButtonVariant[] = ['solid', 'signal', 'outline', 'ghost', 'light']

export function Styleguide() {
  useDocumentTitle('Style guide')
  const toast = useToast()
  const [replay, setReplay] = useState(0)
  const [modal, setModal] = useState(false)
  const [photo, setPhoto] = useState<number | null>(null)
  const [mode, setMode] = useState<Mode>('buy')
  const [seg, setSeg] = useState<'list' | 'map'>('list')
  const [chip, setChip] = useState(true)
  const [time, setTime] = useState('12:00')
  const [search, setSearch] = useState<Search>({ ...DEFAULT_SEARCH, location: 'vancouver' })
  const [pin, setPin] = useState<string | null>(LISTINGS[1].id)
  const nav = [
    ['colour', 'Colour'],
    ['type', 'Type'],
    ['space', 'Spacing, radii, shadows'],
    ['motion', 'Motion'],
    ['buttons', 'Buttons'],
    ['forms', 'Forms'],
    ['selection', 'Selection'],
    ['search', 'Search bar'],
    ['cards', 'Cards'],
    ['data', 'Data'],
    ['feedback', 'Feedback and overlays'],
  ]
  return (
    <>
      <PageHero title="Style guide" lead="Tokens and components of the Crestmoor Estates template, drawn with the real components. States are pinned with data-force." />
      <Container className="pb-24">
        <nav aria-label="Style guide sections" className="sticky top-0 z-20 -mx-4 flex gap-1 overflow-x-auto bg-paper/95 px-4 py-3 no-scrollbar sm:mx-0 sm:px-0">
          {nav.map(([id, label]) => (
            <a key={id} href={`#${id}`} className="inline-flex h-10 shrink-0 items-center border border-line-strong px-3 text-sm hover:border-ink">
              {label}
            </a>
          ))}
        </nav>

        <Block id="colour" title="Colour">
          <div className="space-y-8">
            {COLOURS.map((g) => (
              <div key={g.group}>
                <h3 className="mb-3 text-sm text-muted">{g.group}</h3>
                <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
                  {g.items.map((c) => (
                    <li key={c.name} className="border border-line bg-surface">
                      <div className="h-20 border-b border-line" style={{ background: c.hex }} />
                      <div className="p-3">
                        <p className="font-medium">{c.name}</p>
                        <p className="text-sm text-muted tabular">{c.hex}</p>
                        <p className="mt-1 text-xs text-muted">{c.use}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <p className="max-w-2xl text-sm text-muted">
              The reference red (#d32f23) carried black text at 3.0:1. Signal was lightened to #e04a33 so ink text on it passes AA (4.7:1); red text on paper uses
              signal-deep #b52b18 (5.9:1).
            </p>
          </div>
        </Block>

        <Block id="type" title="Type">
          <p className="mb-6 text-muted">Inter Tight throughout: 400 for display words with tight tracking, 400–600 for UI. Sentence case everywhere.</p>
          <div className="divide-y divide-line border-y border-line">
            {TYPE.map((t) => (
              <div key={t.name} className="grid gap-2 py-5 md:grid-cols-[12rem_1fr] md:items-baseline">
                <div>
                  <p className="font-medium">{t.name}</p>
                  <p className="text-xs text-muted">{t.note}</p>
                </div>
                <p className={`${t.cls} min-w-0 truncate`}>{t.sample}</p>
              </div>
            ))}
          </div>
        </Block>

        <Block id="space" title="Spacing, radii, shadows">
          <div className="grid gap-12 lg:grid-cols-3">
            <div>
              <h3 className="mb-4 text-sm text-muted">Spacing (px)</h3>
              <ul className="space-y-2">
                {SPACING.map((s) => (
                  <li key={s} className="flex items-center gap-3 text-sm tabular">
                    <span className="w-8 text-muted">{s}</span>
                    <span className="h-3 bg-ink" style={{ width: s * 2 }} />
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-xs text-muted">Page gutter 4.2% at desktop (the reference's 58px at 1400), 32px tablet, 16px phone.</p>
            </div>
            <div>
              <h3 className="mb-4 text-sm text-muted">Radii</h3>
              <ul className="grid grid-cols-2 gap-4">
                {RADII.map((r) => (
                  <li key={r.name}>
                    <div className="h-16 border border-ink bg-surface" style={{ borderRadius: r.v }} />
                    <p className="mt-2 text-sm font-medium">
                      {r.name} <span className="font-normal text-muted">{r.v}</span>
                    </p>
                    <p className="text-xs text-muted">{r.note}</p>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="mb-4 text-sm text-muted">Shadows</h3>
              <ul className="grid grid-cols-3 gap-4">
                {SHADOWS.map((s) => (
                  <li key={s.name}>
                    <div className="h-16 bg-surface" style={{ boxShadow: s.v }} />
                    <p className="mt-3 text-sm font-medium">{s.name}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Block>

        <Block id="motion" title="Motion">
          <div className="mb-6 flex flex-wrap items-center gap-4">
            <Button variant="outline" size="sm" onClick={() => setReplay((n) => n + 1)}>
              <RotateCcw className="size-4" aria-hidden /> Replay
            </Button>
            <p className="text-sm text-muted">Durations: fast 160ms, base 280ms, slow 700ms, hero 1200ms. Easing: ease-out-soft cubic-bezier(0.22, 1, 0.36, 1). Reduced motion turns all of these off.</p>
          </div>
          <ul key={replay} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {MOTION.map((m) => (
              <li key={m.name} className="border border-line bg-surface p-4">
                <div className="flex h-24 items-center justify-center overflow-hidden bg-signal">
                  {m.name === 'shimmer' ? (
                    <div className="skeleton h-16 w-full" />
                  ) : m.name === 'pulse-pin' ? (
                    <span className={`${m.cls} inline-block bg-ink px-2.5 py-1.5 text-sm font-semibold text-white`}>$2.48M</span>
                  ) : (
                    <span className={`${m.cls} font-display text-5xl`}>Aa</span>
                  )}
                </div>
                <p className="mt-3 font-medium">{m.name}</p>
                <p className="text-xs text-muted">{m.note}</p>
              </li>
            ))}
          </ul>
        </Block>

        <Block id="buttons" title="Buttons">
          {VARIANTS.map((v) => (
            <Row key={v} label={v}>
              <div className={v === 'light' ? 'on-dark flex flex-wrap gap-4 bg-night p-4 [&_.state-label]:text-night-muted' : 'flex flex-wrap gap-4'}>
                {(['default', 'hover', 'focus', 'active'] as const).map((s) => (
                  <State key={s} label={s}>
                    <Button variant={v} data-force={s === 'default' ? undefined : s}>
                      Book a viewing
                    </Button>
                  </State>
                ))}
                <State label="disabled">
                  <Button variant={v} disabled>
                    Book a viewing
                  </Button>
                </State>
                <State label="loading">
                  <Button variant={v} loading>
                    Sending
                  </Button>
                </State>
              </div>
            </Row>
          ))}
          <Row label="Sizes">
            <Button size="sm">Small</Button>
            <Button size="md">Medium</Button>
            <Button size="lg">Large</Button>
          </Row>
          <Row label="Icon button">
            <State label="default">
              <IconButton aria-label="Add">
                <Plus className="size-5" />
              </IconButton>
            </State>
            <State label="hover">
              <IconButton aria-label="Add, hover" data-force="hover">
                <Plus className="size-5" />
              </IconButton>
            </State>
            <State label="focus">
              <IconButton aria-label="Add, focus" data-force="focus">
                <Plus className="size-5" />
              </IconButton>
            </State>
            <State label="disabled">
              <IconButton aria-label="Add, disabled" disabled>
                <Plus className="size-5" />
              </IconButton>
            </State>
          </Row>
          <Row label="Arrow link">
            <State label="default">
              <ArrowLink to="/search">All listings</ArrowLink>
            </State>
            <State label="hover">
              <ArrowLink to="/search" data-force="hover">
                All listings
              </ArrowLink>
            </State>
            <State label="focus">
              <ArrowLink to="/search" data-force="focus">
                All listings
              </ArrowLink>
            </State>
          </Row>
          <Row label="Save (heart)">
            <State label="off">
              <SaveButton id="styleguide-demo" title="Demo home" tone="plain" />
            </State>
            <State label="hover">
              <SaveButton id="styleguide-demo-2" title="Demo home" tone="plain" data-force="hover" />
            </State>
            <State label="on photo">
              <div className="bg-stone p-2">
                <SaveButton id="styleguide-demo-3" title="Demo home" />
              </div>
            </State>
          </Row>
        </Block>

        <Block id="forms" title="Forms">
          <div className="grid gap-6 md:grid-cols-3">
            <Field label="Default">{(p) => <Input placeholder="Your name" {...p} />}</Field>
            <Field label="Hover">{(p) => <Input defaultValue="Helena Ward" data-force="hover" {...p} />}</Field>
            <Field label="Focus">{(p) => <Input defaultValue="Helena Ward" data-force="focus" {...p} />}</Field>
            <Field label="Error" error="Enter a valid email address.">
              {(p) => <Input defaultValue="helena@" {...p} />}
            </Field>
            <Field label="Disabled">{(p) => <Input defaultValue="Not editable" disabled {...p} />}</Field>
            <Field label="With hint" hint="Interior living space" optional>
              {(p) => <Input defaultValue="2,400" {...p} />}
            </Field>
            <Field label="Select">
              {(p) => (
                <Select {...p}>
                  {LOCATIONS.map((l) => (
                    <option key={l.id}>{l.label}</option>
                  ))}
                </Select>
              )}
            </Field>
            <Field label="Textarea" className="md:col-span-2">
              {(p) => <Textarea rows={3} placeholder="Anything we should know" {...p} />}
            </Field>
          </div>
          <div className="mt-6 flex flex-wrap gap-8">
            <Checkbox label="Unchecked" />
            <Checkbox label="Checked" defaultChecked />
            <Checkbox label="Disabled" disabled />
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <FormMessage tone="success">Viewing requested. Your reference is CE-7KQ2MX.</FormMessage>
            <FormMessage tone="error">You appear to be offline. Check your connection and try again.</FormMessage>
          </div>
        </Block>

        <Block id="selection" title="Selection">
          <Row label="Segmented">
            <Segmented label="Mode" options={MODES} value={mode} onChange={setMode} />
            <Segmented
              label="View"
              size="sm"
              options={[
                { id: 'list', label: 'List' },
                { id: 'map', label: 'Map' },
              ]}
              value={seg}
              onChange={setSeg}
            />
            <div className="on-dark bg-night p-3">
              <Segmented label="Mode on night" tone="night" size="sm" options={MODES} value={mode} onChange={setMode} />
            </div>
          </Row>
          <Row label="Chips">
            <State label="toggle">
              <Chip active={chip} onClick={() => setChip(!chip)}>
                Waterfront
              </Chip>
            </State>
            <State label="hover">
              <Chip data-force="hover">Penthouses</Chip>
            </State>
            <State label="focus">
              <Chip data-force="focus">Condos</Chip>
            </State>
          </Row>
          <Row label="Time chips">
            <TimeChips label="Time" value={time} onChange={setTime} />
          </Row>
          <Row label="Badges">
            <Badge tone="signal">New</Badge>
            <Badge tone="signal">Open house</Badge>
            <Badge>Reduced</Badge>
            <Badge tone="line">Reserved</Badge>
            <Badge tone="paper">Sold</Badge>
          </Row>
        </Block>

        <Block id="search" title="Search bar">
          <p className="mb-4 text-sm text-muted">The reference's black bar. Fields are native selects; the submit is the search.</p>
          <SearchBar value={search} onChange={setSearch} onSubmit={() => toast('Search submitted')} />
          <div className="on-dark mt-4 grid gap-6 bg-night p-6 sm:grid-cols-4">
            <BarSelect label="Default" value="vancouver" onChange={() => {}} options={LOCATIONS} />
            <BarSelect label="Hover" value="vancouver" onChange={() => {}} options={LOCATIONS} data-force="hover" />
            <BarSelect label="Focus" value="vancouver" onChange={() => {}} options={LOCATIONS} data-force="focus" />
            <BarSelect label="Disabled" value="vancouver" onChange={() => {}} options={LOCATIONS} disabled />
          </div>
        </Block>

        <Block id="cards" title="Cards">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <State label="Listing card">
              <ListingCard l={LISTINGS[0]} />
            </State>
            <State label="Listing card, hover">
              <ListingCard l={LISTINGS[2]} data-force="hover" />
            </State>
            <State label="Listing card, active (map pin)">
              <ListingCard l={LISTINGS[4]} active />
            </State>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <State label="Agent card">
              <AgentCard a={AGENTS[2]} />
            </State>
            <State label="Agent card, hover">
              <AgentCard a={AGENTS[3]} data-force="hover" />
            </State>
            <div className="sm:col-span-2">
              <State label="Development card">
                <DevelopmentCard d={DEVELOPMENTS[1]} className="max-w-sm" />
              </State>
            </div>
          </div>
          <Row label="Row layout">
            <ListingCard l={LISTINGS[5]} layout="row" className="max-w-xl" />
          </Row>
          <Row label="Facts">
            <Facts l={LISTINGS[0]} />
            <Facts l={LISTINGS[6]} />
          </Row>
          <Row label="Loading photo">
            <div className="skeleton aspect-[4/3] w-60" role="img" aria-label="Loading photo" />
          </Row>
          <Row label="Empty">
            <div className="w-full">
              <EmptyState icon={<Heart className="size-8" aria-hidden />} title="No saved homes" body="Tap the heart on any listing to keep it here." action={<Button size="sm">Xem tin đăng</Button>} />
            </div>
          </Row>
        </Block>

        <Block id="data" title="Data">
          <div className="grid gap-10 lg:grid-cols-2">
            <LineChart title="Price index, 12 tháng" labels={MONTHS} highlight="coal-harbour" series={AREA_INSIGHTS.map((a) => ({ id: a.id, name: a.name, values: a.index }))} />
            <div className="space-y-8">
              <div className="grid grid-cols-2 gap-6">
                <Stat value="$9.8B" label="Sold since 2004" />
                <Stat value="24" label="Median days to sell" />
              </div>
              <BarList rows={AREA_INSIGHTS.slice(0, 4).map((a, i) => ({ id: a.id, label: a.name, value: a.change, active: i === 1 }))} format={(n) => `${n.toFixed(1)}%`} />
              <div className="flex items-center gap-4 text-sm">
                <Sparkline values={AREA_INSIGHTS[0].index} /> Rising
                <Sparkline values={AREA_INSIGHTS[3].index} /> Falling
              </div>
            </div>
          </div>
          <div className="mt-10">
            <MapView listings={LISTINGS} activeId={pin} onSelect={setPin} className="aspect-[16/9]" label="Map component" />
          </div>
          <div className="mt-10">
            <Accordion
              defaultOpen="a"
              items={[
                { id: 'a', title: 'Open item', meta: 'October 2026', body: <p className="text-ink-2">Accordion body text.</p> },
                { id: 'b', title: 'Closed item', meta: 'July 2026', body: <p className="text-ink-2">More text.</p> },
              ]}
            />
          </div>
        </Block>

        <Block id="feedback" title="Feedback and overlays">
          <Row label="Triggers">
            <Button variant="outline" onClick={() => setModal(true)}>
              Open dialog
            </Button>
            <Button variant="outline" onClick={() => toast('Harbour Penthouse saved')}>
              Show toast
            </Button>
            <Button variant="outline" onClick={() => setPhoto(0)}>
              Open lightbox
            </Button>
          </Row>
          <Row label="Big word">
            <BigWord as="p">About</BigWord>
          </Row>
          <Row label="Logo mark">
            <LogoMark className="size-12" />
            <div className="bg-night p-2">
              <LogoMark className="size-12" tone="light" />
            </div>
            <SearchIcon className="size-6" strokeWidth={1.6} aria-label="Icon style: lucide, 1.6 stroke" />
          </Row>
        </Block>
      </Container>

      <Modal open={modal} onClose={() => setModal(false)} title="Delete this search?" description="“Kitsilano townhouses” and its alerts will be removed.">
        <div className="flex justify-end gap-3">
          <Button variant="ghost" onClick={() => setModal(false)}>
            Keep
          </Button>
          <Button onClick={() => setModal(false)}>Delete search</Button>
        </div>
      </Modal>
      <Lightbox images={LISTINGS[0].gallery} index={photo} onClose={() => setPhoto(null)} onIndex={setPhoto} />
    </>
  )
}

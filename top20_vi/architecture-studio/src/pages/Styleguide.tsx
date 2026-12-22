import { ArrowRight, Bookmark, Plus, X } from 'lucide-react'
import { motion } from 'motion/react'
import { useState, type ReactNode } from 'react'

import { Accordion } from '../components/Accordion'
import { Avatar } from '../components/Avatar'
import { BracketButton, BracketLabel, BracketLink } from '../components/BracketLink'
import { Button, ButtonArrow, ButtonLink, IconButton, type ButtonVariant } from '../components/Button'
import { Chip, Tag, type TagTone } from '../components/Chip'
import { CountUp } from '../components/CountUp'
import { EmptyState } from '../components/EmptyState'
import { ChoiceGroup, Field, FormMessage, Input, Select, Textarea } from '../components/Field'
import { GlassCard } from '../components/GlassCard'
import { Lightbox } from '../components/Lightbox'
import { Marquee } from '../components/Marquee'
import { MenuButton } from '../components/MenuButton'
import { MetaRow } from '../components/MetaRow'
import { Modal } from '../components/Modal'
import { NewsletterForm } from '../components/NewsletterForm'
import { PageHeader, SectionHeading } from '../components/PageHeader'
import { Photo } from '../components/Photo'
import { PostCard } from '../components/PostCard'
import { ProgressRing } from '../components/ProgressRing'
import { ProjectCard, ProjectRow } from '../components/ProjectCard'
import { ProjectPlate } from '../components/ProjectStack'
import { SaveButton } from '../components/SaveButton'
import { Segmented } from '../components/Segmented'
import { Spark } from '../components/Spark'
import { Sparkline } from '../components/Sparkline'
import { StatFigure } from '../components/StatFigure'
import { Stepper } from '../components/Stepper'
import { useToast } from '../components/Toast'
import { Wordmark } from '../components/Wordmark'
import { FAQS, POSTS, PROJECTS } from '../content'
import { cx } from '../lib/cx'
import { useDocumentTitle } from '../lib/useDocumentTitle'

// Token tables (mirror @theme in src/styles.css).
const COLORS = [
  { name: 'Paper', token: '--color-paper', hex: '#ffffff', use: 'Page background' },
  { name: 'Mist', token: '--color-mist', hex: '#f4f4f2', use: 'Cards, hover fills, image wells' },
  { name: 'Line', token: '--color-line', hex: '#e4e4e2', use: 'Hairlines and dividers' },
  { name: 'Line strong', token: '--color-line-strong', hex: '#cbcbc8', use: 'Input, chip and icon-button borders' },
  { name: 'Ink', token: '--color-ink', hex: '#0a0a0a', use: 'Text, solid buttons' },
  { name: 'Ink 2', token: '--color-ink-2', hex: '#262626', use: 'Solid hover, long-form body' },
  { name: 'Muted', token: '--color-muted', hex: '#5c5c5a', use: 'Secondary text (AA on paper)' },
  { name: 'Ash', token: '--color-ash', hex: '#8c8c8a', use: 'Second line of display titles; large text only' },
  { name: 'Night', token: '--color-night', hex: '#050505', use: 'Dark sections, menu, footer' },
  { name: 'Night 2', token: '--color-night-2', hex: '#141414', use: 'Raised surfaces on night' },
  { name: 'Night muted', token: '--color-night-muted', hex: '#a7a7a5', use: 'Secondary text on night' },
  { name: 'Concrete', token: '--color-concrete', hex: '#6b6b69', use: 'Solid grey stat card (white text AA)' },
  { name: 'Signal', token: '--color-signal', hex: '#ffe500', use: 'Project plates, highlights, focus on dark' },
  { name: 'Flare', token: '--color-flare', hex: '#ff5a1f', use: 'Sparks, second plate; fills only' },
  { name: 'Success', token: '--color-success', hex: '#17703a', use: 'Confirmations' },
  { name: 'Danger', token: '--color-danger', hex: '#b42318', use: 'Errors' },
]

function luminance(hex: string) {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255
    return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4)
  })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}
const contrast = (a: string, b: string) => {
  const [x, y] = [luminance(a), luminance(b)].sort((m, n) => n - m)
  return (x + 0.05) / (y + 0.05)
}

const TYPE = [
  { label: 'Hero figure', spec: 'Inter Tight 500, clamp(7rem → 15.5rem), −0.06em', node: <span className="font-figure text-[clamp(5rem,3rem+8vw,10rem)]">95</span> },
  { label: 'Display XL', spec: 'Inter Tight 500, clamp(2.6rem → 4.55rem), −0.045em, upper', node: <span className="font-display text-[clamp(2.6rem,0.5rem+4.6vw,4.55rem)]">Honest spaces</span> },
  { label: 'Page title', spec: 'clamp(2.75rem → 6rem)', node: <span className="font-display text-[clamp(2.75rem,1.4rem+3vw,4.5rem)]">Selected work</span> },
  { label: 'Plate', spec: 'clamp(1.9rem → 3.65rem), leading 0.9', node: <span className="font-display text-[2.6rem]">House 01</span> },
  { label: 'Statement', spec: 'Inter Tight 500, clamp(1.75rem → 3.1rem), sentence case', node: <span className="font-display text-[2rem] leading-[1.1] normal-case">Designed for light, built for living.</span> },
  { label: 'Body', spec: 'Inter 400, 16–17px, 1.55', node: <span className="text-[17px] text-muted">We draw the street before we draw the house.</span> },
  { label: 'Label', spec: 'Inter 600, 11px, 0.2em tracking, upper', node: <span className="label-track">Explore the work</span> },
]
const SPACING = [4, 8, 12, 16, 24, 32, 40, 64, 96, 128]
const RADII = [
  { name: 'xs', value: '8px', use: 'Small thumbnails' },
  { name: 'sm', value: '12px', use: 'Inputs, choice tiles' },
  { name: 'md', value: '18px', use: 'Photos, glass cards' },
  { name: 'lg', value: '26px', use: 'Plates, panels, dialogs' },
  { name: 'xl', value: '34px', use: 'Large feature blocks' },
  { name: 'full', value: '9999px', use: 'Buttons, chips (opt out of squircle with .round)' },
]
const SHADOWS = [
  { name: 'card', use: 'Plates, solid stat card' },
  { name: 'glass', use: 'Glass cards over photos' },
  { name: 'float', use: 'Dialogs, toasts' },
  { name: 'focus', use: 'Focused inputs' },
]
const MOTION = [
  { name: 'fast', value: '160ms', use: 'Hover colour, press' },
  { name: 'base', value: '320ms', use: 'Arrows, brackets, menu lines' },
  { name: 'slow', value: '700ms', use: 'Reveals, photo fades' },
  { name: 'count', value: '1400ms', use: 'Count-up figures' },
  { name: 'marquee', value: '42s', use: 'Typology band loop' },
  { name: 'ease-out-soft', value: 'cubic-bezier(0.22, 1, 0.36, 1)', use: 'Everything that enters' },
  { name: 'ease-in-out-soft', value: 'cubic-bezier(0.65, 0, 0.35, 1)', use: 'Menu curtain' },
]

const SECTIONS = [
  ['colour', 'Colour'],
  ['type', 'Type'],
  ['space', 'Spacing, radii, shadows'],
  ['motion', 'Motion'],
  ['buttons', 'Buttons'],
  ['links', 'Brackets and menu'],
  ['chips', 'Chips and tags'],
  ['forms', 'Form fields'],
  ['selection', 'Segmented and stepper'],
  ['cards', 'Cards'],
  ['figures', 'Figures and meta'],
  ['overlays', 'Overlays'],
  ['lists', 'Lists and empty'],
  ['bands', 'Bands and headers'],
] as const

const STATES = [undefined, 'hover', 'focus', 'pressed'] as const
const VARIANTS: ButtonVariant[] = ['solid', 'outline', 'ghost', 'signal', 'light', 'outline-light']

function Block({ id, title, children, dark }: { id: string; title: string; children: ReactNode; dark?: boolean }) {
  return (
    <section id={id} aria-labelledby={`${id}-h`} className="scroll-mt-24 border-t border-line py-14">
      <h2 id={`${id}-h`} className="font-display text-[clamp(2rem,1.5rem+1.5vw,3rem)]">
        {title}
      </h2>
      <div className={cx('mt-8', dark && 'on-dark rounded-[var(--radius-lg)] bg-night p-6 text-white')}>{children}</div>
    </section>
  )
}

function Cell({ label, children, className }: { label: string; children: ReactNode; className?: string }) {
  return (
    <div className={cx('flex flex-col items-start gap-3', className)}>
      <span className="text-[12px] text-muted">{label}</span>
      {children}
    </div>
  )
}

export function Styleguide() {
  useDocumentTitle('Style guide')
  const toast = useToast()
  const [modal, setModal] = useState(false)
  const [lightbox, setLightbox] = useState<number | null>(null)
  const [seg, setSeg] = useState<'grid' | 'list'>('grid')
  const [step, setStep] = useState(1)
  const [choice, setChoice] = useState('Nhà mới')
  const [chip, setChip] = useState(true)
  const [replay, setReplay] = useState(0)
  const p = PROJECTS[0]

  return (
    <>
      <PageHeader eyebrow="Design system" title={['Style guide', 'drawn with the real parts']} intro="Every token and component on the site, in every variant and state. Hover, focus and pressed states are pinned with a data-force attribute on the real component." />
      <div className="container-page grid gap-10 py-10 lg:grid-cols-[13rem_1fr]">
        <nav aria-label="Style guide sections" className="lg:sticky lg:top-24 lg:self-start">
          <ul className="flex flex-wrap gap-2 lg:flex-col lg:gap-0">
            {SECTIONS.map(([id, label]) => (
              <li key={id}>
                <a href={`#${id}`} className="inline-flex min-h-10 items-center rounded-full px-3 text-[14px] text-muted hover:bg-mist hover:text-ink lg:px-0 lg:hover:bg-transparent">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="min-w-0">
          <Block id="colour" title="Colour">
            <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {COLORS.map((c) => {
                const onWhite = contrast(c.hex, '#ffffff')
                const onInk = contrast(c.hex, '#0a0a0a')
                return (
                  <li key={c.token} className="overflow-hidden rounded-[var(--radius-md)] border border-line">
                    <div className="flex h-24 items-end justify-between p-3 text-[12px] font-medium" style={{ background: c.hex, color: onWhite > onInk ? '#fff' : '#0a0a0a' }}>
                      <span>Aa</span>
                      <span>{(onWhite > onInk ? onWhite : onInk).toFixed(1)}:1</span>
                    </div>
                    <div className="p-3">
                      <p className="font-medium">{c.name}</p>
                      <p className="text-[12px] text-muted">
                        <code>{c.hex}</code> <code>{c.token}</code>
                      </p>
                      <p className="mt-1 text-[12px] text-muted">{c.use}</p>
                    </div>
                  </li>
                )
              })}
            </ul>
          </Block>

          <Block id="type" title="Type">
            <p className="text-[15px] text-muted">Inter Tight for display and figures, Inter for text. Display is set upper-case, tight and medium weight.</p>
            <ul className="mt-8 divide-y divide-line border-y border-line">
              {TYPE.map((t) => (
                <li key={t.label} className="grid gap-3 py-6 md:grid-cols-[12rem_1fr] md:items-center">
                  <div>
                    <p className="font-medium">{t.label}</p>
                    <p className="text-[12px] text-muted">{t.spec}</p>
                  </div>
                  <div className="min-w-0 overflow-hidden">{t.node}</div>
                </li>
              ))}
            </ul>
          </Block>

          <Block id="space" title="Spacing, radii, shadows">
            <ul className="flex flex-wrap items-end gap-4">
              {SPACING.map((s) => (
                <li key={s} className="flex flex-col items-center gap-2">
                  <span className="block bg-signal" style={{ width: s, height: s }} />
                  <span className="text-[12px] text-muted tabular-nums">{s}</span>
                </li>
              ))}
            </ul>
            <ul className="mt-10 grid gap-4 sm:grid-cols-3 lg:grid-cols-6">
              {RADII.map((r) => (
                <li key={r.name}>
                  <div className={cx('h-24 border border-ink bg-mist', r.name === 'full' && 'round')} style={{ borderRadius: r.name === 'full' ? 9999 : `var(--radius-${r.name})` }} />
                  <p className="mt-2 font-medium">
                    {r.name} <span className="text-muted">{r.value}</span>
                  </p>
                  <p className="text-[12px] text-muted">{r.use}</p>
                </li>
              ))}
            </ul>
            <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {SHADOWS.map((s) => (
                <li key={s.name}>
                  <div className={cx('h-24 rounded-[var(--radius-md)]', s.name === 'glass' ? 'glass' : 'bg-paper')} style={{ boxShadow: `var(--shadow-${s.name})` }} />
                  <p className="mt-3 font-medium">{s.name}</p>
                  <p className="text-[12px] text-muted">{s.use}</p>
                </li>
              ))}
            </ul>
          </Block>

          <Block id="motion" title="Motion">
            <div className="flex flex-wrap items-center gap-4">
              <Button variant="outline" size="sm" onClick={() => setReplay((n) => n + 1)}>
                Replay
              </Button>
              <p className="text-[13px] text-muted">Motion respects the visitor’s reduced-motion setting: loops stop and count-ups jump to the value.</p>
            </div>
            <ul className="mt-8 grid gap-3">
              {MOTION.map((m, i) => (
                <li key={m.name} className="grid items-center gap-4 rounded-[var(--radius-sm)] border border-line p-4 md:grid-cols-[12rem_1fr_14rem]">
                  <div>
                    <p className="font-medium">{m.name}</p>
                    <p className="text-[12px] text-muted">{m.value}</p>
                  </div>
                  <div className="relative h-3 overflow-hidden rounded-full bg-mist">
                    <motion.span
                      key={`${m.name}-${replay}`}
                      className="round absolute top-0 left-0 block size-3 rounded-full bg-ink"
                      initial={{ left: '0%' }}
                      animate={{ left: 'calc(100% - 12px)' }}
                      transition={{ duration: [0.16, 0.32, 0.7, 1.4, 3, 0.7, 0.7][i], ease: i === 6 ? [0.65, 0, 0.35, 1] : [0.22, 1, 0.36, 1] }}
                    />
                  </div>
                  <p className="text-[12px] text-muted">{m.use}</p>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex items-end gap-10">
              <StatFigure key={replay} value={95} unit="%" size="md" bar={false} />
              <p className="text-[13px] text-muted">
                Count-up: <CountUp key={`c${replay}`} value={420} /> m²
              </p>
            </div>
          </Block>

          <Block id="buttons" title="Buttons">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[720px] border-separate border-spacing-y-3 text-left text-[12px] text-muted">
                <thead>
                  <tr>
                    <th scope="col" className="font-medium">
                      Variant
                    </th>
                    {['Default', 'Hover', 'Focus', 'Pressed', 'Disabled', 'Loading'].map((h) => (
                      <th key={h} scope="col" className="font-medium">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {VARIANTS.map((v) => {
                    const dark = v === 'light' || v === 'outline-light'
                    return (
                      <tr key={v} className={dark ? 'on-dark' : undefined}>
                        <th scope="row" className="pr-4 font-medium text-ink">
                          {v}
                        </th>
                        {[...STATES, 'disabled', 'loading'].map((s) => (
                          <td key={String(s)} className={cx('p-2', dark && 'bg-night first:rounded-l-[var(--radius-sm)]')}>
                            <Button variant={v} size="sm" force={s === 'disabled' || s === 'loading' ? undefined : (s as (typeof STATES)[number])} disabled={s === 'disabled'} loading={s === 'loading'} tabIndex={-1}>
                              Button
                            </Button>
                          </td>
                        ))}
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
            <div className="mt-8 flex flex-wrap items-end gap-6">
              <Cell label="Sizes sm / md / lg">
                <div className="flex flex-wrap items-center gap-3">
                  <Button size="sm">Small</Button>
                  <Button size="md">Medium</Button>
                  <Button size="lg">Large</Button>
                </div>
              </Cell>
              <Cell label="With arrow (link)">
                <ButtonLink to="/work" iconRight={<ButtonArrow />}>
                  <span className="label-track">View</span>
                </ButtonLink>
              </Cell>
              <Cell label="With icon">
                <Button variant="outline" icon={<Plus className="size-4" aria-hidden />}>
                  Add
                </Button>
              </Cell>
            </div>
            <div className="mt-8 flex flex-wrap items-end gap-6">
              {(['default', 'ink'] as const).map((tone) =>
                STATES.map((s) => (
                  <Cell key={`${tone}-${s}`} label={`Icon ${tone} ${s ?? 'default'}`}>
                    <IconButton tone={tone} force={s} aria-label="Next" tabIndex={-1}>
                      <ArrowRight className="size-4" />
                    </IconButton>
                  </Cell>
                )),
              )}
              <Cell label="Icon disabled">
                <IconButton aria-label="Next" disabled>
                  <ArrowRight className="size-4" />
                </IconButton>
              </Cell>
              <Cell label="Save (live)">
                <SaveButton slug={p.slug} name={p.name} />
              </Cell>
            </div>
            <div className="on-dark mt-6 flex flex-wrap gap-6 rounded-[var(--radius-lg)] bg-night p-6">
              {STATES.map((s) => (
                <div key={String(s)} className="flex flex-col items-start gap-3">
                  <span className="text-[12px] text-night-muted">Glass {s ?? 'default'}</span>
                  <IconButton tone="glass" force={s} aria-label="Save" tabIndex={-1}>
                    <Bookmark className="size-4" />
                  </IconButton>
                </div>
              ))}
              <div className="flex flex-col items-start gap-3">
                <span className="text-[12px] text-night-muted">Glass pressed on</span>
                <IconButton tone="glass" aria-pressed aria-label="Saved" tabIndex={-1}>
                  <Bookmark className="size-4" fill="currentColor" />
                </IconButton>
              </div>
            </div>
          </Block>

          <Block id="links" title="Brackets and menu">
            <div className="flex flex-wrap gap-10">
              {([undefined, 'hover', 'focus'] as const).map((s) => (
                <Cell key={String(s)} label={`Bracket link ${s ?? 'default'}`}>
                  <BracketLink to="/work" force={s} tabIndex={s ? -1 : undefined}>
                    Explore the work
                  </BracketLink>
                </Cell>
              ))}
              <Cell label="Bracket button disabled">
                <BracketButton disabled>Xem công trình</BracketButton>
              </Cell>
              <Cell label="Bracket label (static)">
                <BracketLabel>Our approach</BracketLabel>
              </Cell>
              <Cell label="Text link">
                <a href="#links" className="link-underline inline-flex min-h-10 items-center font-medium">
                  studio@plinth.example
                </a>
              </Cell>
            </div>
            <div className="mt-10 flex flex-wrap items-end gap-10">
              {([undefined, 'hover', 'focus'] as const).map((s) => (
                <Cell key={String(s)} label={`Menu hero ${s ?? 'default'}`}>
                  <MenuButton size="hero" open={false} force={s} tabIndex={-1} />
                </Cell>
              ))}
              <Cell label="Menu small">
                <MenuButton open={false} onClick={() => window.dispatchEvent(new Event('plinth:open-menu'))} />
              </Cell>
              <Cell label="Wordmark">
                <Wordmark />
              </Cell>
              <Cell label="Spark">
                <Spark className="size-8" />
              </Cell>
            </div>
          </Block>

          <Block id="chips" title="Chips and tags">
            <div className="flex flex-wrap gap-6">
              <Cell label="Chip default">
                <Chip count={8} tabIndex={-1}>
                  Residential
                </Chip>
              </Cell>
              <Cell label="Chip hover">
                <Chip count={8} force="hover" tabIndex={-1}>
                  Residential
                </Chip>
              </Cell>
              <Cell label="Chip focus">
                <Chip count={8} force="focus" tabIndex={-1}>
                  Residential
                </Chip>
              </Cell>
              <Cell label="Chip active (live toggle)">
                <Chip count={3} active={chip} onClick={() => setChip((c) => !c)}>
                  Cultural
                </Chip>
              </Cell>
              <Cell label="Chip disabled">
                <Chip disabled>Workplace</Chip>
              </Cell>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              {(['signal', 'outline', 'ink', 'flare', 'mist'] as TagTone[]).map((t) => (
                <Tag key={t} tone={t}>
                  {t}
                </Tag>
              ))}
              <Tag size="sm">small</Tag>
            </div>
            <div className="on-dark mt-6 flex flex-wrap gap-3 rounded-[var(--radius-lg)] bg-night p-6">
              <Tag tone="glass">glass</Tag>
              <Chip tone="light" count={2}>
                On dark
              </Chip>
              <Chip tone="light" active count={2}>
                On dark active
              </Chip>
            </div>
          </Block>

          <Block id="forms" title="Form fields">
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              <Field label="Default" hint="Hint text">
                {(a) => <Input {...a} placeholder="Thảo Điền, TP.HCM" />}
              </Field>
              <Field label="Hover">
                {(a) => <Input {...a} force="hover" defaultValue="Kamakura" />}
              </Field>
              <Field label="Focus">
                {(a) => <Input {...a} force="focus" defaultValue="Kamakura" />}
              </Field>
              <Field label="Error" error="Enter a valid email address.">
                {(a) => <Input {...a} defaultValue="aiko@" />}
              </Field>
              <Field label="Disabled">
                {(a) => <Input {...a} disabled defaultValue="Not editable" />}
              </Field>
              <Field label="Select" optional>
                {(a) => (
                  <Select {...a} defaultValue="">
                    <option value="">Chọn khoảng</option>
                    <option>Under ¥50m</option>
                  </Select>
                )}
              </Field>
              <Field label="Textarea" className="md:col-span-2" hint="0 / 3,000 characters">
                {(a) => <Textarea {...a} rows={3} placeholder="Tell us about it" />}
              </Field>
              <Field label="Range">
                {(a) => <input {...a} type="range" min={0} max={100} defaultValue={40} className="h-10 w-full accent-ink" />}
              </Field>
            </div>
            <div className="mt-8 grid gap-6 lg:grid-cols-2">
              <ChoiceGroup name="sg-choice" label="Choice tiles" options={['Nhà mới', 'Interior', 'Hospitality', 'Workplace']} value={choice} onChange={setChoice} />
              <ChoiceGroup name="sg-choice-err" label="Choice tiles, error" options={['I have a site', 'Just exploring']} value="" onChange={() => {}} error="Choose where you are with the site." />
            </div>
            <div className="mt-8 grid gap-3 md:grid-cols-2">
              <FormMessage tone="error">Please check the highlighted fields.</FormMessage>
              <FormMessage tone="success">Đã nhận đề bài. Your reference is PL-7K2Q9A.</FormMessage>
            </div>
            <div className="on-dark mt-8 max-w-md rounded-[var(--radius-lg)] bg-night p-6">
              <NewsletterForm />
            </div>
          </Block>

          <Block id="selection" title="Segmented and stepper">
            <div className="flex flex-wrap items-center gap-8">
              <Segmented
                label="Layout"
                value={seg}
                onChange={setSeg}
                options={[
                  { value: 'grid', label: 'Grid' },
                  { value: 'list', label: 'Index' },
                ]}
              />
              <ProgressRing value={0.4} label="2/5" tone="ink" />
            </div>
            <div className="mt-8 max-w-2xl">
              <Stepper steps={['Project', 'Scope', 'You', 'Review']} current={step} onSelect={setStep} />
              <div className="mt-4 flex gap-2">
                <Button size="sm" variant="outline" onClick={() => setStep((s) => Math.max(0, s - 1))}>
                  Quay lại
                </Button>
                <Button size="sm" onClick={() => setStep((s) => Math.min(3, s + 1))}>
                  Next step
                </Button>
              </div>
            </div>
          </Block>

          <Block id="cards" title="Cards">
            <div className="grid gap-8 md:grid-cols-3">
              <Cell label="Project card default">
                <ProjectCard project={PROJECTS[1]} className="w-full" />
              </Cell>
              <Cell label="Project card hover">
                <ProjectCard project={PROJECTS[2]} force="hover" className="w-full" />
              </Cell>
              <Cell label="Project card focus">
                <ProjectCard project={PROJECTS[3]} force="focus" className="w-full" />
              </Cell>
            </div>
            <div className="mt-10 grid gap-8 md:grid-cols-3">
              {PROJECTS.slice(0, 3).map((q) => (
                <Cell key={q.slug} label={`Plate ${q.tone}`}>
                  <ProjectPlate project={q} className="w-full" />
                </Cell>
              ))}
            </div>
            <div className="mt-10 grid gap-8 md:grid-cols-2">
              <Cell label="Post card">
                <PostCard post={POSTS[0]} className="w-full" />
              </Cell>
              <div className="flex flex-col gap-6">
                <Cell label="Photo loading (skeleton)">
                  <div className="skeleton aspect-[16/9] w-full rounded-[var(--radius-md)]" />
                </Cell>
                <Cell label="Avatars">
                  <div className="flex items-center gap-3">
                    <Avatar photo="personA" size={64} />
                    <Avatar photo="personD" size={48} />
                    <Avatar photo="personE" size={36} />
                  </div>
                </Cell>
              </div>
            </div>
            <div className="relative mt-10 overflow-hidden rounded-[var(--radius-lg)]">
              <Photo photo="monolith" grade className="aspect-[21/9]" />
              <div className="absolute inset-0 flex flex-wrap items-center justify-center gap-6 p-6">
                <GlassCard className="w-[320px]">
                  <div className="flex items-start gap-4">
                    <Avatar photo="personA" size={44} className="rounded-[var(--radius-xs)]" />
                    <p className="text-[13px] leading-snug text-white/90">{p.quote}</p>
                  </div>
                  <div className="mt-4 flex items-end justify-between">
                    <p className="flex items-baseline gap-3">
                      <span className="font-figure text-[2.4rem] leading-none">{p.index}</span>
                      <span className="text-[13px]">{p.name}</span>
                    </p>
                    <Sparkline />
                  </div>
                </GlassCard>
                <GlassCard tone="ash" className="w-[240px]">
                  <p className="font-figure text-[3.6rem] leading-none">95%</p>
                  <div className="mt-3 flex items-center justify-between text-[13px]">
                    Daylight access <ProgressRing value={1 / 3} label="1/03" />
                  </div>
                </GlassCard>
              </div>
            </div>
          </Block>

          <Block id="figures" title="Figures and meta">
            <div className="grid gap-12 md:grid-cols-3">
              <StatFigure value={95} unit="%" size="lg" />
              <StatFigure value={70} unit="%" size="lg" bar={false} />
              <StatFigure value={420} unit="m²" size="md" bar={false} />
            </div>
            <MetaRow
              tone="ink"
              className="mt-12"
              items={[
                { label: 'Project', value: p.name },
                { label: 'Location', value: `${p.city}, ${p.country}` },
                { label: 'Area', value: `${p.area} m²` },
                { label: 'Year', value: `${p.year}` },
              ]}
            />
            <div className="on-dark mt-6 rounded-[var(--radius-lg)] bg-night p-6 text-white">
              <MetaRow items={p.principles.map(([k]) => ({ label: k, value: k }))} />
            </div>
          </Block>

          <Block id="overlays" title="Overlays">
            <div className="flex flex-wrap gap-3">
              <Button onClick={() => setModal(true)}>Open modal</Button>
              <Button variant="outline" onClick={() => setLightbox(0)}>
                Open lightbox
              </Button>
              <Button variant="outline" onClick={() => window.dispatchEvent(new Event('plinth:open-menu'))}>
                Open menu
              </Button>
              <Button variant="signal" onClick={() => toast('Casa Noma saved')}>
                Show toast
              </Button>
            </div>
            <Modal open={modal} onĐóng={() => setModal(false)} title="A dialog" description="Focus is trapped here; Escape closes and focus returns to the button.">
              <div className="flex flex-col gap-5">
                <Field label="Your name">{(a) => <Input {...a} data-autofocus />}</Field>
                <div className="flex gap-3">
                  <Button onClick={() => setModal(false)}>Confirm</Button>
                  <Button variant="ghost" icon={<X className="size-4" aria-hidden />} onClick={() => setModal(false)}>
                    Cancel
                  </Button>
                </div>
              </div>
            </Modal>
            <Lightbox photos={p.gallery} index={lightbox} onIndex={setLightbox} onĐóng={() => setLightbox(null)} title={p.name} />
          </Block>

          <Block id="lists" title="Lists and empty">
            <Accordion items={FAQS.slice(0, 3).map((f, i) => ({ id: `sg-${i}`, title: f.q, body: f.a }))} defaultOpen="sg-0" />
            <ul className="mt-10 border-t border-line">
              {PROJECTS.slice(0, 2).map((q) => (
                <ProjectRow key={q.slug} project={q} />
              ))}
            </ul>
            <EmptyState className="mt-10" title="Nothing saved yet" body="Use the bookmark on any project to keep it here." action={<Button variant="outline">Xem tất cả công trình</Button>} />
          </Block>

          <Block id="bands" title="Bands and headers">
            <SectionHeading title="Section heading" eyebrow="Eyebrow" action={<BracketLink to="/work">Tất cả công trình</BracketLink>} />
          </Block>
        </div>
      </div>
      <Marquee />
    </>
  )
}

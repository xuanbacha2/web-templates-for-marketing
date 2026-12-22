import { ArrowRight, Plus } from 'lucide-react'
import { motion } from 'motion/react'
import { useEffect, useState, type ReactNode } from 'react'

import { Accordion } from '../components/Accordion'
import { ArrowButton, ArrowLink } from '../components/ArrowLink'
import { Button, IconButton, type Variant } from '../components/Button'
import { Chip } from '../components/Chip'
import { Display, Eyebrow } from '../components/Display'
import { EmptyState } from '../components/EmptyState'
import { ChoiceGroup, SelectField, TextArea, TextField } from '../components/Field'
import { Modal } from '../components/Modal'
import { NewsletterForm } from '../components/NewsletterForm'
import { PostCard } from '../components/PostCard'
import { ProductCard, ProductCardSkeleton } from '../components/ProductCard'
import { ProjectCard } from '../components/ProjectCard'
import { QtyStepper } from '../components/QtyStepper'
import { StepCard } from '../components/StepCard'
import { Stepper } from '../components/Stepper'
import { SwatchGroup } from '../components/Swatch'
import { useToast } from '../components/Toast'
import { CONSULT, POSTS, PRODUCTS, PROJECTS, STEPS } from '../content'
import { cx } from '../lib/cx'
import { useDocumentTitle } from '../lib/useDocumentTitle'

const COLORS: { token: string; use: string }[] = [
  { token: 'paper', use: 'Page background' },
  { token: 'linen', use: 'Quiet section fill' },
  { token: 'sand', use: 'Image wells, warm band' },
  { token: 'line', use: 'Hairlines' },
  { token: 'line-strong', use: 'Field underlines, outlines' },
  { token: 'ink', use: 'Headings and body' },
  { token: 'ink-2', use: 'Secondary body' },
  { token: 'muted', use: 'Captions, meta (AA on paper and linen)' },
  { token: 'oak', use: 'Decorative accent, no text' },
  { token: 'oak-deep', use: 'Accent text on sand' },
  { token: 'espresso', use: 'Dark sections, solid buttons' },
  { token: 'espresso-2', use: 'Header band over photos' },
  { token: 'cream', use: 'Text on espresso' },
  { token: 'cream-muted', use: 'Secondary text on espresso' },
  { token: 'success', use: 'Confirmations' },
  { token: 'danger', use: 'Errors' },
]

const TYPE = [
  { name: 'Display XL', cls: 'font-display text-[clamp(3.4rem,1.1rem+8.2vw,9.5rem)]', sample: 'Mood.', note: 'Bodoni Moda 400, upper case, 0.94' },
  { name: 'Display L', cls: 'font-display text-[clamp(2.5rem,1.3rem+4.2vw,5.5rem)]', sample: '{D}esign with', note: 'With a Pinyon Script swash capital' },
  { name: 'Display M', cls: 'font-display text-[clamp(2.125rem,1.4rem+2.6vw,3.75rem)]', sample: 'Our approach', note: 'Section titles' },
  { name: 'Title', cls: 'font-serif text-[1.5rem] uppercase', sample: 'Discovery & visioning', note: 'Card titles' },
  { name: 'Lede', cls: 'text-[17px] leading-relaxed', sample: 'We believe a room is how it makes you feel.', note: 'Figtree 400 / 17' },
  { name: 'Body', cls: 'text-[15.5px] leading-[1.6] text-ink-2', sample: 'Layers of light, form and material.', note: 'Figtree 400 / 15.5' },
  { name: 'Label', cls: 'label-track', sample: 'Learn more', note: 'Figtree 500 / 12, tracked 0.14em' },
  { name: 'Caption', cls: 'text-[13px] text-muted', sample: 'Lüneburg Heath · 2026', note: 'Figtree 400 / 13' },
]

const SPACING = [4, 8, 12, 16, 24, 32, 48, 64, 96, 128]
const RADII = [
  { name: 'none', v: '0px', note: 'Images, cards, buttons' },
  { name: 'sm', v: '4px', note: 'Rare inner chips' },
  { name: 'full', v: '999px', note: 'Swatches, icon buttons, counts' },
  { name: 'arch', v: '999px 999px 0 0', note: 'Arched image crops' },
]
const SHADOWS = ['card', 'float', 'inset']
const MOTION = [
  { name: 'fast', ms: 160, ease: 'out-soft' },
  { name: 'base', ms: 320, ease: 'out-soft' },
  { name: 'slow', ms: 800, ease: 'out-soft' },
  { name: 'drift', ms: 24000, ease: 'in-out-soft', note: 'Hero photo, alternate' },
]

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-h`} className="scroll-mt-24 border-t border-line py-16">
      <h2 id={`${id}-h`} className="font-display text-[2rem]">
        {title}
      </h2>
      <div className="mt-10">{children}</div>
    </section>
  )
}

function Row({ label, children, dark }: { label: string; children: ReactNode; dark?: boolean }) {
  return (
    <div className={cx('grid gap-4 border-b border-line py-6 md:grid-cols-[10rem_1fr] md:items-center', dark && 'on-dark -mx-5 border-0 bg-espresso px-5 text-cream md:mx-0')}>
      <p className={cx('label-track', dark ? 'text-cream-muted' : 'text-muted')}>{label}</p>
      <div className="flex flex-wrap items-center gap-4">{children}</div>
    </div>
  )
}

function Swatch({ token, use }: { token: string; use: string }) {
  const [hex, setHex] = useState('')
  useEffect(() => setHex(getComputedStyle(document.documentElement).getPropertyValue(`--color-${token}`).trim()), [token])
  return (
    <li>
      <div className="h-20 border border-line" style={{ background: `var(--color-${token})` }} />
      <p className="mt-2 text-[14px] font-medium">{token}</p>
      <p className="font-mono text-[12px] text-muted uppercase">{hex}</p>
      <p className="text-[12px] text-muted">{use}</p>
    </li>
  )
}

const STATES = ['default', 'hover', 'focus', 'pressed'] as const

export function Styleguide() {
  useDocumentTitle('Style guide')
  const toast = useToast()
  const [replay, setReplay] = useState(0)
  const [modal, setModal] = useState(false)
  const [choice, setChoice] = useState(CONSULT.rooms[0])
  const [finish, setFinish] = useState(PRODUCTS[0].finishes[0].name)
  const [qty, setQty] = useState(2)
  const [chips, setChips] = useState(true)
  const nav = ['colour', 'type', 'space', 'motion', 'buttons', 'links', 'forms', 'cards', 'feedback']

  return (
    <div className="container-page pt-16 pb-28">
      <Eyebrow>Design system</Eyebrow>
      <Display as="h1" lines={['{S}tyle guide']} size="lg" className="mt-4" />
      <p className="mt-6 max-w-xl text-[15.5px] text-ink-2">Tokens and components rendered by the same code the site uses. Hover, focus and pressed states are pinned with a data-force attribute on the real component.</p>
      <nav aria-label="Style guide sections" className="mt-10 flex flex-wrap gap-2">
        {nav.map((n) => (
          <a key={n} href={`#${n}`} className="inline-flex min-h-10 items-center border border-line-strong px-4 text-[14px] capitalize hover:border-ink">
            {n}
          </a>
        ))}
      </nav>

      <Section id="colour" title="Colour">
        <ul className="grid grid-cols-2 gap-6 sm:grid-cols-4 lg:grid-cols-8">
          {COLORS.map((c) => (
            <Swatch key={c.token} {...c} />
          ))}
        </ul>
      </Section>

      <Section id="type" title="Type">
        <div className="divide-y divide-line">
          {TYPE.map((t) => (
            <div key={t.name} className="grid gap-3 py-6 md:grid-cols-[10rem_1fr] md:items-baseline">
              <div>
                <p className="label-track text-muted">{t.name}</p>
                <p className="mt-1 text-[12px] text-muted">{t.note}</p>
              </div>
              {t.cls.includes('font-display') ? <Display as="p" lines={[t.sample]} className={t.cls} /> : <p className={t.cls}>{t.sample}</p>}
            </div>
          ))}
        </div>
      </Section>

      <Section id="space" title="Spacing, radii, shadows">
        <div className="flex flex-wrap items-end gap-5">
          {SPACING.map((s) => (
            <div key={s} className="flex flex-col items-center gap-2">
              <div className="bg-oak" style={{ width: s, height: s }} />
              <span className="text-[12px] text-muted tabular-nums">{s}</span>
            </div>
          ))}
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-4">
          {RADII.map((r) => (
            <div key={r.name}>
              <div className="h-24 bg-sand" style={{ borderRadius: r.v }} />
              <p className="mt-2 text-[14px] font-medium">{r.name}</p>
              <p className="text-[12px] text-muted">
                {r.v} · {r.note}
              </p>
            </div>
          ))}
        </div>
        <div className="mt-12 grid gap-8 bg-linen p-8 sm:grid-cols-3">
          {SHADOWS.map((s) => (
            <div key={s} className="h-24 bg-paper p-4 text-[14px]" style={{ boxShadow: `var(--shadow-${s})` }}>
              shadow-{s}
            </div>
          ))}
        </div>
      </Section>

      <Section id="motion" title="Motion">
        <div className="mb-8 flex items-center gap-4">
          <Button variant="outline" size="sm" onClick={() => setReplay((n) => n + 1)}>
            Replay
          </Button>
          <p className="text-[13px] text-muted">Off when the visitor asks for reduced motion.</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {MOTION.map((m) => (
            <div key={m.name} className="border border-line p-5">
              <p className="text-[14px] font-medium">duration-{m.name}</p>
              <p className="text-[12px] text-muted">
                {m.ms} ms · ease-{m.ease} {m.note && `· ${m.note}`}
              </p>
              <div className="mt-5 h-2 bg-sand">
                <motion.div
                  key={replay}
                  className="h-full bg-espresso"
                  initial={{ width: '0%' }}
                  animate={{ width: '100%' }}
                  transition={{ duration: Math.min(m.ms, 3000) / 1000, ease: m.ease === 'out-soft' ? [0.22, 1, 0.36, 1] : [0.65, 0, 0.35, 1] }}
                />
              </div>
            </div>
          ))}
          <div className="border border-line p-5">
            <p className="text-[14px] font-medium">fade-up (Reveal)</p>
            <p className="text-[12px] text-muted">800 ms, 18 px rise</p>
            <div key={replay} className="mt-4 h-10 animate-fade-up bg-oak" />
          </div>
          <div className="border border-line p-5">
            <p className="text-[14px] font-medium">bob</p>
            <p className="text-[12px] text-muted">2.4 s scroll hint</p>
            <ArrowRight className="mt-4 size-5 rotate-90 animate-bob" aria-hidden />
          </div>
        </div>
      </Section>

      <Section id="buttons" title="Buttons">
        {(['solid', 'outline', 'ghost'] as Variant[]).map((v) => (
          <Row key={v} label={v}>
            {STATES.map((s) => (
              <Button key={s} variant={v} data-force={s === 'default' ? undefined : s}>
                {s}
              </Button>
            ))}
            <Button variant={v} disabled>
              disabled
            </Button>
            <Button variant={v} loading>
              loading
            </Button>
            <Button variant={v} icon>
              with arrow
            </Button>
          </Row>
        ))}
        {(['light', 'outline-light'] as Variant[]).map((v) => (
          <Row key={v} label={v} dark>
            {STATES.map((s) => (
              <Button key={s} variant={v} data-force={s === 'default' ? undefined : s}>
                {s}
              </Button>
            ))}
            <Button variant={v} disabled>
              disabled
            </Button>
            <Button variant={v} loading>
              loading
            </Button>
          </Row>
        ))}
        <Row label="Sizes">
          <Button size="sm">small</Button>
          <Button size="md">medium</Button>
          <Button size="lg">large</Button>
        </Row>
        <Row label="Icon button">
          {STATES.slice(0, 3).map((s) => (
            <IconButton key={s} aria-label={`Add, ${s}`} data-force={s === 'default' ? undefined : s}>
              <Plus className="size-4" strokeWidth={1.5} />
            </IconButton>
          ))}
          <IconButton aria-label="Add, disabled" disabled>
            <Plus className="size-4" strokeWidth={1.5} />
          </IconButton>
        </Row>
        <Row label="Icon on dark" dark>
          {STATES.slice(0, 3).map((s) => (
            <IconButton key={s} tone="light" aria-label={`Next, ${s}`} data-force={s === 'default' ? undefined : s}>
              <ArrowRight className="size-4" strokeWidth={1.5} />
            </IconButton>
          ))}
        </Row>
      </Section>

      <Section id="links" title="Links and chips">
        <Row label="Arrow link">
          <ArrowLink to="/studio">Default</ArrowLink>
          <ArrowLink to="/studio" data-force="hover">
            Hover
          </ArrowLink>
          <ArrowLink to="/studio" data-force="focus">
            Focus
          </ArrowLink>
          <ArrowButton disabled>Disabled</ArrowButton>
        </Row>
        <Row label="Arrow on dark" dark>
          <ArrowLink to="/consultation" tone="light">
            Get in touch
          </ArrowLink>
          <ArrowLink to="/consultation" tone="light" data-force="hover">
            Hover
          </ArrowLink>
        </Row>
        <Row label="Text link">
          <a href="#links" className="link-underline inline-flex min-h-10 items-center">
            Default
          </a>
          <a href="#links" className="link-underline inline-flex min-h-10 items-center" data-force="hover">
            Hover
          </a>
        </Row>
        <Row label="Chip">
          <Chip>Default</Chip>
          <Chip data-force="hover">Hover</Chip>
          <Chip data-force="focus">Focus</Chip>
          <Chip active={chips} onClick={() => setChips((c) => !c)} count={4}>
            Toggle me
          </Chip>
          <Chip disabled>Disabled</Chip>
        </Row>
      </Section>

      <Section id="forms" title="Forms">
        <div className="grid gap-10 md:grid-cols-2">
          <TextField label="Mặc định" placeholder="Nguyễn Thu Hà" />
          <TextField label="Hover" placeholder="Pinned hover" data-force="hover" />
          <TextField label="Filled" defaultValue="studio@haldehaus.com" />
          <TextField label="Error" defaultValue="ines@" error="Enter a valid email address." />
          <TextField label="Disabled" disabled defaultValue="Not editable" />
          <TextField label="With hint" optional hint="We only call about your booking." />
          <SelectField label="Select" options={CONSULT.budgets} placeholder="Chọn một" />
          <SelectField label="Select, error" options={CONSULT.budgets} placeholder="Chọn một" error="Choose a budget range." />
          <TextArea label="Text area" placeholder="Plans, dimensions…" className="md:col-span-2" />
        </div>
        <div className="mt-12 grid gap-10 md:grid-cols-2">
          <ChoiceGroup label="Choice group" name="sg-room" options={CONSULT.rooms} value={choice} onChange={setChoice} />
          <ChoiceGroup label="Choice group, error" name="sg-room-err" options={CONSULT.rooms.slice(0, 3)} value="" onChange={() => {}} error="Choose the space you are planning." />
          <SwatchGroup finishes={PRODUCTS[0].finishes} value={finish} onChange={setFinish} />
          <div className="flex flex-wrap items-center gap-6">
            <QtyStepper value={qty} onChange={setQty} label="Quantity" />
            <QtyStepper value={1} onChange={() => {}} label="Quantity at minimum" />
          </div>
          <div className="md:col-span-2">
            <Stepper steps={['Dự án của bạn', 'Ngày và giờ', 'Thông tin của bạn']} current={1} onSelect={() => {}} />
          </div>
          <div className="bg-espresso p-8 md:col-span-2">
            <NewsletterForm />
          </div>
        </div>
      </Section>

      <Section id="cards" title="Cards">
        <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
          <ProductCard product={PRODUCTS[0]} />
          <ProductCard product={PRODUCTS[1]} forceHover />
          <ProductCardSkeleton />
          <div>
            <div className="skeleton aspect-[4/5]" aria-hidden />
            <p className="mt-3 text-[13px] text-muted">Photo, loading</p>
          </div>
        </div>
        <div className="mt-14 grid gap-10 md:grid-cols-2">
          <ProjectCard project={PROJECTS[1]} ratio="5 / 4" index={1} />
          <PostCard post={POSTS[1]} />
        </div>
        <div className="mt-14 grid gap-10 bg-espresso p-8 md:grid-cols-2 md:p-12">
          <StepCard step={STEPS[0]} total={STEPS.length} />
          <StepCard step={STEPS[3]} total={STEPS.length} />
        </div>
      </Section>

      <Section id="feedback" title="Feedback and overlays">
        <div className="flex flex-wrap gap-4">
          <Button variant="outline" onClick={() => toast('Ora Sofa added to your quote list')}>
            Show toast
          </Button>
          <Button variant="outline" onClick={() => setModal(true)}>
            Open modal
          </Button>
        </div>
        <Accordion className="mt-10 max-w-2xl" items={CONSULT.faq.slice(0, 3)} />
        <EmptyState className="mt-10" title="Your quote list is empty" body="Add pieces from the collection and send them to us in one request." action={<Button variant="outline">Browse</Button>} />
        <Modal open={modal} onClose={() => setModal(false)} title="Modal title" description="Focus is trapped inside; Escape closes and returns focus.">
          <TextField label="A field inside" data-autofocus />
          <div className="mt-8 flex justify-end gap-3">
            <Button variant="ghost" onClick={() => setModal(false)}>
              Cancel
            </Button>
            <Button onClick={() => setModal(false)}>Confirm</Button>
          </div>
        </Modal>
      </Section>
    </div>
  )
}

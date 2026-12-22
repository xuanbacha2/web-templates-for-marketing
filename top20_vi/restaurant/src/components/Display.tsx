import { AlertCircle, ArrowRight, ArrowUpRight, CheckCircle2, Info, Minus, Plus } from 'lucide-react'
import { useLayoutEffect, useRef, useState, type ImgHTMLAttributes, type ReactNode } from 'react'
import { Link } from 'react-router'

import { cx } from '../lib/cx'
import type { Force } from './Button'

/**
 * The giant uppercase wordmark. It measures itself and sets the font size so
 * the letters run exactly edge to edge of their container at every width.
 */
export function Wordmark({ text, className, tone = 'text-rust', as: Tag = 'p' }: { text: string; className?: string; tone?: string; as?: 'h1' | 'p' | 'span' }) {
  const box = useRef<HTMLDivElement>(null)
  const measure = useRef<HTMLSpanElement>(null)
  const [size, setSize] = useState<number | null>(null)
  useLayoutEffect(() => {
    const fit = () => {
      if (!box.current || !measure.current) return
      const w = measure.current.getBoundingClientRect().width
      if (w > 0) setSize((100 * box.current.clientWidth) / w)
    }
    fit()
    const ro = new ResizeObserver(fit)
    if (box.current) ro.observe(box.current)
    document.fonts?.ready.then(fit).catch(() => {})
    return () => ro.disconnect()
  }, [text])
  return (
    <div ref={box} className={cx('relative w-full', className)}>
      <span aria-hidden className="pointer-events-none invisible absolute inset-0 overflow-hidden">
        <span ref={measure} className="wordmark absolute top-0 left-0 whitespace-nowrap text-[100px]">
          {text}
        </span>
      </span>
      <Tag className={cx('wordmark block whitespace-nowrap', tone)} style={{ fontSize: size ? `${size}px` : 'var(--text-wordmark)' }}>
        {text}
      </Tag>
    </div>
  )
}

/** The white hand-drawn line with a loop that crosses the hero. */
export function Swoosh({ className, stroke = 'var(--color-paper)' }: { className?: string; stroke?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 1440 280" className={cx('pointer-events-none', className)} fill="none">
      <path
        d="M-10 118 C 210 112, 440 124, 604 176 C 690 210, 724 268, 678 268 C 628 268, 626 204, 676 162 C 740 112, 900 118, 1100 150 C 1250 175, 1350 226, 1450 244"
        stroke={stroke}
        strokeWidth="6"
        strokeLinecap="round"
        pathLength={1}
        strokeDasharray="1"
        className="animate-draw"
      />
    </svg>
  )
}

/** Soft rust waves drawn behind the open menu row. */
export function Waves({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 1440 180" preserveAspectRatio="none" className={cx('pointer-events-none', className)} fill="none">
      <path d="M-20 120 C 200 10, 420 20, 640 110 S 1080 210, 1460 60" stroke="var(--color-rust-soft)" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
      <path d="M1180 -10 C 1230 60, 1290 120, 1330 190" stroke="var(--color-rust-soft)" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
      <path d="M-20 40 C 120 60, 210 130, 260 190" stroke="var(--color-rust-soft)" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
    </svg>
  )
}

/** Small sentence-case label on the left, uppercase heading on the right. */
export function SectionHead({ eyebrow, heading, id, children, className }: { eyebrow: string; heading: ReactNode; id?: string; children?: ReactNode; className?: string }) {
  return (
    <div className={cx('grid gap-3 md:grid-cols-2 md:gap-5', className)}>
      <p className="text-[0.8125rem] text-muted">{eyebrow}</p>
      <div>
        <h2 id={id} className="caps text-headline text-balance text-ink">
          {heading}
        </h2>
        {children}
      </div>
    </div>
  )
}

/** The heading block at the top of every inner page, in the hero's voice. */
export function PageHeader({ eyebrow, title, intro, aside }: { eyebrow?: string; title: string; intro: string; aside?: ReactNode }) {
  return (
    <header className="container-page grid gap-6 pt-10 pb-10 md:grid-cols-12 md:gap-5 md:pt-16 md:pb-14">
      <div className="md:col-span-6">
        {eyebrow && <p className="mb-3 text-[0.8125rem] text-muted">{eyebrow}</p>}
        <h1 className="caps text-display text-balance text-ink">{title}</h1>
      </div>
      <p className="max-w-md text-pretty text-[0.9375rem] leading-relaxed text-ink-2 md:col-span-4 md:col-start-7 md:pt-2">{intro}</p>
      {aside && <div className="md:col-span-2 md:flex md:justify-end">{aside}</div>}
    </header>
  )
}

/** An image on a sand ground that fades in when it has loaded. */
export function Photo({ className, imgClassName, ...rest }: ImgHTMLAttributes<HTMLImageElement> & { imgClassName?: string; alt: string }) {
  const [loaded, setLoaded] = useState(false)
  return (
    <div className={cx('relative overflow-hidden bg-sand', className)}>
      <img
        loading="lazy"
        decoding="async"
        onLoad={() => setLoaded(true)}
        ref={(el) => {
          if (el?.complete && el.naturalWidth) setLoaded(true)
        }}
        className={cx('size-full object-cover transition-opacity duration-[var(--duration-slow)]', loaded ? 'opacity-100' : 'opacity-0', imgClassName)}
        {...rest}
      />
    </div>
  )
}

/**
 * One row of the home menu list: count, centred title, arrow. The open row
 * becomes the rust band with two dish photos and soft waves, as in the
 * reference. Hover or focus opens a row; one row is always open.
 */
export function CategoryRow({
  to,
  count,
  title,
  photos,
  open,
  onActivate,
  force,
}: {
  to: string
  count: number
  title: string
  photos: [string, string]
  open: boolean
  onActivate?: () => void
  force?: 'focus' | 'hover'
}) {
  return (
    <li className="relative -mx-4 md:-mx-5">
      <Link
        to={to}
        data-force={force}
        data-open={open || undefined}
        onPointerEnter={onActivate}
        onFocus={onActivate}
        className={cx(
          'group/row relative isolate grid h-[76px] grid-cols-[3rem_1fr_3rem] items-center overflow-hidden border-b px-4 transition-[height,background-color,color,border-color] duration-[var(--duration-base)] ease-[var(--ease-out-soft)] md:h-[104px] md:grid-cols-[5rem_1fr_5rem] md:px-5',
          'focus-visible:outline-2 focus-visible:-outline-offset-[6px] focus-visible:outline-cream data-[force=focus]:outline-2 data-[force=focus]:-outline-offset-[6px] data-[force=focus]:outline-cream',
          open ? 'border-rust bg-rust text-cream md:h-[176px]' : 'border-line text-ink',
        )}
      >
        <Waves className={cx('absolute inset-0 -z-10 size-full transition-opacity duration-[var(--duration-base)]', open ? 'opacity-100' : 'opacity-0')} />
        <span className="text-[0.9375rem] font-medium tabular-nums md:text-base">({count})</span>
        <span className="flex items-center justify-center gap-6 lg:gap-16">
          {photos.map((src, i) => (
            <span
              key={src}
              className={cx(
                'hidden h-[104px] w-[132px] shrink-0 overflow-hidden transition-[opacity,transform] duration-[var(--duration-slow)] ease-[var(--ease-out-soft)] md:block lg:h-[136px] lg:w-[168px]',
                i === 0 ? 'order-first' : 'order-last',
                open ? 'translate-y-0 opacity-100' : cx('opacity-0', i === 0 ? 'translate-y-4' : '-translate-y-4'),
              )}
            >
              <img src={src} alt="" loading="lazy" className="size-full object-cover" />
            </span>
          ))}
          <span className="caps text-center text-[1.0625rem] font-medium tracking-[0.07em] md:text-[1.75rem]">{title}</span>
        </span>
        <span className="relative flex justify-end">
          {open ? (
            <ArrowRight aria-hidden strokeWidth={1.4} className="size-6 transition-transform duration-[var(--duration-base)] group-hover/row:translate-x-1 group-data-[force=hover]/row:translate-x-1 md:size-9" />
          ) : (
            <ArrowUpRight aria-hidden strokeWidth={1.4} className="size-6 md:size-9" />
          )}
        </span>
      </Link>
    </li>
  )
}

/** Inline status message for forms and empty results. */
export function Notice({ tone = 'info', title, children, className }: { tone?: 'info' | 'success' | 'error'; title?: string; children?: ReactNode; className?: string }) {
  const Icon = tone === 'success' ? CheckCircle2 : tone === 'error' ? AlertCircle : Info
  return (
    <div
      role={tone === 'error' ? 'alert' : 'status'}
      className={cx(
        'flex gap-3 rounded-[var(--radius-md)] p-4 text-sm leading-relaxed',
        tone === 'success' && 'bg-success-soft text-success',
        tone === 'error' && 'bg-danger-soft text-danger',
        tone === 'info' && 'bg-sand text-ink-2',
        className,
      )}
    >
      <Icon aria-hidden className="mt-0.5 size-4 shrink-0" />
      <div>
        {title && <p className="font-semibold">{title}</p>}
        {children && <div className={cx(title && 'mt-0.5', tone !== 'info' && 'text-ink-2')}>{children}</div>}
      </div>
    </div>
  )
}

/** Dietary or status tag. */
export function Tag({ children, tone = 'line', title }: { children: ReactNode; tone?: 'line' | 'rust' | 'amber' | 'ink'; title?: string }) {
  return (
    <span
      title={title}
      className={cx(
        'round inline-flex h-6 items-center rounded-full px-2.5 text-[0.6875rem] font-semibold tracking-[0.04em]',
        tone === 'line' && 'border border-line-strong text-ink-2',
        tone === 'rust' && 'bg-rust-tint text-rust',
        tone === 'amber' && 'bg-amber text-ink',
        tone === 'ink' && 'bg-ink text-cream',
      )}
    >
      {children}
    </span>
  )
}

/** Quantity control: minus, count, plus. */
export function Stepper({
  value,
  onChange,
  min = 0,
  max = 20,
  label,
  force,
}: {
  value: number
  onChange: (v: number) => void
  min?: number
  max?: number
  label: string
  force?: Force
}) {
  const btn =
    'round flex size-10 items-center justify-center rounded-full text-ink transition-colors hover:bg-sand focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-rust disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:bg-transparent'
  return (
    <div role="group" aria-label={label} className="round inline-flex h-11 items-center gap-0.5 rounded-full border border-line-strong bg-paper px-0.5">
      <button type="button" data-force={force} className={btn} aria-label={`Giảm: ${label}`} disabled={value <= min} onClick={() => onChange(value - 1)}>
        <Minus aria-hidden className="size-4" />
      </button>
      <span aria-live="polite" className="min-w-6 text-center text-sm font-semibold tabular-nums">
        {value}
      </span>
      <button type="button" className={btn} aria-label={`Tăng: ${label}`} disabled={value >= max} onClick={() => onChange(value + 1)}>
        <Plus aria-hidden className="size-4" />
      </button>
    </div>
  )
}

export function EmptyState({ title, children, action }: { title: string; children?: ReactNode; action?: ReactNode }) {
  return (
    <div className="flex flex-col items-center gap-3 rounded-[var(--radius-lg)] border border-dashed border-line-strong px-6 py-14 text-center">
      <p className="caps text-lg text-ink">{title}</p>
      {children && <p className="max-w-sm text-sm text-muted">{children}</p>}
      {action}
    </div>
  )
}

/** Label and value pair, used for facts about a menu or a booking. */
export function Fact({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="border-t border-line pt-3">
      <dt className="text-[0.8125rem] text-muted">{label}</dt>
      <dd className="mt-1 text-[0.9375rem] font-medium text-ink">{children}</dd>
    </div>
  )
}

import type { ReactNode } from 'react'

import { cx } from '../lib/cx'
import { Reveal } from './Reveal'

/** The page measure: 1400px wide with the reference's generous side gutter. */
export function Container({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cx('mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-[4.2%]', className)}>{children}</div>
}

export function Section({ className, children, id, label }: { className?: string; children: ReactNode; id?: string; label?: string }) {
  return (
    <section id={id} aria-label={label} className={cx('py-16 sm:py-24 lg:py-28', className)}>
      {children}
    </section>
  )
}

/** The giant section word ("About", "Listings") the reference uses as headings. */
export function BigWord({ as: Tag = 'h2', size = 'display', children, className }: { as?: 'h1' | 'h2' | 'p'; size?: 'display' | 'mega'; children: ReactNode; className?: string }) {
  return <Tag className={cx('font-display -ml-[0.06em] text-ink', size === 'mega' ? 'text-mega' : 'text-display', className)}>{children}</Tag>
}

/** Big word on the left, lead and an optional action on the right. */
export function SectionHeader({ word, lead, action, className }: { word: string; lead?: string; action?: ReactNode; className?: string }) {
  return (
    <Reveal className={cx('mb-10 grid gap-6 sm:mb-14 lg:grid-cols-[1fr_minmax(0,26rem)] lg:items-end', className)}>
      <BigWord>{word}</BigWord>
      {(lead || action) && (
        <div className="flex flex-col items-start gap-4 lg:pb-3">
          {lead && <p className="text-lead text-ink-2">{lead}</p>}
          {action}
        </div>
      )}
    </Reveal>
  )
}

export function Stat({ value, label, tone = 'ink' }: { value: string; label: string; tone?: 'ink' | 'light' }) {
  return (
    <div className={cx('border-t pt-4', tone === 'light' ? 'border-night-line' : 'border-ink')}>
      <div className={cx('font-display text-[clamp(2.25rem,1.6rem+1.8vw,3.5rem)] leading-none tracking-[-0.045em] tabular', tone === 'light' ? 'text-white' : 'text-ink')}>{value}</div>
      <div className={cx('mt-2 text-sm', tone === 'light' ? 'text-night-muted' : 'text-muted')}>{label}</div>
    </div>
  )
}

export function Badge({ children, tone = 'ink', className }: { children: ReactNode; tone?: 'ink' | 'signal' | 'paper' | 'line'; className?: string }) {
  return (
    <span
      className={cx(
        'inline-flex h-6 items-center rounded-[var(--radius-xs)] px-2 text-xs font-medium leading-none whitespace-nowrap',
        tone === 'ink' && 'bg-ink text-white',
        tone === 'signal' && 'bg-signal text-ink',
        tone === 'paper' && 'bg-paper text-ink',
        tone === 'line' && 'border border-line-strong text-ink-2',
        className,
      )}
    >
      {children}
    </span>
  )
}

export function EmptyState({ title, body, action, icon }: { title: string; body?: string; action?: ReactNode; icon?: ReactNode }) {
  return (
    <div className="flex flex-col items-start gap-3 border border-dashed border-line-strong px-6 py-10 sm:px-10">
      {icon && <div className="text-faint">{icon}</div>}
      <p className="text-xl font-medium tracking-tight">{title}</p>
      {body && <p className="max-w-prose text-muted">{body}</p>}
      {action && <div className="mt-2">{action}</div>}
    </div>
  )
}

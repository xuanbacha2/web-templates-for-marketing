import type { ReactNode } from 'react'

import { cx } from '../lib/cx'

/**
 * A ticket stub: two notches on a dashed perforation that splits the card
 * into a main panel and a stub (side by side on desktop, stacked on mobile).
 */
export function TicketCard({
  main,
  stub,
  className,
  tone = 'forest',
  notch = 'bg-tangerine',
}: {
  main: ReactNode
  stub: ReactNode
  className?: string
  tone?: 'forest' | 'pink' | 'paper'
  /** Background class of the surface behind the card, used for the mobile notches. */
  notch?: string
}) {
  const tones = { forest: 'bg-forest text-paper on-dark', pink: 'bg-pink text-ink', paper: 'bg-paper text-ink' }
  return (
    <div
      className={cx('ticket relative grid overflow-hidden md:overflow-visible rounded-[var(--radius-md)] md:grid-cols-[72fr_28fr]', tones[tone], className)}
      style={{ ['--cut' as string]: '72%' }}
    >
      <div className="p-6 sm:p-10">{main}</div>
      <div className="relative p-6 pt-8 sm:p-8 md:pt-8">
        <span
          aria-hidden
          className="absolute inset-x-6 top-0 border-t-2 border-dashed border-current opacity-60 md:inset-x-auto md:inset-y-6 md:left-0 md:border-t-0 md:border-l-2"
        />
        <span aria-hidden className={cx('absolute top-0 -left-3 size-6 -translate-y-1/2 rounded-full md:hidden', notch)} />
        <span aria-hidden className={cx('absolute top-0 -right-3 size-6 -translate-y-1/2 rounded-full md:hidden', notch)} />
        {stub}
      </div>
    </div>
  )
}

/** Perforated postage-stamp panel used for the early-bird call to action. */
export function StampCard({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cx('stamp on-dark bg-forest p-[18px] text-paper', className)}>
      <div className="h-full border-2 border-dashed border-paper/0 px-6 py-12 sm:px-12 sm:py-16">{children}</div>
    </div>
  )
}

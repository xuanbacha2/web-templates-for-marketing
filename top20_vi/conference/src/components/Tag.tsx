import type { ReactNode } from 'react'

import { TRACKS, type TrackId } from '../content'
import { cx } from '../lib/cx'

export type Tone = 'pink' | 'cobalt' | 'tangerine' | 'lime' | 'forest' | 'ink' | 'paper'

const tones: Record<Tone, string> = {
  pink: 'bg-pink text-ink',
  cobalt: 'bg-cobalt text-paper',
  tangerine: 'bg-tangerine text-ink',
  lime: 'bg-lime text-ink',
  forest: 'bg-forest text-paper',
  ink: 'bg-ink text-paper',
  paper: 'bg-paper text-ink ring-1 ring-ink/15',
}

/** Small uppercase mono label. */
export function Tag({ tone = 'paper', children, className }: { tone?: Tone; children: ReactNode; className?: string }) {
  return (
    <span
      className={cx(
        'inline-flex h-6 items-center gap-1.5 rounded-full px-2.5 font-mono text-[0.6875rem] font-bold tracking-[0.06em] uppercase',
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  )
}

export function TrackTag({ track, className }: { track: TrackId; className?: string }) {
  const t = TRACKS[track]
  return (
    <Tag tone={t.tone} className={className}>
      {t.label}
    </Tag>
  )
}

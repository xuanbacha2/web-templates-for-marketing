import type { ReactNode } from 'react'

import { cx } from '../lib/cx'

export type BadgeTone = 'neutral' | 'ink' | 'success' | 'danger' | 'glass'

const tones: Record<BadgeTone, string> = {
  neutral: 'bg-paper-2 text-ink-2',
  ink: 'bg-ink text-paper',
  success: 'bg-success-soft text-success',
  danger: 'bg-danger-soft text-danger',
  glass: 'bg-shell/90 text-ink backdrop-blur',
}

export function Badge({ tone = 'neutral', children, className }: { tone?: BadgeTone; children: ReactNode; className?: string }) {
  return <span className={cx('inline-flex h-7 items-center gap-1.5 rounded-xs px-2.5 text-[13px] font-medium', tones[tone], className)}>{children}</span>
}

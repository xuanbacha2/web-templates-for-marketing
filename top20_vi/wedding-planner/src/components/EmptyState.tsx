import type { ReactNode } from 'react'

import { cx } from '../lib/cx'

export function EmptyState({ title, body, action, className }: { title: string; body?: string; action?: ReactNode; className?: string }) {
  return (
    <div className={cx('flex flex-col items-center gap-3 rounded-[var(--radius-md)] border border-dashed border-line px-6 py-14 text-center', className)}>
      <svg viewBox="0 0 48 48" className="size-12 text-faint" aria-hidden fill="none" stroke="currentColor" strokeWidth="1.4">
        <path d="M24 40c-9-6-15-11-15-19a8 8 0 0 1 15-4 8 8 0 0 1 15 4c0 8-6 13-15 19Z" />
      </svg>
      <p className="display text-[28px] text-ink">{title}</p>
      {body && <p className="max-w-sm text-[14px] text-muted">{body}</p>}
      {action}
    </div>
  )
}

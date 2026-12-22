import type { ReactNode } from 'react'

import { cx } from '../lib/cx'

export function EmptyState({ title, body, action, className }: { title: string; body: string; action?: ReactNode; className?: string }) {
  return (
    <div className={cx('flex flex-col items-center border border-dashed border-line-strong bg-linen px-6 py-16 text-center', className)}>
      <svg viewBox="0 0 64 64" className="size-14 text-oak" aria-hidden fill="none" stroke="currentColor" strokeWidth="1.2">
        <path d="M14 54V28a18 18 0 0 1 36 0v26" />
        <path d="M8 54h48" />
        <path d="M24 54V36a8 8 0 0 1 16 0v18" />
      </svg>
      <h2 className="mt-6 font-display text-[1.75rem]">{title}</h2>
      <p className="mt-3 max-w-sm text-[15px] text-muted">{body}</p>
      {action && <div className="mt-8">{action}</div>}
    </div>
  )
}

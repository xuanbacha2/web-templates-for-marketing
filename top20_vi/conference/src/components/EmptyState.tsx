import type { ReactNode } from 'react'

import { cx } from '../lib/cx'

export function EmptyState({
  title,
  children,
  action,
  icon,
  className,
}: {
  title: string
  children?: ReactNode
  action?: ReactNode
  icon?: ReactNode
  className?: string
}) {
  return (
    <div
      className={cx(
        'grid justify-items-center gap-4 rounded-[var(--radius-lg)] border-2 border-dashed border-ink/25 bg-cloud px-6 py-14 text-center',
        className,
      )}
    >
      {icon && <div className="grid size-16 place-items-center rounded-full bg-pink text-ink">{icon}</div>}
      <h3 className="display text-[2rem]">{title}</h3>
      {children && <div className="max-w-md text-muted">{children}</div>}
      {action}
    </div>
  )
}

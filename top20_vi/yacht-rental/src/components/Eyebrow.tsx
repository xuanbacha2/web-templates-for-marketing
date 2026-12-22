import type { ReactNode } from 'react'

import { cx } from '../lib/cx'

export function Eyebrow({ children, className, onDark }: { children: ReactNode; className?: string; onDark?: boolean }) {
  return (
    <p className={cx('flex items-center gap-3 text-[14px] font-medium', onDark ? 'text-mist' : 'text-muted', className)}>
      <span aria-hidden className={cx('h-px w-8', onDark ? 'bg-mist/60' : 'bg-line-strong')} />
      {children}
    </p>
  )
}

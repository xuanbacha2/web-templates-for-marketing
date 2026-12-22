import type { ButtonHTMLAttributes } from 'react'

import { cx } from '../lib/cx'

/** A toggle used for collection filters (aria-pressed). */
export function Chip({ active, className, children, count, ...rest }: ButtonHTMLAttributes<HTMLButtonElement> & { active?: boolean; count?: number; 'data-force'?: string }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      className={cx(
        'inline-flex min-h-10 items-center gap-2 border px-4 text-[14px] transition-colors duration-[var(--duration-base)] disabled:pointer-events-none disabled:opacity-40',
        active ? 'border-espresso bg-espresso text-cream' : 'border-line-strong text-ink-2 hover:border-ink data-[force=hover]:border-ink',
        'data-[force=focus]:outline-2 data-[force=focus]:outline-offset-3 data-[force=focus]:outline-ink',
        className,
      )}
      {...rest}
    >
      {children}
      {count !== undefined && <span className={cx('text-[12px] tabular-nums', active ? 'text-cream-muted' : 'text-muted')}>{count}</span>}
    </button>
  )
}

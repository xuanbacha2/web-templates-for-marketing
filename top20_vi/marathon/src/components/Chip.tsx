import type { ButtonHTMLAttributes, ReactNode } from 'react'

import { cx } from '../lib/cx'

/** Toggle chip for filters and map layers. */
export function Chip({ pressed, children, className, swatch, force, ...rest }: ButtonHTMLAttributes<HTMLButtonElement> & { pressed: boolean; swatch?: string; children: ReactNode; force?: 'hover' | 'focus' }) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      data-force={force}
      className={cx(
        'inline-flex h-10 items-center gap-2 rounded-full border px-3.5 text-[0.8rem] font-medium transition-colors duration-[var(--duration-fast)] data-[force=focus]:outline-3 data-[force=focus]:outline-offset-3 data-[force=focus]:outline-iris-deep',
        pressed ? 'border-iris bg-iris text-white' : 'border-line bg-white text-ink hover:border-iris-soft data-[force=hover]:border-iris-soft',
        className,
      )}
      {...rest}
    >
      {swatch && <span aria-hidden className="size-2.5 rounded-full ring-2 ring-white" style={{ background: swatch }} />}
      {children}
    </button>
  )
}

export function Tag({ children, tone = 'iris', className }: { children: ReactNode; tone?: 'iris' | 'tint' | 'mint' | 'amber' | 'danger' | 'ink'; className?: string }) {
  return (
    <span
      className={cx(
        'inline-flex h-6 items-center gap-1 rounded-full px-2.5 text-[0.72rem] font-semibold',
        tone === 'iris' && 'bg-iris text-white',
        tone === 'tint' && 'bg-tint text-iris-ink',
        tone === 'mint' && 'bg-[#dff3ea] text-mint-ink',
        tone === 'amber' && 'bg-[#fbefd9] text-amber-ink',
        tone === 'danger' && 'bg-[#fbe5e8] text-danger',
        tone === 'ink' && 'bg-ink text-white',
        className,
      )}
    >
      {children}
    </span>
  )
}

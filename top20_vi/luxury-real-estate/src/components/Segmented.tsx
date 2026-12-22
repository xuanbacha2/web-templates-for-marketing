import { useRef, type KeyboardEvent } from 'react'

import { cx } from '../lib/cx'

/** A radio group drawn as joined tabs: Buy | Rent | Commercial. Arrow keys move. */
export function Segmented<T extends string>({
  options,
  value,
  onChange,
  label,
  tone = 'paper',
  size = 'md',
  className,
}: {
  options: readonly { id: T; label: string }[]
  value: T
  onChange: (v: T) => void
  label: string
  tone?: 'paper' | 'night'
  size?: 'sm' | 'md'
  className?: string
}) {
  const refs = useRef<(HTMLButtonElement | null)[]>([])
  const onKey = (e: KeyboardEvent, i: number) => {
    const d = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 0
    if (!d) return
    e.preventDefault()
    const n = (i + d + options.length) % options.length
    onChange(options[n].id)
    refs.current[n]?.focus()
  }
  return (
    <div
      role="radiogroup"
      aria-label={label}
      className={cx('inline-flex', tone === 'night' ? 'on-dark bg-night' : 'border border-ink', className)}
    >
      {options.map((o, i) => {
        const active = o.id === value
        return (
          <button
            key={o.id}
            ref={(el) => {
              refs.current[i] = el
            }}
            type="button"
            role="radio"
            aria-checked={active}
            tabIndex={active ? 0 : -1}
            onClick={() => onChange(o.id)}
            onKeyDown={(e) => onKey(e, i)}
            className={cx(
              'px-4 font-medium transition-colors duration-150',
              size === 'sm' ? 'h-10 text-sm' : 'h-11 text-[0.9375rem]',
              tone === 'night'
                ? active
                  ? 'bg-signal text-ink'
                  : 'text-white hover:bg-night-2'
                : active
                  ? 'bg-ink text-white'
                  : 'text-ink hover:bg-ink/8',
            )}
          >
            {o.label}
          </button>
        )
      })}
    </div>
  )
}

/** A toggle chip for filters and tags. */
export function Chip({
  active,
  onClick,
  children,
  className,
  ...rest
}: { active?: boolean; onClick?: () => void; children: React.ReactNode; className?: string; 'data-force'?: string }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={cx(
        'inline-flex h-10 items-center gap-2 rounded-[var(--radius-sm)] border px-3.5 text-sm font-medium transition-colors duration-150',
        active ? 'border-ink bg-ink text-white' : 'border-line-strong text-ink hover:border-ink data-[force=hover]:border-ink',
        className,
      )}
      {...rest}
    >
      {children}
    </button>
  )
}

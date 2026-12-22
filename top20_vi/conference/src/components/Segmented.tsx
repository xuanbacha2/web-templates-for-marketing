import { motion } from 'motion/react'
import { useId, useRef } from 'react'

import { cx } from '../lib/cx'

/**
 * Pill tabs with a sliding indicator. Arrow keys move between options
 * (roving tabindex); used for day tabs and filters.
 */
export function Segmented<T extends string>({
  label,
  options,
  value,
  onChange,
  tone = 'light',
  className,
}: {
  label: string
  options: { value: T; label: string; sub?: string }[]
  value: T
  onChange: (v: T) => void
  tone?: 'light' | 'dark'
  className?: string
}) {
  const id = useId()
  const refs = useRef<(HTMLButtonElement | null)[]>([])
  const onKey = (e: React.KeyboardEvent, i: number) => {
    const dir = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0
    if (!dir) return
    e.preventDefault()
    const n = (i + dir + options.length) % options.length
    onChange(options[n].value)
    refs.current[n]?.focus()
  }
  return (
    <div
      role="radiogroup"
      aria-label={label}
      className={cx(
        'scrollbar-none inline-flex max-w-full gap-1 overflow-x-auto rounded-full p-1',
        tone === 'dark' ? 'on-dark bg-midnight/40 ring-1 ring-paper/20' : 'bg-cloud ring-1 ring-ink/10',
        className,
      )}
    >
      {options.map((o, i) => {
        const active = o.value === value
        return (
          <button
            key={o.value}
            ref={(el) => {
              refs.current[i] = el
            }}
            type="button"
            role="radio"
            aria-checked={active}
            tabIndex={active ? 0 : -1}
            onClick={() => onChange(o.value)}
            onKeyDown={(e) => onKey(e, i)}
            className={cx(
              'relative isolate flex h-10 shrink-0 items-center gap-2 rounded-full px-4 text-sm font-semibold whitespace-nowrap transition-colors',
              active ? 'text-ink' : tone === 'dark' ? 'text-paper hover:text-pink' : 'text-muted hover:text-ink',
            )}
          >
            {active && (
              <motion.span
                layoutId={`${id}-pill`}
                transition={{ type: 'spring', bounce: 0.2, duration: 0.45 }}
                className={cx(
                  'absolute inset-0 -z-10 rounded-full',
                  tone === 'dark' ? 'bg-pink' : 'bg-paper shadow-[0_1px_0_rgb(0_0_0/0.08),0_4px_10px_-4px_rgb(0_0_0/0.25)]',
                )}
              />
            )}
            {o.label}
            {o.sub && <span className="font-mono text-[0.6875rem] font-normal">{o.sub}</span>}
          </button>
        )
      })}
    </div>
  )
}

/** Toggle chip used for multi-select filters. */
export function FilterChip({
  pressed,
  onClick,
  children,
  force,
}: {
  pressed: boolean
  onClick: () => void
  children: React.ReactNode
  force?: 'hover' | 'focus'
}) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      data-force={force}
      onClick={onClick}
      className={cx(
        'inline-flex h-10 items-center gap-2 rounded-full border-2 px-4 text-sm font-semibold transition-colors duration-[var(--duration-fast)] data-[force=focus]:outline-3 data-[force=focus]:outline-offset-3 data-[force=focus]:outline-cobalt',
        pressed ? 'border-ink bg-ink text-paper' : 'border-ink/20 bg-paper text-ink hover:border-ink data-[force=hover]:border-ink',
      )}
    >
      {children}
    </button>
  )
}

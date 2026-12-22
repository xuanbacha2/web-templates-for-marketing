import { motion } from 'motion/react'
import { useId, useRef, type KeyboardEvent } from 'react'

import { cx } from '../lib/cx'

/** Pill tab switcher with arrow-key navigation (role=tablist / radiogroup). */
export function Segmented<T extends string>({ options, value, onChange, label, className, size = 'md', tone = 'light' }: { options: { id: T; label: string }[]; value: T; onChange: (v: T) => void; label: string; className?: string; size?: 'sm' | 'md'; tone?: 'light' | 'iris' }) {
  const id = useId()
  const refs = useRef<(HTMLButtonElement | null)[]>([])
  const onKey = (e: KeyboardEvent, i: number) => {
    const dir = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0
    if (!dir) return
    e.preventDefault()
    const n = (i + dir + options.length) % options.length
    onChange(options[n].id)
    refs.current[n]?.focus()
  }
  return (
    <div role="radiogroup" aria-label={label} className={cx('inline-flex max-w-full flex-wrap gap-1 rounded-full p-1', tone === 'iris' ? 'bg-iris-deep' : 'bg-tint', className)}>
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
            onKeyDown={(e) => onKey(e, i)}
            onClick={() => onChange(o.id)}
            className={cx('relative rounded-full font-medium transition-colors duration-[var(--duration-fast)]', size === 'sm' ? 'h-10 px-3.5 text-[0.8rem]' : 'h-10 px-4.5 text-sm', tone === 'iris' ? (active ? 'text-iris-ink' : 'text-white hover:bg-white/10') : active ? 'text-white' : 'text-iris-ink hover:text-ink')}
          >
            {active && <motion.span layoutId={`seg-${id}`} className={cx('absolute inset-0 rounded-full shadow-[0_6px_14px_-8px_rgb(90_83_180/0.9)]', tone === 'iris' ? 'bg-white' : 'bg-iris')} transition={{ type: 'spring', stiffness: 420, damping: 34 }} />}
            <span className="relative">{o.label}</span>
          </button>
        )
      })}
    </div>
  )
}

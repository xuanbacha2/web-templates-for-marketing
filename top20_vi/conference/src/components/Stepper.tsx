import { Check } from 'lucide-react'

import { cx } from '../lib/cx'

/** Numbered progress for multi-step flows. Completed steps can be revisited. */
export function Stepper({ steps, current, onSelect }: { steps: string[]; current: number; onSelect?: (i: number) => void }) {
  return (
    <ol className="flex items-center gap-2 sm:gap-3" aria-label="Checkout progress">
      {steps.map((s, i) => {
        const done = i < current
        const active = i === current
        const Tag = done && onSelect ? 'button' : 'span'
        return (
          <li key={s} className="flex items-center gap-2 sm:gap-3">
            {i > 0 && <span aria-hidden className={cx('h-0.5 w-5 rounded-full sm:w-10', done || active ? 'bg-ink' : 'bg-ink/20')} />}
            <Tag
              {...(Tag === 'button' ? { type: 'button' as const, onClick: () => onSelect?.(i), 'aria-label': `${s} (done)` } : {})}
              aria-current={active ? 'step' : undefined}
              className={cx('inline-flex min-h-10 min-w-10 items-center gap-2 rounded-full text-sm font-semibold', Tag === 'button' && 'hover:underline')}
            >
              <span
                className={cx(
                  'grid size-8 place-items-center rounded-full border-2 font-mono text-xs transition-colors',
                  done ? 'border-ink bg-ink text-paper' : active ? 'border-ink bg-lime text-ink' : 'border-ink/25 text-muted',
                )}
              >
                {done ? <Check aria-hidden className="size-4" /> : i + 1}
              </span>
              <span className={cx(!active && 'hidden sm:inline', !done && !active && 'text-muted')}>
                {s}
                {done && <span className="sr-only"> (done)</span>}
              </span>
            </Tag>
          </li>
        )
      })}
    </ol>
  )
}

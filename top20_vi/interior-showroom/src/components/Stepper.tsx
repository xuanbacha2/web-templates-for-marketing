import { cx } from '../lib/cx'
import { pad2 } from '../lib/format'

/** Numbered progress for multi-step forms. Past steps are clickable. */
export function Stepper({ steps, current, onSelect }: { steps: string[]; current: number; onSelect?: (n: number) => void }) {
  return (
    <ol className="grid border-t border-line" style={{ gridTemplateColumns: `repeat(${steps.length}, minmax(0, 1fr))` }}>
      {steps.map((s, i) => {
        const state = i < current ? 'done' : i === current ? 'current' : 'todo'
        return (
          <li key={s} className="relative">
            <span aria-hidden className={cx('absolute -top-px left-0 h-px transition-all duration-[var(--duration-slow)]', state === 'todo' ? 'w-0' : 'w-full', 'bg-ink')} />
            <button
              type="button"
              disabled={state !== 'done' || !onSelect}
              onClick={() => onSelect?.(i)}
              aria-current={state === 'current' ? 'step' : undefined}
              className={cx('flex min-h-12 w-full flex-col items-start gap-0.5 pt-3 text-left disabled:cursor-default', state === 'todo' ? 'text-muted' : 'text-ink')}
            >
              <span className="text-[12px] tabular-nums">{pad2(i + 1)}</span>
              <span className="label-track text-[11px] sm:text-[12px]">{s}</span>
            </button>
          </li>
        )
      })}
    </ol>
  )
}

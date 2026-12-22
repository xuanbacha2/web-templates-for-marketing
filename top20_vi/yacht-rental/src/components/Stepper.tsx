import { Check } from 'lucide-react'

import { cx } from '../lib/cx'

export function Stepper({ steps, current, onStep }: { steps: string[]; current: number; onStep?: (i: number) => void }) {
  return (
    <ol className="grid grid-cols-4 border-y border-line">
      {steps.map((s, i) => {
        const done = i < current
        const active = i === current
        const inner = (
          <>
            <span className={cx('grid size-7 shrink-0 place-items-center border text-[13px] tabular-nums', done ? 'border-ink bg-ink text-paper' : active ? 'border-ink text-ink' : 'border-line-strong text-muted')}>
              {done ? <Check aria-hidden strokeWidth={2.2} className="size-3.5" /> : i + 1}
            </span>
            <span className={cx('hidden text-[15px] md:inline', active ? 'font-medium text-ink' : 'text-muted')}>{s}</span>
          </>
        )
        return (
          <li key={s} className={cx('relative', i > 0 && 'border-l border-line')} aria-current={active ? 'step' : undefined}>
            {done && onStep ? (
              <button type="button" onClick={() => onStep(i)} className="flex h-16 w-full items-center gap-3 px-3 text-left transition-colors hov:bg-shell md:px-5" aria-label={`Quay lại bước ${s}`}>
                {inner}
              </button>
            ) : (
              <div className="flex h-16 items-center gap-3 px-3 md:px-5" aria-label={active ? `${s}, bước hiện tại` : s}>
                {inner}
              </div>
            )}
            {active && <span aria-hidden className="absolute inset-x-0 -bottom-px h-0.5 bg-ink" />}
          </li>
        )
      })}
    </ol>
  )
}

import { Check } from 'lucide-react'

import { cx } from '../lib/cx'

/** Numbered progress for multi-step forms. Completed steps are buttons back. */
export function Stepper({ steps, current, onStep, className }: { steps: string[]; current: number; onStep?: (i: number) => void; className?: string }) {
  return (
    <ol className={cx('flex items-center gap-2', className)} aria-label="Tiến trình đăng ký">
      {steps.map((s, i) => {
        const done = i < current
        const active = i === current
        const content = (
          <>
            <span className={cx('grid size-7 shrink-0 place-items-center rounded-full text-[0.75rem] font-semibold', done ? 'bg-iris text-white' : active ? 'bg-ink text-white' : 'bg-tint text-muted')}>{done ? <Check aria-hidden className="size-3.5" strokeWidth={3} /> : i + 1}</span>
            <span className={cx('hidden text-[0.85rem] font-medium sm:inline', active ? 'text-ink' : 'text-muted')}>{s}</span>
          </>
        )
        return (
          <li key={s} className="flex items-center gap-2" aria-current={active ? 'step' : undefined}>
            {done && onStep ? (
              <button type="button" onClick={() => onStep(i)} className="flex min-h-10 items-center gap-2 rounded-full pr-2" aria-label={`Quay lại bước ${s}`}>
                {content}
              </button>
            ) : (
              <span className="flex min-h-10 items-center gap-2">
                {content}
                <span className="sr-only sm:hidden">{s}</span>
              </span>
            )}
            {i < steps.length - 1 && <span aria-hidden className={cx('h-px w-6 sm:w-10', done ? 'bg-iris' : 'bg-line')} />}
          </li>
        )
      })}
    </ol>
  )
}

import { Minus, Plus } from 'lucide-react'
import { useId } from 'react'

export function Counter({ label, value, min = 1, max, onChange, hint, error }: { label: string; value: number; min?: number; max: number; onChange: (n: number) => void; hint?: string; error?: string }) {
  const id = useId()
  const btn = 'grid size-11 place-items-center border border-line bg-shell text-ink transition-colors hov:border-ink disabled:cursor-not-allowed disabled:text-faint'
  return (
    <div role="group" aria-labelledby={id} className="flex items-center justify-between gap-4">
      <div>
        <p id={id} className="text-[15px] font-medium text-ink">
          {label}
        </p>
        {error ? <p className="mt-0.5 text-[14px] text-danger">{error}</p> : hint && <p className="mt-0.5 text-[14px] text-muted">{hint}</p>}
      </div>
      <div className="flex items-center">
        <button type="button" className={btn} onClick={() => onChange(Math.max(min, value - 1))} disabled={value <= min} aria-label={`Giảm ${label.toLowerCase()}`}>
          <Minus aria-hidden className="size-4" />
        </button>
        <output aria-live="polite" className="w-12 text-center text-[17px] font-medium tabular-nums">
          {value}
        </output>
        <button type="button" className={btn} onClick={() => onChange(Math.min(max, value + 1))} disabled={value >= max} aria-label={`Tăng ${label.toLowerCase()}`}>
          <Plus aria-hidden className="size-4" />
        </button>
      </div>
    </div>
  )
}

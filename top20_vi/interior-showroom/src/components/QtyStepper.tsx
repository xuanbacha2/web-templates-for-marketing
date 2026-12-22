import { Minus, Plus } from 'lucide-react'

import { cx } from '../lib/cx'

export function QtyStepper({ value, onChange, label, min = 1, max = 20, className }: { value: number; onChange: (n: number) => void; label: string; min?: number; max?: number; className?: string }) {
  return (
    <div role="group" aria-label={label} className={cx('inline-flex h-11 items-center border border-line-strong', className)}>
      <button type="button" aria-label="Decrease quantity" disabled={value <= min} onClick={() => onChange(value - 1)} className="grid h-full w-11 place-items-center text-ink hover:bg-sand disabled:opacity-35">
        <Minus className="size-3.5" strokeWidth={1.5} />
      </button>
      <output aria-live="polite" className="w-8 text-center text-[15px] tabular-nums">
        {value}
      </output>
      <button type="button" aria-label="Increase quantity" disabled={value >= max} onClick={() => onChange(value + 1)} className="grid h-full w-11 place-items-center text-ink hover:bg-sand disabled:opacity-35">
        <Plus className="size-3.5" strokeWidth={1.5} />
      </button>
    </div>
  )
}

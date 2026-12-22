import { Minus, Plus } from 'lucide-react'

import { IconButton } from './Button'

export function Quantity({
  value,
  onChange,
  min = 1,
  max = 20,
  label,
}: {
  value: number
  onChange: (n: number) => void
  min?: number
  max?: number
  label: string
}) {
  return (
    <div className="inline-flex items-center gap-1 rounded-full border-2 border-ink/20 bg-paper p-1" role="group" aria-label={label}>
      <IconButton size="sm" tone="ghost" aria-label="Fewer tickets" disabled={value <= min} onClick={() => onChange(value - 1)}>
        <Minus className="size-4" />
      </IconButton>
      <output aria-live="polite" className="display w-10 text-center text-2xl tabular-nums">
        {value}
      </output>
      <IconButton size="sm" tone="ghost" aria-label="More tickets" disabled={value >= max} onClick={() => onChange(value + 1)}>
        <Plus className="size-4" />
      </IconButton>
    </div>
  )
}

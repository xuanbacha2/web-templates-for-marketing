import { useId } from 'react'

import type { Finish } from '../content'
import { cx } from '../lib/cx'

/** Finish picker: round material swatches in a radio group. */
export function SwatchGroup({ finishes, value, onChange, label = 'Finish' }: { finishes: Finish[]; value: string; onChange: (name: string) => void; label?: string }) {
  const name = useId()
  return (
    <fieldset>
      <legend className="label-track text-ink-2">
        {label}: <span className="tracking-normal normal-case text-muted">{value}</span>
      </legend>
      <div className="mt-3 flex flex-wrap gap-3">
        {finishes.map((f) => (
          <label key={f.name} className="relative" title={f.name}>
            <input type="radio" name={name} value={f.name} checked={value === f.name} onChange={() => onChange(f.name)} className="peer sr-only" aria-label={f.name} />
            <span
              className={cx(
                'block size-11 cursor-pointer rounded-full border border-ink/15 ring-offset-2 ring-offset-paper transition-shadow peer-checked:ring-1 peer-checked:ring-ink peer-focus-visible:outline-2 peer-focus-visible:outline-offset-4 peer-focus-visible:outline-ink',
              )}
              style={{ background: `radial-gradient(circle at 32% 28%, rgb(255 255 255 / 0.35), transparent 55%), ${f.hex}` }}
            />
          </label>
        ))}
      </div>
    </fieldset>
  )
}

import { cx } from '../lib/cx'

/** Horizontal progress bar. `over` turns it the danger colour. */
export function Meter({ value, max, label, over, className }: { value: number; max: number; label: string; over?: boolean; className?: string }) {
  const pct = max > 0 ? Math.min(100, (value / max) * 100) : 0
  return (
    <div role="meter" aria-label={label} aria-valuemin={0} aria-valuemax={max} aria-valuenow={Math.round(value)} className={cx('round h-2 w-full overflow-hidden rounded-full bg-canvas-2', className)}>
      <div className={cx('round h-full rounded-full transition-[width] duration-700 ease-[var(--ease-out-soft)]', over ? 'bg-danger' : 'bg-ink')} style={{ width: `${pct}%` }} />
    </div>
  )
}

import type { ReactNode } from 'react'

import { cx } from '../lib/cx'

export function Segmented<T extends string>({ label, value, options, onChange }: { label: string; value: T; options: { value: T; label: string; icon?: ReactNode }[]; onChange: (v: T) => void }) {
  return (
    <div role="group" aria-label={label} className="inline-flex border border-line bg-shell">
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          aria-pressed={value === o.value}
          onClick={() => onChange(o.value)}
          className={cx('flex h-10 min-w-10 items-center justify-center gap-2 px-3 text-[14px] transition-colors', value === o.value ? 'bg-ink text-paper' : 'text-ink-2 hov:bg-paper')}
        >
          {o.icon}
          {o.label && <span className={o.icon ? 'sr-only' : undefined}>{o.label}</span>}
        </button>
      ))}
    </div>
  )
}

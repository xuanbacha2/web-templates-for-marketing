import { Check } from 'lucide-react'
import { useId } from 'react'

import { cx } from '../lib/cx'

/** A selectable card: a checkbox (multi) or radio (single) with a title, text and price. */
export function OptionCard({ type = 'checkbox', name, checked, onChange, title, text, price, disabled, force }: { type?: 'checkbox' | 'radio'; name: string; checked: boolean; onChange: (checked: boolean) => void; title: string; text?: string; price?: string; disabled?: boolean; force?: string }) {
  const id = useId()
  return (
    <label
      htmlFor={id}
      data-force={force}
      className={cx(
        'group relative flex cursor-pointer items-start gap-4 border bg-shell p-5 transition-colors duration-150 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-ink',
        checked ? 'border-ink' : 'border-line hov:border-line-strong',
        disabled && 'cursor-not-allowed opacity-50',
        force?.includes('focus') && 'outline-2 outline-offset-2 outline-ink',
      )}
    >
      <input id={id} type={type} name={name} checked={checked} disabled={disabled} onChange={(e) => onChange(e.target.checked)} className="peer sr-only" />
      <span aria-hidden className={cx('mt-0.5 grid size-5 shrink-0 place-items-center border transition-colors', type === 'radio' ? 'round rounded-full' : 'rounded-xs', checked ? 'border-ink bg-ink' : 'border-line-strong bg-shell')}>
        {checked && (type === 'radio' ? <span className="round size-2 rounded-full bg-paper" /> : <Check strokeWidth={2.4} className="size-3.5 text-paper" />)}
      </span>
      <span className="min-w-0 flex-1">
        <span className="flex items-baseline justify-between gap-3">
          <span className="text-[16px] font-medium text-ink">{title}</span>
          {price && <span className="shrink-0 text-[14px] text-ink-2 tabular-nums">{price}</span>}
        </span>
        {text && <span className="mt-1 block text-[14px] leading-snug text-muted">{text}</span>}
      </span>
    </label>
  )
}

import { ChevronDown } from 'lucide-react'
import { useId, type InputHTMLAttributes, type ReactNode, type SelectHTMLAttributes, type TextareaHTMLAttributes } from 'react'

import { cx } from '../lib/cx'

type Force = 'hover' | 'focus'

const control =
  'w-full rounded-[var(--radius-sm)] border-2 border-ink/20 bg-paper px-4 text-[0.9375rem] text-ink placeholder:text-muted/80 transition-[border-color,box-shadow] duration-[var(--duration-fast)] hover:border-ink/45 data-[force=hover]:border-ink/45 focus:border-cobalt focus:shadow-[0_0_0_4px_rgb(31_47_216/0.18)] focus:outline-none data-[force=focus]:border-cobalt data-[force=focus]:shadow-[0_0_0_4px_rgb(31_47_216/0.18)] disabled:cursor-not-allowed disabled:bg-cloud disabled:text-muted aria-invalid:border-danger aria-invalid:focus:shadow-[0_0_0_4px_rgb(196_18_47/0.15)]'

type Shared = { label: string; hint?: ReactNode; error?: string; force?: Force; optional?: boolean }

function Wrap({ id, label, hint, error, optional, children }: Shared & { id: string; children: ReactNode }) {
  return (
    <div className="grid gap-1.5">
      <label htmlFor={id} className="flex items-baseline justify-between gap-2 text-sm font-semibold text-ink">
        {label}
        {optional && <span className="font-mono text-[0.6875rem] font-normal text-muted uppercase">Không bắt buộc</span>}
      </label>
      {children}
      {error ? (
        <p id={`${id}-e`} className="text-[0.8125rem] font-medium text-danger">
          {error}
        </p>
      ) : hint ? (
        <p id={`${id}-h`} className="text-[0.8125rem] text-muted">
          {hint}
        </p>
      ) : null}
    </div>
  )
}

const describedBy = (id: string, error?: string, hint?: ReactNode) => (error ? `${id}-e` : hint ? `${id}-h` : undefined)

export function Input({ label, hint, error, force, optional, className, ...rest }: Shared & InputHTMLAttributes<HTMLInputElement>) {
  const id = useId()
  return (
    <Wrap {...{ id, label, hint, error, optional }}>
      <input
        id={id}
        data-force={force}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(id, error, hint)}
        className={cx(control, 'h-12', className)}
        {...rest}
      />
    </Wrap>
  )
}

export function Textarea({ label, hint, error, force, optional, className, ...rest }: Shared & TextareaHTMLAttributes<HTMLTextAreaElement>) {
  const id = useId()
  return (
    <Wrap {...{ id, label, hint, error, optional }}>
      <textarea
        id={id}
        data-force={force}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(id, error, hint)}
        className={cx(control, 'min-h-32 resize-y py-3', className)}
        {...rest}
      />
    </Wrap>
  )
}

export function Select({
  label,
  hint,
  error,
  force,
  optional,
  className,
  options,
  placeholder,
  ...rest
}: Shared & SelectHTMLAttributes<HTMLSelectElement> & { options: { value: string; label: string }[]; placeholder?: string }) {
  const id = useId()
  return (
    <Wrap {...{ id, label, hint, error, optional }}>
      <div className="relative">
        <select
          id={id}
          data-force={force}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy(id, error, hint)}
          className={cx(control, 'h-12 appearance-none pr-10', className)}
          {...rest}
        >
          {placeholder && <option value="">{placeholder}</option>}
          {options.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
        <ChevronDown aria-hidden className="pointer-events-none absolute top-1/2 right-3.5 size-4 -translate-y-1/2 text-muted" />
      </div>
    </Wrap>
  )
}

/** Inline search box with an icon, used above filtered lists. */
export function SearchInput({ label, className, icon, ...rest }: { label: string; icon: ReactNode } & InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className={cx('relative block', className)}>
      <span className="sr-only">{label}</span>
      <span aria-hidden className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-muted">
        {icon}
      </span>
      <input type="search" className={cx(control, 'h-12 rounded-full pl-11')} {...rest} />
    </label>
  )
}

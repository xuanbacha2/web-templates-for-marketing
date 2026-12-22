import { Check, ChevronDown } from 'lucide-react'
import { useId, type InputHTMLAttributes, type ReactNode, type SelectHTMLAttributes, type TextareaHTMLAttributes } from 'react'

import { cx } from '../lib/cx'

const control =
  'block w-full rounded-none border bg-shell px-4 text-[16px] text-ink placeholder:text-faint transition-colors duration-150 hov:border-ink focus-visible:border-ink focus-visible:outline-2 focus-visible:outline-offset-0 disabled:cursor-not-allowed disabled:bg-paper disabled:text-faint'

function border(error?: string) {
  return error ? 'border-danger' : 'border-line'
}

type Wrap = { label: string; hint?: string; error?: string; optional?: boolean; className?: string }

function Shell({ id, label, hint, error, optional, className, children }: Wrap & { id: string; children: ReactNode }) {
  return (
    <div className={cx('flex flex-col gap-2', className)}>
      <label htmlFor={id} className="flex items-baseline justify-between gap-3 text-[14px] font-medium text-ink-2">
        {label}
        {optional && <span className="text-[13px] font-normal text-muted">Không bắt buộc</span>}
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} className="text-[14px] text-danger">
          {error}
        </p>
      ) : hint ? (
        <p id={`${id}-hint`} className="text-[14px] text-muted">
          {hint}
        </p>
      ) : null}
    </div>
  )
}

function describedBy(id: string, error?: string, hint?: string) {
  return error ? `${id}-error` : hint ? `${id}-hint` : undefined
}

export function TextField({ label, hint, error, optional, className, ...rest }: Wrap & InputHTMLAttributes<HTMLInputElement> & { 'data-force'?: string }) {
  const id = useId()
  return (
    <Shell id={id} label={label} hint={hint} error={error} optional={optional} className={className}>
      <input id={id} aria-invalid={error ? true : undefined} aria-describedby={describedBy(id, error, hint)} className={cx(control, border(error), 'h-[52px]')} {...rest} />
    </Shell>
  )
}

export function TextArea({ label, hint, error, optional, className, ...rest }: Wrap & TextareaHTMLAttributes<HTMLTextAreaElement>) {
  const id = useId()
  return (
    <Shell id={id} label={label} hint={hint} error={error} optional={optional} className={className}>
      <textarea id={id} rows={5} aria-invalid={error ? true : undefined} aria-describedby={describedBy(id, error, hint)} className={cx(control, border(error), 'min-h-[132px] resize-y py-3.5 leading-relaxed')} {...rest} />
    </Shell>
  )
}

export function SelectField({ label, hint, error, optional, className, options, placeholder, ...rest }: Wrap & SelectHTMLAttributes<HTMLSelectElement> & { options: readonly (string | { value: string; label: string })[]; placeholder?: string; 'data-force'?: string }) {
  const id = useId()
  return (
    <Shell id={id} label={label} hint={hint} error={error} optional={optional} className={className}>
      <div className="relative">
        <select id={id} aria-invalid={error ? true : undefined} aria-describedby={describedBy(id, error, hint)} className={cx(control, border(error), 'h-[52px] pr-11')} {...rest}>
          {placeholder !== undefined && <option value="">{placeholder}</option>}
          {options.map((o) => {
            const opt = typeof o === 'string' ? { value: o, label: o } : o
            return (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            )
          })}
        </select>
        <ChevronDown aria-hidden strokeWidth={1.6} className="pointer-events-none absolute top-1/2 right-4 size-[18px] -translate-y-1/2 text-muted" />
      </div>
    </Shell>
  )
}

export function Checkbox({ label, error, className, children, ...rest }: { label: ReactNode; error?: string; className?: string; children?: ReactNode } & Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> & { 'data-force'?: string }) {
  const id = useId()
  return (
    <div className={className}>
      <label htmlFor={id} className="group flex min-h-10 cursor-pointer items-start gap-3 py-2 text-[15px] leading-snug text-ink-2">
        <span className="relative mt-0.5 grid size-5 shrink-0 place-items-center">
          <input
            id={id}
            type="checkbox"
            aria-invalid={error ? true : undefined}
            aria-describedby={error ? `${id}-error` : undefined}
            className={cx('peer size-5 cursor-pointer appearance-none rounded-xs border bg-shell transition-colors checked:border-ink checked:bg-ink hov:border-ink disabled:cursor-not-allowed disabled:opacity-50', error ? 'border-danger' : 'border-line-strong')}
            {...rest}
          />
          <Check aria-hidden strokeWidth={2.4} className="pointer-events-none absolute size-3.5 text-paper opacity-0 peer-checked:opacity-100" />
        </span>
        <span>{label}</span>
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-2 pl-8 text-[14px] text-danger">
          {error}
        </p>
      )}
    </div>
  )
}

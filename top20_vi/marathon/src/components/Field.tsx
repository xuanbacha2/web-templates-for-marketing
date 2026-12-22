import { Check, ChevronDown } from 'lucide-react'
import { useId, type InputHTMLAttributes, type ReactNode, type SelectHTMLAttributes, type TextareaHTMLAttributes } from 'react'

import { cx } from '../lib/cx'

type Wrap = { label: string; hint?: string; error?: string; className?: string; optional?: boolean }

const control =
  'w-full rounded-[var(--radius-sm)] border bg-white px-3.5 text-[0.9rem] text-ink placeholder:text-[#8a8ba0] transition-[border-color,box-shadow] duration-[var(--duration-fast)] focus:outline-none focus:ring-3 focus:ring-iris/25 disabled:bg-tint-2 disabled:text-muted data-[force=focus]:ring-3 data-[force=focus]:ring-iris/25 data-[force=focus]:border-iris data-[force=hover]:border-iris-soft hover:border-iris-soft'

function FieldShell({ id, label, hint, error, className, optional, children }: Wrap & { id: string; children: ReactNode }) {
  return (
    <div className={cx('flex flex-col gap-1.5', className)}>
      <label htmlFor={id} className="text-[0.8125rem] font-medium text-ink">
        {label}
        {optional && <span className="ml-1 font-normal text-muted">(không bắt buộc)</span>}
      </label>
      {children}
      {error ? (
        <p id={`${id}-e`} className="text-[0.78rem] font-medium text-danger">
          {error}
        </p>
      ) : hint ? (
        <p id={`${id}-h`} className="text-[0.78rem] text-muted">
          {hint}
        </p>
      ) : null}
    </div>
  )
}

const describedBy = (id: string, error?: string, hint?: string) => (error ? `${id}-e` : hint ? `${id}-h` : undefined)
const border = (error?: string) => (error ? 'border-danger focus:border-danger' : 'border-line focus:border-iris')

export function Input({ label, hint, error, className, optional, force, ...rest }: Wrap & InputHTMLAttributes<HTMLInputElement> & { force?: 'hover' | 'focus' }) {
  const id = useId()
  return (
    <FieldShell {...{ id, label, hint, error, className, optional }}>
      <input id={id} data-force={force} aria-invalid={!!error || undefined} aria-describedby={describedBy(id, error, hint)} className={cx(control, 'h-11', border(error))} {...rest} />
    </FieldShell>
  )
}

export function Textarea({ label, hint, error, className, optional, ...rest }: Wrap & TextareaHTMLAttributes<HTMLTextAreaElement>) {
  const id = useId()
  return (
    <FieldShell {...{ id, label, hint, error, className, optional }}>
      <textarea id={id} aria-invalid={!!error || undefined} aria-describedby={describedBy(id, error, hint)} className={cx(control, 'min-h-28 py-2.5', border(error))} {...rest} />
    </FieldShell>
  )
}

export function Select({ label, hint, error, className, optional, children, ...rest }: Wrap & SelectHTMLAttributes<HTMLSelectElement>) {
  const id = useId()
  return (
    <FieldShell {...{ id, label, hint, error, className, optional }}>
      <div className="relative">
        <select id={id} aria-invalid={!!error || undefined} aria-describedby={describedBy(id, error, hint)} className={cx(control, 'h-11 appearance-none pr-10', border(error))} {...rest}>
          {children}
        </select>
        <ChevronDown aria-hidden className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-muted" />
      </div>
    </FieldShell>
  )
}

export function Checkbox({ label, error, className, children, ...rest }: { label?: string; error?: string; className?: string; children?: ReactNode } & InputHTMLAttributes<HTMLInputElement>) {
  const id = useId()
  return (
    <div className={className}>
      <label htmlFor={id} className="group flex min-h-10 cursor-pointer items-start gap-3 py-1 text-[0.875rem] text-ink">
        <span className="relative mt-0.5 grid size-5 shrink-0 place-items-center">
          <input id={id} type="checkbox" aria-invalid={!!error || undefined} aria-describedby={error ? `${id}-e` : undefined} className="peer absolute inset-0 cursor-pointer appearance-none rounded-[6px] border border-[#a9abc4] bg-white transition-colors checked:border-iris checked:bg-iris focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-iris-deep disabled:opacity-50" {...rest} />
          <Check aria-hidden className="pointer-events-none relative size-3.5 text-white opacity-0 peer-checked:opacity-100" strokeWidth={3} />
        </span>
        <span>{children ?? label}</span>
      </label>
      {error && (
        <p id={`${id}-e`} className="mt-1 pl-8 text-[0.78rem] font-medium text-danger">
          {error}
        </p>
      )}
    </div>
  )
}

/** A large selectable card backed by a native radio input. */
export function RadioCard({ name, value, checked, onChange, title, meta, children, disabled, className }: { name: string; value: string; checked: boolean; onChange: (v: string) => void; title: ReactNode; meta?: ReactNode; children?: ReactNode; disabled?: boolean; className?: string }) {
  return (
    <label
      className={cx(
        'relative flex cursor-pointer flex-col gap-1 rounded-[var(--radius-md)] border bg-white p-4 transition-[border-color,box-shadow,background-color] duration-[var(--duration-fast)] has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-iris-deep',
        checked ? 'border-iris bg-tint-2 shadow-[0_0_0_1px_var(--color-iris)]' : 'border-line hover:border-iris-soft',
        disabled && 'cursor-not-allowed opacity-55',
        className,
      )}
    >
      <input type="radio" name={name} value={value} checked={checked} disabled={disabled} onChange={() => onChange(value)} className="sr-only" />
      <span className="flex items-start justify-between gap-3">
        <span className="font-semibold text-ink">{title}</span>
        <span aria-hidden className={cx('mt-0.5 grid size-5 shrink-0 place-items-center rounded-full border', checked ? 'border-iris bg-iris' : 'border-[#a9abc4] bg-white')}>
          {checked && <span className="size-2 rounded-full bg-white" />}
        </span>
      </span>
      {meta && <span className="text-[0.8rem] text-muted">{meta}</span>}
      {children}
    </label>
  )
}

export function FormError({ children }: { children?: ReactNode }) {
  if (!children) return null
  return (
    <div role="alert" className="rounded-[var(--radius-sm)] border border-[#f0c6cc] bg-[#fdf0f2] px-4 py-3 text-sm font-medium text-danger">
      {children}
    </div>
  )
}

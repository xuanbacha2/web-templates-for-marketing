import { AlertCircle, Check, CheckCircle2 } from 'lucide-react'
import { useId, type InputHTMLAttributes, type ReactNode, type SelectHTMLAttributes, type TextareaHTMLAttributes } from 'react'

import { cx } from '../lib/cx'

type FieldRender = (props: { id: string; 'aria-invalid'?: boolean; 'aria-describedby'?: string }) => ReactNode

/** Label, control, hint and error, wired together for screen readers. */
export function Field({
  label,
  hint,
  error,
  optional,
  className,
  children,
}: {
  label: string
  hint?: string
  error?: string
  optional?: boolean
  className?: string
  children: FieldRender
}) {
  const id = useId()
  const describedBy = [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(' ') || undefined
  return (
    <div className={cx('flex flex-col gap-1.5', className)}>
      <label htmlFor={id} className="label text-ink-2">
        {label}
        {optional && <span className="font-normal text-muted"> (optional)</span>}
      </label>
      {children({ id, 'aria-invalid': error ? true : undefined, 'aria-describedby': describedBy })}
      {hint && !error && (
        <p id={`${id}-hint`} className="text-sm text-muted">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className="flex items-start gap-1.5 text-sm text-danger">
          <AlertCircle className="mt-0.5 size-3.5 shrink-0" aria-hidden />
          {error}
        </p>
      )}
    </div>
  )
}

export function Input({ className, ...rest }: InputHTMLAttributes<HTMLInputElement> & { 'data-force'?: string }) {
  return <input className={cx('input', className)} {...rest} />
}

export function Select({ className, children, ...rest }: SelectHTMLAttributes<HTMLSelectElement> & { 'data-force'?: string }) {
  return (
    <select className={cx('input', className)} {...rest}>
      {children}
    </select>
  )
}

export function Textarea({ className, ...rest }: TextareaHTMLAttributes<HTMLTextAreaElement> & { 'data-force'?: string }) {
  return <textarea className={cx('input', className)} {...rest} />
}

export function Checkbox({
  label,
  className,
  ...rest
}: Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> & { label: ReactNode; 'data-force'?: string }) {
  return (
    <label className={cx('group inline-flex min-h-10 cursor-pointer items-center gap-3 text-[0.9375rem] has-[:disabled]:cursor-not-allowed has-[:disabled]:opacity-50', className)}>
      <span className="relative inline-flex size-5 shrink-0">
        <input type="checkbox" className="peer absolute inset-0 size-5 cursor-pointer appearance-none rounded-[var(--radius-xs)] border border-line-strong bg-surface transition-colors checked:border-ink checked:bg-ink hover:border-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink disabled:cursor-not-allowed" {...rest} />
        <Check className="pointer-events-none absolute inset-0.5 size-4 text-white opacity-0 peer-checked:opacity-100" aria-hidden strokeWidth={2.5} />
      </span>
      <span>{label}</span>
    </label>
  )
}

export function FormMessage({ tone, children, className }: { tone: 'error' | 'success'; children: ReactNode; className?: string }) {
  const Icon = tone === 'error' ? AlertCircle : CheckCircle2
  return (
    <div
      role={tone === 'error' ? 'alert' : 'status'}
      className={cx(
        'flex items-start gap-2.5 rounded-[var(--radius-sm)] border px-4 py-3 text-[0.9375rem]',
        tone === 'error' ? 'border-danger/40 bg-signal-soft text-danger' : 'border-success/35 bg-[#e3eee6] text-success',
        className,
      )}
    >
      <Icon className="mt-0.5 size-4 shrink-0" aria-hidden />
      <div>{children}</div>
    </div>
  )
}

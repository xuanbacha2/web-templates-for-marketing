import { ChevronDown } from 'lucide-react'
import { useId, type InputHTMLAttributes, type ReactNode, type SelectHTMLAttributes, type TextareaHTMLAttributes } from 'react'

import { cx } from '../lib/cx'

type Shared = { label: string; hint?: string; error?: string; optional?: boolean; className?: string; 'data-force'?: string }

const CONTROL =
  'w-full border-0 border-b bg-transparent px-0 py-2.5 text-[16px] text-ink placeholder:text-muted/80 transition-colors duration-[var(--duration-base)] focus:border-ink focus:shadow-[0_1px_0_0_var(--color-ink)] focus:outline-none focus-visible:outline-none data-[force=focus]:shadow-[0_1px_0_0_var(--color-ink)] disabled:opacity-50 aria-[invalid=true]:border-danger data-[force=focus]:border-ink data-[force=hover]:border-ink-2 hover:border-ink-2'

function Frame({ id, label, hint, error, optional, className, children }: Shared & { id: string; children: ReactNode }) {
  return (
    <div className={cx('flex flex-col gap-1', className)}>
      <label htmlFor={id} className="label-track text-ink-2">
        {label}
        {optional && <span className="ml-2 tracking-normal normal-case text-muted">không bắt buộc</span>}
      </label>
      {children}
      {error ? (
        <p id={`${id}-msg`} role="alert" className="text-[13px] text-danger">
          {error}
        </p>
      ) : hint ? (
        <p id={`${id}-msg`} className="text-[13px] text-muted">
          {hint}
        </p>
      ) : null}
    </div>
  )
}

export function TextField({ label, hint, error, optional, className, id, ...rest }: Shared & InputHTMLAttributes<HTMLInputElement>) {
  const auto = useId()
  const fid = id ?? auto
  return (
    <Frame {...{ id: fid, label, hint, error, optional, className }}>
      <input
        id={fid}
        aria-invalid={error ? true : undefined}
        aria-describedby={error || hint ? `${fid}-msg` : undefined}
        className={cx(CONTROL, 'border-line-strong')}
        {...rest}
      />
    </Frame>
  )
}

export function TextArea({ label, hint, error, optional, className, id, ...rest }: Shared & TextareaHTMLAttributes<HTMLTextAreaElement>) {
  const auto = useId()
  const fid = id ?? auto
  return (
    <Frame {...{ id: fid, label, hint, error, optional, className }}>
      <textarea
        id={fid}
        rows={4}
        aria-invalid={error ? true : undefined}
        aria-describedby={error || hint ? `${fid}-msg` : undefined}
        className={cx(CONTROL, 'resize-y border-line-strong')}
        {...rest}
      />
    </Frame>
  )
}

export function SelectField({
  label,
  hint,
  error,
  optional,
  className,
  id,
  options,
  placeholder,
  ...rest
}: Shared & SelectHTMLAttributes<HTMLSelectElement> & { options: readonly (string | { value: string; label: string })[]; placeholder?: string }) {
  const auto = useId()
  const fid = id ?? auto
  return (
    <Frame {...{ id: fid, label, hint, error, optional, className }}>
      <div className="relative">
        <select
          id={fid}
          aria-invalid={error ? true : undefined}
          aria-describedby={error || hint ? `${fid}-msg` : undefined}
          className={cx(CONTROL, 'appearance-none border-line-strong pr-8')}
          {...rest}
        >
          {placeholder !== undefined && <option value="">{placeholder}</option>}
          {options.map((o) => typeof o === 'string' ? { value: o, label: o } : o).map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
        <ChevronDown className="pointer-events-none absolute top-1/2 right-0 size-4 -translate-y-1/2 text-muted" strokeWidth={1.5} aria-hidden />
      </div>
    </Frame>
  )
}

/** A set of pill choices that behaves as a radio group. */
export function ChoiceGroup({
  label,
  options,
  value,
  onChange,
  error,
  name,
  className,
}: {
  label: string
  options: readonly string[]
  value: string
  onChange: (v: string) => void
  error?: string
  name: string
  className?: string
}) {
  const id = useId()
  return (
    <fieldset className={cx('flex flex-col gap-3', className)} aria-describedby={error ? `${id}-msg` : undefined}>
      <legend className="mb-3 label-track text-ink-2">{label}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => (
          <label key={o} className="relative">
            <input type="radio" name={name} value={o} checked={value === o} onChange={() => onChange(o)} className="peer sr-only" />
            <span className="inline-flex min-h-10 cursor-pointer items-center border border-line-strong px-4 text-[14px] text-ink-2 transition-colors peer-checked:border-espresso peer-checked:bg-espresso peer-checked:text-cream peer-focus-visible:outline-2 peer-focus-visible:outline-offset-3 peer-focus-visible:outline-ink hover:border-ink">
              {o}
            </span>
          </label>
        ))}
      </div>
      {error && (
        <p id={`${id}-msg`} role="alert" className="text-[13px] text-danger">
          {error}
        </p>
      )}
    </fieldset>
  )
}

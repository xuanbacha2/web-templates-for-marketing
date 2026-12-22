import { ArrowRight, LoaderCircle } from 'lucide-react'
import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { Link, type LinkProps } from 'react-router'

import { cx } from '../lib/cx'

export type ButtonVariant = 'solid' | 'signal' | 'outline' | 'ghost' | 'light'
export type ButtonSize = 'sm' | 'md' | 'lg'

type Common = { variant?: ButtonVariant; size?: ButtonSize; className?: string; 'data-force'?: string }

export function buttonClass({ variant = 'solid', size = 'md', className }: Common) {
  return cx('btn', `btn-${variant}`, `btn-${size}`, className)
}

export function Button({
  variant,
  size,
  loading,
  className,
  children,
  disabled,
  type = 'button',
  ...rest
}: Common & ButtonHTMLAttributes<HTMLButtonElement> & { loading?: boolean }) {
  return (
    <button
      type={type}
      className={buttonClass({ variant, size, className })}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...rest}
    >
      {loading && <LoaderCircle className="size-4 animate-spin" aria-hidden />}
      {children}
    </button>
  )
}

export function ButtonLink({ variant, size, className, children, ...rest }: Common & LinkProps) {
  return (
    <Link className={buttonClass({ variant, size, className })} {...rest}>
      {children}
    </Link>
  )
}

export function IconButton({
  className,
  size = 'md',
  tone = 'ink',
  children,
  type = 'button',
  ...rest
}: ButtonHTMLAttributes<HTMLButtonElement> & { size?: 'sm' | 'md'; tone?: 'ink' | 'light'; 'aria-label': string; 'data-force'?: string }) {
  return (
    <button
      type={type}
      className={cx(
        'inline-flex shrink-0 items-center justify-center rounded-[var(--radius-sm)] transition-colors duration-150 disabled:cursor-not-allowed disabled:opacity-40',
        size === 'sm' ? 'size-10' : 'size-11',
        tone === 'ink'
          ? 'text-ink hover:bg-ink/8 data-[force=hover]:bg-ink/8'
          : 'text-white hover:bg-white/12 data-[force=hover]:bg-white/12',
        className,
      )}
      {...rest}
    >
      {children}
    </button>
  )
}

/** Text link with an arrow that nudges on hover. */
export function ArrowLink({ children, className, ...rest }: LinkProps & { children: ReactNode; 'data-force'?: string }) {
  return (
    <Link
      className={cx(
        'group inline-flex min-h-10 items-center gap-2 text-[0.9375rem] font-medium text-ink transition-colors hover:text-signal-deep data-[force=hover]:text-signal-deep',
        className,
      )}
      {...rest}
    >
      <span className="link-line">{children}</span>
      <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1 group-data-[force=hover]:translate-x-1" aria-hidden />
    </Link>
  )
}

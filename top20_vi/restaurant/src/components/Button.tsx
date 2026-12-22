import { ArrowRight, ArrowUpRight } from 'lucide-react'
import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { Link, type LinkProps } from 'react-router'

import { cx } from '../lib/cx'
import { Spinner } from './Spinner'

export type ButtonVariant = 'primary' | 'outline' | 'ink' | 'ghost' | 'light'
export type ButtonSize = 'sm' | 'md' | 'lg'
/** Pins a visual state for the style guide. */
export type Force = 'hover' | 'focus' | 'pressed'

const base =
  'group/btn round relative inline-flex select-none items-center justify-center gap-2 whitespace-nowrap rounded-full font-semibold transition-[background-color,color,border-color,transform,box-shadow] duration-[var(--duration-fast)] ease-[var(--ease-out-soft)] focus-visible:outline-none focus-visible:shadow-[var(--shadow-focus)] data-[force=focus]:shadow-[var(--shadow-focus)] active:scale-[0.98] data-[force=pressed]:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-45 disabled:active:scale-100 aria-busy:cursor-progress'

const variants: Record<ButtonVariant, string> = {
  primary: 'bg-rust text-cream hover:bg-rust-deep data-[force=hover]:bg-rust-deep data-[force=pressed]:bg-rust-deep',
  outline:
    'border border-rust text-rust hover:bg-rust hover:text-cream data-[force=hover]:bg-rust data-[force=hover]:text-cream data-[force=pressed]:bg-rust-deep data-[force=pressed]:text-cream',
  ink: 'bg-ink text-cream hover:bg-ink-2 data-[force=hover]:bg-ink-2 data-[force=pressed]:bg-black',
  ghost: 'text-ink hover:bg-sand data-[force=hover]:bg-sand data-[force=pressed]:bg-line',
  light: 'bg-cream text-rust hover:bg-paper data-[force=hover]:bg-paper data-[force=pressed]:bg-sand focus-visible:shadow-[0_0_0_3px_rgb(239_235_228/0.5)]',
}

const sizes: Record<ButtonSize, string> = {
  sm: 'h-10 px-4 text-[0.8125rem]',
  md: 'h-12 px-6 text-sm',
  lg: 'h-14 px-8 text-[0.9375rem]',
}

export const buttonClass = (variant: ButtonVariant = 'primary', size: ButtonSize = 'md', className?: string) =>
  cx(base, variants[variant], sizes[size], className)

type Common = { variant?: ButtonVariant; size?: ButtonSize; force?: Force; arrow?: boolean; children: ReactNode }

const Arrow = () => <ArrowRight aria-hidden className="size-4 transition-transform duration-[var(--duration-base)] group-hover/btn:translate-x-0.5" />

export function Button({
  variant,
  size,
  force,
  loading,
  arrow,
  className,
  children,
  disabled,
  type = 'button',
  ...rest
}: Common & ButtonHTMLAttributes<HTMLButtonElement> & { loading?: boolean }) {
  return (
    <button
      type={type}
      data-force={force}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={buttonClass(variant, size, className)}
      {...rest}
    >
      {loading && <Spinner className="size-4" />}
      <span className={cx('inline-flex items-center gap-2', loading && 'opacity-80')}>{children}</span>
      {arrow && !loading && <Arrow />}
    </button>
  )
}

export function ButtonLink({ variant, size, force, arrow, className, children, ...rest }: Common & LinkProps) {
  return (
    <Link data-force={force} className={buttonClass(variant, size, className)} {...rest}>
      {children}
      {arrow && <Arrow />}
    </Link>
  )
}

export function IconButton({
  className,
  size = 'md',
  force,
  variant = 'ghost',
  ...rest
}: ButtonHTMLAttributes<HTMLButtonElement> & { size?: 'sm' | 'md'; force?: Force; variant?: 'ghost' | 'light' | 'outline'; 'aria-label': string }) {
  return (
    <button
      type="button"
      data-force={force}
      className={cx(
        base,
        variant === 'light' ? 'bg-cream/95 text-ink shadow-[var(--shadow-card)] hover:bg-paper data-[force=hover]:bg-paper' : variants[variant],
        size === 'sm' ? 'size-10' : 'size-11',
        'p-0',
        className,
      )}
      {...rest}
    />
  )
}

/** Uppercase text link with the reference's diagonal arrow. */
export function ArrowLink({ className, children, force, ...rest }: LinkProps & { force?: Force }) {
  return (
    <Link
      data-force={force}
      className={cx(
        'group/arrow caps inline-flex min-h-10 items-center gap-2 text-[0.8125rem] text-rust focus-visible:outline-offset-2 data-[force=focus]:outline-2 data-[force=focus]:outline-rust',
        className,
      )}
      {...rest}
    >
      <span className="link-underline" data-force={force === 'hover' ? 'hover' : undefined}>
        {children}
      </span>
      <ArrowUpRight
        aria-hidden
        strokeWidth={1.6}
        className="size-4 transition-transform duration-[var(--duration-base)] ease-[var(--ease-out-soft)] group-hover/arrow:translate-x-0.5 group-hover/arrow:-translate-y-0.5 group-data-[force=hover]/arrow:translate-x-0.5"
      />
    </Link>
  )
}

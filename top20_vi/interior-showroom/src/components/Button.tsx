import { ArrowRight, LoaderCircle } from 'lucide-react'
import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react'
import { Link, type LinkProps } from 'react-router'

import { cx } from '../lib/cx'

export type Variant = 'solid' | 'outline' | 'light' | 'outline-light' | 'ghost'
export type Size = 'sm' | 'md' | 'lg'

const BASE =
  'group/btn relative inline-flex select-none items-center justify-center gap-2.5 whitespace-nowrap label-track transition-[background-color,color,border-color,transform,box-shadow] duration-[var(--duration-base)] ease-[var(--ease-out-soft)] active:scale-[0.98] data-[force=pressed]:scale-[0.98] disabled:pointer-events-none disabled:opacity-45 aria-disabled:pointer-events-none aria-disabled:opacity-45'

const VARIANTS: Record<Variant, string> = {
  solid: 'bg-espresso text-cream hover:bg-ink-2 data-[force=hover]:bg-ink-2 data-[force=pressed]:bg-ink',
  outline: 'border border-ink/30 text-ink hover:border-ink hover:bg-ink hover:text-cream data-[force=hover]:border-ink data-[force=hover]:bg-ink data-[force=hover]:text-cream',
  light: 'on-dark bg-cream text-espresso hover:bg-white data-[force=hover]:bg-white',
  'outline-light': 'on-dark border border-cream/40 text-cream hover:border-cream hover:bg-cream hover:text-espresso data-[force=hover]:bg-cream data-[force=hover]:text-espresso',
  ghost: 'text-ink hover:bg-sand data-[force=hover]:bg-sand',
}

const SIZES: Record<Size, string> = {
  sm: 'h-10 px-4',
  md: 'h-12 px-6',
  lg: 'h-14 px-8',
}

const forceFocus = (dark: boolean) =>
  cx('data-[force=focus]:outline-2 data-[force=focus]:outline-offset-3', dark ? 'data-[force=focus]:outline-cream' : 'data-[force=focus]:outline-ink')

export function buttonClass(variant: Variant = 'solid', size: Size = 'md', className?: string) {
  return cx(BASE, VARIANTS[variant], SIZES[size], forceFocus(variant === 'light' || variant === 'outline-light'), className)
}

type Common = { variant?: Variant; size?: Size; icon?: boolean; 'data-force'?: string }

export const Button = forwardRef<HTMLButtonElement, ButtonHTMLAttributes<HTMLButtonElement> & Common & { loading?: boolean }>(function Button(
  { variant, size, icon, loading, className, children, disabled, type = 'button', ...rest },
  ref,
) {
  return (
    <button ref={ref} type={type} disabled={disabled || loading} aria-busy={loading || undefined} className={buttonClass(variant, size, className)} {...rest}>
      <span className={cx('inline-flex items-center gap-2.5', loading && 'opacity-0')}>
        {children}
        {icon && <ArrowRight className="size-4 transition-transform duration-[var(--duration-base)] group-hover/btn:translate-x-1" strokeWidth={1.5} aria-hidden />}
      </span>
      {loading && <LoaderCircle className="absolute size-4 animate-spin" aria-hidden />}
    </button>
  )
})

export function ButtonLink({ variant, size, icon, className, children, ...rest }: LinkProps & Common & { children: ReactNode }) {
  return (
    <Link className={buttonClass(variant, size, className)} {...rest}>
      {children}
      {icon && <ArrowRight className="size-4 transition-transform duration-[var(--duration-base)] group-hover/btn:translate-x-1" strokeWidth={1.5} aria-hidden />}
    </Link>
  )
}

export const IconButton = forwardRef<HTMLButtonElement, ButtonHTMLAttributes<HTMLButtonElement> & { tone?: 'dark' | 'light'; size?: 'sm' | 'md'; 'data-force'?: string }>(
  function IconButton({ tone = 'dark', size = 'md', className, type = 'button', ...rest }, ref) {
    return (
      <button
        ref={ref}
        type={type}
        className={cx(
          'inline-flex shrink-0 items-center justify-center rounded-full border transition-colors duration-[var(--duration-base)] disabled:pointer-events-none disabled:opacity-40',
          size === 'md' ? 'size-11' : 'size-10',
          tone === 'dark'
            ? 'border-ink/20 text-ink hover:border-ink hover:bg-ink hover:text-cream data-[force=hover]:bg-ink data-[force=hover]:text-cream'
            : 'on-dark border-cream/30 text-cream hover:border-cream hover:bg-cream hover:text-espresso data-[force=hover]:bg-cream data-[force=hover]:text-espresso',
          forceFocus(tone === 'light'),
          className,
        )}
        {...rest}
      />
    )
  },
)

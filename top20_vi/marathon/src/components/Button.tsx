import { ArrowUpRight, LoaderCircle } from 'lucide-react'
import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react'
import { Link, type LinkProps } from 'react-router'

import { cx } from '../lib/cx'

export type Variant = 'primary' | 'light' | 'soft' | 'outline' | 'ghost' | 'danger'
export type Size = 'sm' | 'md' | 'lg'
export type Force = 'hover' | 'focus' | 'pressed'

// `data-force` pins a state for the style guide; the selectors mirror :hover etc.
const base =
  'relative inline-flex select-none items-center justify-center gap-2 whitespace-nowrap rounded-full font-medium transition-[background-color,color,box-shadow,transform] duration-[var(--duration-fast)] ease-[var(--ease-out-soft)] active:scale-[0.97] data-[force=pressed]:scale-[0.97] disabled:pointer-events-none disabled:opacity-45 data-[force=focus]:outline-3 data-[force=focus]:outline-offset-3 data-[force=focus]:outline-iris-deep'

export const variants: Record<Variant, string> = {
  primary: 'bg-iris text-white hover:bg-iris-deep data-[force=hover]:bg-iris-deep data-[force=pressed]:bg-iris-deep shadow-[0_8px_20px_-10px_rgb(90_83_180/0.8)]',
  light: 'bg-white text-ink hover:bg-tint data-[force=hover]:bg-tint data-[force=pressed]:bg-tint shadow-[var(--shadow-card)]',
  soft: 'bg-tint text-iris-ink hover:bg-[#dfe2fa] data-[force=hover]:bg-[#dfe2fa] data-[force=pressed]:bg-[#d4d8f8]',
  outline: 'border border-line bg-white text-ink hover:border-iris hover:text-iris-ink data-[force=hover]:border-iris data-[force=hover]:text-iris-ink',
  ghost: 'text-iris-ink hover:bg-tint data-[force=hover]:bg-tint data-[force=pressed]:bg-tint',
  danger: 'bg-white text-danger border border-[#f0c6cc] hover:bg-[#fdf0f2] data-[force=hover]:bg-[#fdf0f2]',
}

export const sizes: Record<Size, string> = {
  sm: 'h-10 px-4 text-[0.8125rem]',
  md: 'h-11 px-5 text-sm',
  lg: 'h-13 px-7 text-[0.95rem]',
}

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant; size?: Size; loading?: boolean; icon?: ReactNode; force?: Force }

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button({ variant = 'primary', size = 'md', loading, icon, className, children, disabled, force, type = 'button', ...rest }, ref) {
  return (
    <button ref={ref} type={type} data-force={force} disabled={disabled || loading} aria-busy={loading || undefined} className={cx(base, variants[variant], sizes[size], className)} {...rest}>
      {loading ? <LoaderCircle aria-hidden className="size-4 animate-spin" /> : icon}
      {children}
    </button>
  )
})

export function ButtonLink({ variant = 'primary', size = 'md', className, children, icon, force, ...rest }: LinkProps & { variant?: Variant; size?: Size; icon?: ReactNode; force?: Force }) {
  return (
    <Link data-force={force} className={cx(base, variants[variant], sizes[size], className)} {...rest}>
      {icon}
      {children}
    </Link>
  )
}

/** The reference's pill with a dark arrow disc on the right ("Register Here ↗"). */
export function ArrowPill({ children, className, force, ...rest }: LinkProps & { force?: Force }) {
  return (
    <Link
      data-force={force}
      className={cx(
        'group inline-flex h-11 items-center gap-3 rounded-[12px] bg-white py-1.5 pr-1.5 pl-4 text-[0.875rem] font-medium text-ink shadow-[var(--shadow-card)] transition-[transform,background-color] duration-[var(--duration-fast)] hover:bg-tint active:scale-[0.97] data-[force=hover]:bg-tint data-[force=pressed]:scale-[0.97] data-[force=focus]:outline-3 data-[force=focus]:outline-offset-3 data-[force=focus]:outline-white',
        className,
      )}
      {...rest}
    >
      {children}
      <span aria-hidden className="grid size-8 place-items-center rounded-full bg-ink text-white transition-transform duration-[var(--duration-base)] ease-[var(--ease-spring)] group-hover:rotate-45 group-data-[force=hover]:rotate-45">
        <ArrowUpRight className="size-4" />
      </span>
    </Link>
  )
}

/** Circular arrow used on announcement cards and photo tiles. */
export function ArrowDisc({ tone = 'white', className, size = 'md' }: { tone?: 'white' | 'outline' | 'iris' | 'glass'; className?: string; size?: 'sm' | 'md' }) {
  return (
    <span
      aria-hidden
      className={cx(
        'grid shrink-0 place-items-center rounded-full transition-transform duration-[var(--duration-base)] ease-[var(--ease-spring)] group-hover:rotate-45 group-focus-visible:rotate-45 group-data-[force=hover]:rotate-45',
        size === 'md' ? 'size-10' : 'size-8',
        tone === 'white' && 'bg-white text-ink',
        tone === 'outline' && 'border border-ink/70 bg-white text-ink',
        tone === 'iris' && 'bg-iris text-white',
        tone === 'glass' && 'border border-white/70 bg-white/15 text-white backdrop-blur-sm',
        className,
      )}
    >
      <ArrowUpRight className={size === 'md' ? 'size-[18px]' : 'size-4'} />
    </span>
  )
}

export const IconButton = forwardRef<HTMLButtonElement, ButtonHTMLAttributes<HTMLButtonElement> & { 'aria-label': string; tone?: 'soft' | 'white' | 'ghost' | 'glass'; force?: Force }>(function IconButton({ className, tone = 'soft', force, type = 'button', ...rest }, ref) {
  return (
    <button
      ref={ref}
      type={type}
      data-force={force}
      className={cx(
        'inline-grid size-10 shrink-0 place-items-center rounded-full transition-[background-color,transform] duration-[var(--duration-fast)] active:scale-95 disabled:opacity-40 data-[force=pressed]:scale-95 data-[force=focus]:outline-3 data-[force=focus]:outline-offset-3 data-[force=focus]:outline-iris-deep',
        tone === 'soft' && 'bg-tint text-iris-ink hover:bg-[#dfe2fa] data-[force=hover]:bg-[#dfe2fa]',
        tone === 'white' && 'bg-white text-ink shadow-[var(--shadow-card)] hover:bg-tint data-[force=hover]:bg-tint',
        tone === 'ghost' && 'text-ink hover:bg-tint data-[force=hover]:bg-tint',
        tone === 'glass' && 'bg-white/85 text-ink backdrop-blur hover:bg-white',
        className,
      )}
      {...rest}
    />
  )
})

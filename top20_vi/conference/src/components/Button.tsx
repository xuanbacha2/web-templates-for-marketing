import { ChevronsRight, LoaderCircle } from 'lucide-react'
import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { Link } from 'react-router'

import { cx } from '../lib/cx'

export type ButtonVariant = 'primary' | 'pink' | 'lime' | 'dark' | 'outline' | 'light'
export type ButtonSize = 'sm' | 'md' | 'lg'
type Force = 'hover' | 'focus' | 'pressed'

const base =
  'group/btn relative inline-flex select-none items-center justify-center gap-2 whitespace-nowrap rounded-full font-medium transition-[background-color,color,box-shadow,transform] duration-[var(--duration-fast)] ease-[var(--ease-out-soft)] focus-visible:outline-3 focus-visible:outline-offset-3 disabled:cursor-not-allowed disabled:opacity-45 aria-disabled:cursor-not-allowed aria-disabled:opacity-45 active:translate-y-px data-[force=pressed]:translate-y-px'

const variants: Record<ButtonVariant, string> = {
  primary:
    'bg-cobalt text-paper shadow-[inset_0_-2px_0_rgb(0_0_0/0.25)] hover:bg-cobalt-2 data-[force=hover]:bg-cobalt-2 active:bg-midnight data-[force=pressed]:bg-midnight',
  pink: 'bg-pink text-ink hover:bg-pink-soft data-[force=hover]:bg-pink-soft active:bg-paper data-[force=pressed]:bg-paper',
  lime: 'bg-lime text-ink hover:bg-[#d6f760] data-[force=hover]:bg-[#d6f760] active:bg-paper data-[force=pressed]:bg-paper',
  dark: 'bg-ink text-paper hover:bg-midnight-2 data-[force=hover]:bg-midnight-2 active:bg-forest data-[force=pressed]:bg-forest',
  outline:
    'border-2 border-ink bg-transparent text-ink hover:bg-ink hover:text-paper data-[force=hover]:bg-ink data-[force=hover]:text-paper active:bg-forest data-[force=pressed]:bg-forest data-[force=pressed]:text-paper',
  light:
    'border-2 border-paper/70 bg-transparent text-paper hover:bg-paper hover:text-ink data-[force=hover]:bg-paper data-[force=hover]:text-ink active:bg-lime data-[force=pressed]:bg-lime data-[force=pressed]:text-ink',
}

const sizes: Record<ButtonSize, string> = {
  sm: 'h-10 px-4 text-[0.8125rem]',
  md: 'h-11 px-5 text-sm',
  lg: 'h-14 px-7 text-base',
}

const forced = 'data-[force=focus]:outline-3 data-[force=focus]:outline-offset-3 data-[force=focus]:outline-cobalt'

type Common = {
  variant?: ButtonVariant
  size?: ButtonSize
  chevrons?: boolean
  loading?: boolean
  icon?: ReactNode
  force?: Force
  className?: string
  children: ReactNode
}

function Inner({ chevrons, loading, icon, children }: Pick<Common, 'chevrons' | 'loading' | 'icon' | 'children'>) {
  return (
    <>
      {loading ? <LoaderCircle aria-hidden className="size-4 animate-spin" /> : icon}
      <span>{children}</span>
      {chevrons && !loading && (
        <ChevronsRight aria-hidden className="size-4 transition-transform duration-[var(--duration-fast)] group-hover/btn:translate-x-0.5" />
      )}
    </>
  )
}

export function Button({
  variant = 'primary',
  size = 'md',
  chevrons,
  loading,
  icon,
  force,
  className,
  children,
  disabled,
  type = 'button',
  ...rest
}: Common & Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'>) {
  return (
    <button
      type={type}
      data-force={force}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={cx(base, variants[variant], sizes[size], forced, className)}
      {...rest}
    >
      <Inner {...{ chevrons, loading, icon }}>{children}</Inner>
    </button>
  )
}

export function ButtonLink({
  to,
  variant = 'primary',
  size = 'md',
  chevrons,
  icon,
  force,
  className,
  children,
  ...rest
}: Common & { to: string } & Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, 'children' | 'href'>) {
  const cls = cx(base, variants[variant], sizes[size], forced, className)
  if (/^(https?:|mailto:)/.test(to))
    return (
      <a href={to} data-force={force} className={cls} {...rest}>
        <Inner {...{ chevrons, icon }}>{children}</Inner>
      </a>
    )
  return (
    <Link to={to} data-force={force} className={cls} {...rest}>
      <Inner {...{ chevrons, icon }}>{children}</Inner>
    </Link>
  )
}

export function IconButton({
  className,
  tone = 'paper',
  size = 'md',
  force,
  children,
  type = 'button',
  ...rest
}: { tone?: 'paper' | 'pink' | 'ink' | 'ghost'; size?: 'sm' | 'md'; force?: Force } & ButtonHTMLAttributes<HTMLButtonElement>) {
  const tones = {
    paper: 'bg-paper text-ink hover:bg-lime data-[force=hover]:bg-lime',
    pink: 'bg-pink text-ink hover:bg-pink-soft data-[force=hover]:bg-pink-soft',
    ink: 'bg-ink text-paper hover:bg-cobalt data-[force=hover]:bg-cobalt',
    ghost: 'bg-transparent text-current hover:bg-ink/8 data-[force=hover]:bg-ink/8',
  }
  return (
    <button
      type={type}
      data-force={force}
      className={cx(
        'inline-flex shrink-0 items-center justify-center rounded-full transition-[background-color,transform] duration-[var(--duration-fast)] active:scale-95 disabled:cursor-not-allowed disabled:opacity-40 data-[force=pressed]:scale-95',
        forced,
        size === 'sm' ? 'size-10' : 'size-11',
        tones[tone],
        className,
      )}
      {...rest}
    >
      {children}
    </button>
  )
}

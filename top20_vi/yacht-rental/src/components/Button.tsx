import { ArrowUpRight, LoaderCircle } from 'lucide-react'
import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { Link } from 'react-router'

import { cx } from '../lib/cx'

export type ButtonVariant = 'solid' | 'outline' | 'ghost' | 'light' | 'outline-light'
export type ButtonSize = 'sm' | 'md' | 'lg'

const base =
  'relative inline-flex shrink-0 items-center justify-center gap-2 rounded-none font-medium whitespace-nowrap transition-[background-color,color,border-color,transform] duration-200 ease-[var(--ease-out-soft)] select-none disabled:cursor-not-allowed aria-disabled:cursor-not-allowed'

const variants: Record<ButtonVariant, string> = {
  solid: 'bg-ink text-paper hov:bg-ink-2 press:scale-[0.98] disabled:bg-faint aria-disabled:bg-faint',
  outline: 'border border-line-strong bg-transparent text-ink hov:border-ink hov:bg-shell press:scale-[0.98] disabled:border-line disabled:text-faint',
  ghost: 'px-1! text-ink hov:text-tide press:opacity-80 disabled:text-faint [&_svg]:transition-transform hov:[&_svg]:translate-x-0.5 hov:[&_svg]:-translate-y-0.5',
  light: 'bg-foam text-ink hov:bg-paper press:scale-[0.98] disabled:opacity-60',
  'outline-light': 'border border-foam/60 text-foam hov:border-foam hov:bg-foam/10 press:scale-[0.98] disabled:opacity-60',
}

const sizes: Record<ButtonSize, string> = {
  sm: 'h-10 px-4 text-[15px]',
  md: 'h-[50px] px-6 text-[15px]',
  lg: 'h-14 px-8 text-[16px]',
}

type Common = { variant?: ButtonVariant; size?: ButtonSize; loading?: boolean; arrow?: boolean; icon?: ReactNode; className?: string; children: ReactNode }

export function buttonClass(variant: ButtonVariant = 'solid', size: ButtonSize = 'md', className?: string) {
  return cx(base, variants[variant], sizes[size], className)
}

function Inner({ loading, arrow, icon, children }: Pick<Common, 'loading' | 'arrow' | 'icon' | 'children'>) {
  return (
    <>
      {loading ? <LoaderCircle aria-hidden className="size-4 animate-spin" /> : icon}
      <span>{children}</span>
      {arrow && <ArrowUpRight aria-hidden strokeWidth={1.6} className="size-[18px]" />}
    </>
  )
}

export function Button({ variant, size, loading, arrow, icon, className, children, disabled, ...rest }: Common & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button {...rest} disabled={disabled || loading} aria-busy={loading || undefined} className={buttonClass(variant, size, className)}>
      <Inner loading={loading} arrow={arrow} icon={icon}>
        {children}
      </Inner>
    </button>
  )
}

export function ButtonLink({ to, variant, size, arrow, icon, className, children, ...rest }: Common & { to: string; 'data-force'?: string; onClick?: () => void }) {
  return (
    <Link to={to} className={buttonClass(variant, size, className)} {...rest}>
      <Inner arrow={arrow} icon={icon}>
        {children}
      </Inner>
    </Link>
  )
}

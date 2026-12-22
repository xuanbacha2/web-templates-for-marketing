import { ArrowRight } from 'lucide-react'
import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { Link, type LinkProps } from 'react-router'

import { cx } from '../lib/cx'

const cls = (tone: 'dark' | 'light', width: 'auto' | 'wide', className?: string) =>
  cx(
    'group/al inline-flex min-h-11 self-start whitespace-nowrap items-center justify-between gap-8 border-b pb-1.5 label-track transition-colors duration-[var(--duration-base)]',
    width === 'wide' && 'min-w-[13.5rem]',
    tone === 'light' ? 'on-dark border-cream/70 text-cream hover:border-cream' : 'border-ink/70 text-ink hover:border-ink',
    'data-[force=focus]:outline-2 data-[force=focus]:outline-offset-3', tone === 'light' ? 'data-[force=focus]:outline-cream' : 'data-[force=focus]:outline-ink',
    className,
  )

const Arrow = () => (
  <ArrowRight
    className="size-[18px] transition-transform duration-[var(--duration-base)] ease-[var(--ease-out-soft)] group-hover/al:translate-x-1.5 group-data-[force=hover]/al:translate-x-1.5"
    strokeWidth={1.25}
    aria-hidden
  />
)

/** The underlined "LEARN MORE →" link from the boards. */
export function ArrowLink({
  tone = 'dark',
  width = 'wide',
  className,
  children,
  ...rest
}: LinkProps & { tone?: 'dark' | 'light'; width?: 'auto' | 'wide'; children: ReactNode; 'data-force'?: string }) {
  return (
    <Link className={cls(tone, width, className)} {...rest}>
      {children}
      <Arrow />
    </Link>
  )
}

export function ArrowButton({
  tone = 'dark',
  width = 'wide',
  className,
  children,
  type = 'button',
  ...rest
}: ButtonHTMLAttributes<HTMLButtonElement> & { tone?: 'dark' | 'light'; width?: 'auto' | 'wide'; 'data-force'?: string }) {
  return (
    <button type={type} className={cls(tone, width, cx('disabled:opacity-45', className))} {...rest}>
      {children}
      <Arrow />
    </button>
  )
}

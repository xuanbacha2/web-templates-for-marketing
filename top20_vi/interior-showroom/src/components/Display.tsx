import { Fragment, type ElementType, type ReactNode } from 'react'

import { cx } from '../lib/cx'

/** Renders "{M}eaning" with the M set as a calligraphic swash capital. */
export function Swashed({ text }: { text: string }) {
  const parts = text.split(/(\{[^}]+\})/g).filter(Boolean)
  return (
    <>
      {parts.map((p, i) =>
        p.startsWith('{') ? (
          <span key={i} className="swash">
            {p.slice(1, -1).toUpperCase()}
          </span>
        ) : (
          <Fragment key={i}>{p}</Fragment>
        ),
      )}
    </>
  )
}

export const plain = (text: string) => text.replace(/[{}]/g, '')

const SIZES = {
  xl: 'text-[clamp(3.25rem,1.2rem+7.4vw,8.75rem)]',
  lg: 'text-[clamp(2.5rem,1.3rem+4.2vw,5.5rem)]',
  md: 'text-[clamp(2.125rem,1.4rem+2.6vw,3.75rem)]',
  sm: 'text-[clamp(1.625rem,1.3rem+1.1vw,2.25rem)]',
} as const

/**
 * Display headline: one line per entry, upper-case serif, with {X} swash
 * capitals. `indent` staggers lines like the hero (0, 1, 2 steps).
 */
export function Display({
  lines,
  as: Tag = 'h2',
  size = 'lg',
  indent,
  className,
  id,
  children,
}: {
  lines: string[]
  as?: ElementType
  size?: keyof typeof SIZES
  indent?: number[]
  className?: string
  id?: string
  children?: ReactNode
}) {
  return (
    <Tag id={id} className={cx('font-display', SIZES[size], className)}>
      <span className="sr-only">{lines.map(plain).join(" ")}</span>
      {lines.map((l, i) => (
        <span key={i} aria-hidden className="block" style={indent?.[i] ? { paddingLeft: `${indent[i] * 0.62}em` } : undefined}>
          <Swashed text={l} />
        </span>
      ))}
      {children}
    </Tag>
  )
}

export function Eyebrow({ children, className, tone = 'dark' }: { children: ReactNode; className?: string; tone?: 'dark' | 'light' }) {
  return <p className={cx('label-track', tone === 'light' ? 'text-cream-muted' : 'text-muted', className)}>{children}</p>
}

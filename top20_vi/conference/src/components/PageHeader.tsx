import type { ReactNode } from 'react'

import { cx } from '../lib/cx'
import { Container } from './Container'

/** Forest graph-paper header for inner pages: eyebrow, huge title, pink strap. */
export function PageHeader({
  eyebrow,
  title,
  strap,
  children,
  className,
}: {
  eyebrow?: string
  title: string
  strap?: string
  children?: ReactNode
  className?: string
}) {
  return (
    <header className={cx('on-dark grid-paper text-paper', className)}>
      <Container className="pt-12 pb-10 sm:pt-16 sm:pb-14">
        {eyebrow && <p className="font-mono text-sm tracking-[0.08em] text-lime uppercase">{eyebrow}</p>}
        <h1 className="grain display mt-3 text-[clamp(3.6rem,11vw,9.5rem)] text-paper">{title}</h1>
        {strap && <p className="mt-6 inline-block max-w-3xl -rotate-1 bg-pink px-4 py-2 text-lg font-semibold text-ink sm:text-xl">{strap}</p>}
        {children && <div className="mt-8">{children}</div>}
      </Container>
    </header>
  )
}

export function SectionTitle({ children, className, as: As = 'h2' }: { children: ReactNode; className?: string; as?: 'h1' | 'h2' | 'h3' }) {
  return <As className={cx('display text-[clamp(2.6rem,6vw,4.8rem)]', className)}>{children}</As>
}

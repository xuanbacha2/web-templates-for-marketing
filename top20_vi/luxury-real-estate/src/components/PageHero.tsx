import type { ReactNode } from 'react'

import { cx } from '../lib/cx'
import { Header } from './Header'
import { Container } from './Layout'

/** Inner-page top: the red field with the nav, a giant title and a lead. */
export function PageHero({ title, lead, children, aside, className }: { title: string; lead?: ReactNode; children?: ReactNode; aside?: ReactNode; className?: string }) {
  return (
    <div className={cx('bg-signal text-ink', className)}>
      <Header />
      <Container className="pt-12 pb-10 sm:pt-20 sm:pb-14">
        <div className="grid gap-8 lg:grid-cols-[1fr_minmax(0,24rem)] lg:items-end">
          <h1 className="font-display text-display -ml-[0.06em] animate-rise">{title}</h1>
          {(lead || aside) && (
            <div className="animate-fade-up space-y-4 lg:pb-3 [animation-delay:200ms]">
              {lead && <p className="text-lead">{lead}</p>}
              {aside}
            </div>
          )}
        </div>
        {children}
      </Container>
    </div>
  )
}

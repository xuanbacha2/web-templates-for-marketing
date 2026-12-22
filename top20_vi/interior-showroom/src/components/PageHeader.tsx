import type { ReactNode } from 'react'

import { cx } from '../lib/cx'
import { Display, Eyebrow } from './Display'

/** Light page intro: eyebrow, display title, lede, optional aside. */
export function PageHeader({ eyebrow, title, lede, aside, className, center }: { eyebrow: string; title: string[]; lede?: string; aside?: ReactNode; className?: string; center?: boolean }) {
  return (
    <header className={cx('container-page pt-16 pb-12 lg:pt-24 lg:pb-16', className)}>
      <div className={cx('grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-end', center && 'text-center lg:grid-cols-1')}>
        <div>
          <Eyebrow>{eyebrow}</Eyebrow>
          <Display as="h1" lines={title} size="lg" className="mt-4" />
        </div>
        {(lede || aside) && (
          <div className={cx('flex flex-col gap-6', center && 'mx-auto items-center')}>
            {lede && <p className="max-w-md text-[15.5px] leading-relaxed text-ink-2 text-pretty">{lede}</p>}
            {aside}
          </div>
        )}
      </div>
    </header>
  )
}

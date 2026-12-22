import type { ReactNode } from 'react'

import { cx } from '../lib/cx'

/**
 * The light panel from the hero: inset from the viewport on wide screens,
 * with two hairlines framing the nav and the headline.
 */
export function Frame({ children, className, lines = true }: { children: ReactNode; className?: string; lines?: boolean }) {
  return (
    <div className={cx('relative mx-auto w-full bg-paper lg:w-[calc(100%-144px)] lg:max-w-[1296px]', className)}>
      <div className={cx('relative h-full lg:mx-9', lines && 'lg:border-x lg:border-line')}>{children}</div>
    </div>
  )
}

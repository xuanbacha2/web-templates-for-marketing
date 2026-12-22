import type { ReactNode } from 'react'

import { cx } from '../lib/cx'

/** The content column: 1180px wide at 1440, with a 16px gutter on phones. */
export function Container({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cx('mx-auto w-full max-w-[1180px] px-4 sm:px-6 xl:px-0', className)}>{children}</div>
}

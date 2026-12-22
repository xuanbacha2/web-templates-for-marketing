import type { ReactNode } from 'react'

import { cx } from '../lib/cx'

export function Container({ className, children, wide }: { className?: string; children: ReactNode; wide?: boolean }) {
  return <div className={cx('mx-auto w-full px-4 sm:px-6 lg:px-10', wide ? 'max-w-[1440px]' : 'max-w-[1240px]', className)}>{children}</div>
}

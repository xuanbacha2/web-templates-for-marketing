import { Link } from 'react-router'

import { site } from '../content'
import { cx } from '../lib/cx'

export function Logo({ className, onDark }: { className?: string; onDark?: boolean }) {
  return (
    <Link to="/" aria-label={`${site.name}, trang chủ`} className={cx('inline-flex min-h-10 items-center text-[21px] leading-none font-medium tracking-[0.16em] uppercase', onDark ? 'text-foam' : 'text-ink', className)}>
      {site.short}
    </Link>
  )
}

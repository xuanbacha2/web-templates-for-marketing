import { Link } from 'react-router'

import { BRAND } from '../data'
import { cx } from '../lib/cx'

export function Logo({ className, onDark }: { className?: string; onDark?: boolean }) {
  return (
    <Link to="/" aria-label={`Trang chủ ${BRAND.name}`} className={cx('display inline-flex min-h-10 items-center rounded-sm text-[34px] leading-none tracking-[-0.02em] whitespace-nowrap', onDark ? 'text-white on-dark' : 'text-ink', className)}>
      Mùa <span className="ml-[0.16em] italic">Yêu</span>
    </Link>
  )
}

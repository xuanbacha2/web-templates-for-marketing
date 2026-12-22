import { Link } from 'react-router'

import { SITE } from '../../data'
import { cx } from '../../lib/cx'

/** Biểu tượng chữ H cánh gió sắc cạnh cho Honda BigBike Concept Demo. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 56 40" className={className} aria-hidden>
      <path d="M4 4h11l-3.5 13h16.5L31.5 4h11L35 36H24l3-11.5H10.5L7.5 36H-1z" fill="#e4252f" transform="translate(6 0)" />
      <path d="M41 4h11l-4 15H39z" fill="#b3121b" />
    </svg>
  )
}

export function Logo({ className }: { className?: string }) {
  return (
    <Link to="/" className={cx('inline-flex min-h-12 items-center gap-2.5 rounded-[var(--radius-sm)]', className)} aria-label={`Trang chủ ${SITE.name}`}>
      <LogoMark className="h-9 w-12 shrink-0" />
      <span className="hidden flex-col leading-none sm:flex">
        <span className="text-[16px] font-bold tracking-tight text-ink">Honda BigBike</span>
        <span className="mt-0.5 text-[11px] font-medium tracking-wide text-muted uppercase">Việt Nam · Concept</span>
      </span>
    </Link>
  )
}

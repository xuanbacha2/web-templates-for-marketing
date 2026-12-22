import { Link } from 'react-router'

import { SITE } from '../content'
import { cx } from '../lib/cx'

/** The plinth glyph (a block on a base) and the studio name. */
export function Wordmark({ tone = 'ink', className, size = 'md' }: { tone?: 'ink' | 'light'; className?: string; size?: 'md' | 'lg' }) {
  return (
    <Link
      to="/"
      aria-label={`${SITE.name}, home`}
      className={cx('inline-flex min-h-10 items-center gap-2.5 font-display tracking-[-0.03em]', size === 'md' ? 'text-[19px]' : 'text-[28px]', tone === 'ink' ? 'text-ink' : 'on-dark text-white', className)}
    >
      <svg viewBox="0 0 24 24" aria-hidden className={size === 'md' ? 'size-5' : 'size-7'}>
        <rect x="7" y="3" width="10" height="13" fill="currentColor" />
        <rect x="2" y="18" width="20" height="3" fill="currentColor" />
      </svg>
      <span className="normal-case">{SITE.name}</span>
    </Link>
  )
}

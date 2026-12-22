import { Link } from 'react-router'

import { SITE } from '../content'
import { cx } from '../lib/cx'

export function Wordmark({ tone = 'dark', className, onClick }: { tone?: 'dark' | 'light'; className?: string; onClick?: () => void }) {
  return (
    <Link
      to="/"
      onClick={onClick}
      aria-label={`${SITE.name}, home`}
      className={cx('inline-flex min-h-11 items-center font-serif text-[19px] tracking-[0.04em] uppercase', tone === 'light' ? 'text-cream' : 'text-ink', className)}
    >
      Halde&nbsp;Haus
    </Link>
  )
}

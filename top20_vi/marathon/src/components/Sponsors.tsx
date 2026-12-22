import { SPONSORS } from '../content'
import { cx } from '../lib/cx'

function Mark({ kind }: { kind: NonNullable<(typeof SPONSORS)[number]['mark']> }) {
  const common = { className: 'size-5 shrink-0', viewBox: '0 0 20 20', 'aria-hidden': true }
  switch (kind) {
    case 'ring':
      return (
        <svg {...common}>
          <circle cx="10" cy="10" r="7" fill="none" stroke="#23306b" strokeWidth="3" />
        </svg>
      )
    case 'peak':
      return (
        <svg {...common}>
          <path d="M2 17L10 3l8 14H2z" fill="none" stroke="#b5352b" strokeWidth="2.2" strokeLinejoin="round" />
        </svg>
      )
    case 'leaf':
      return (
        <svg {...common}>
          <circle cx="10" cy="10" r="8" fill="#e8b330" />
          <path d="M6 12c2-5 6-6 8-6-1 4-3 7-8 6z" fill="#1d7352" />
        </svg>
      )
    case 'bolt':
      return (
        <svg {...common}>
          <ellipse cx="10" cy="10" rx="9" ry="6" fill="none" stroke="#c0263c" strokeWidth="2" />
          <path d="M11 4L7 11h3l-1 5 4-7h-3z" fill="#c0263c" />
        </svg>
      )
    case 'bus':
      return (
        <svg {...common}>
          <circle cx="10" cy="10" r="9" fill="#1c1c2b" />
          <rect x="5.5" y="6" width="9" height="7" rx="1.5" fill="#e8b330" />
        </svg>
      )
    case 'wave':
      return (
        <svg {...common}>
          <path d="M2 12c2-3 4-3 6 0s4 3 6 0 4-3 4-3" fill="none" stroke="#2b3fa8" strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="13" cy="5" r="2" fill="#2b3fa8" />
        </svg>
      )
  }
}

/** Row of fictional sponsor wordmarks. */
export function SponsorStrip({ className }: { className?: string }) {
  return (
    <ul className={cx('grid grid-cols-2 items-center gap-x-4 gap-y-6 sm:grid-cols-3 md:grid-cols-5 xl:flex xl:justify-between', className)}>
      {SPONSORS.map((s) => (
        <li key={s.name} className="flex justify-center">
          <span className={cx('inline-flex items-center gap-1.5 leading-none select-none', s.style)}>
            {s.mark && <Mark kind={s.mark} />}
            {s.name}
          </span>
        </li>
      ))}
    </ul>
  )
}

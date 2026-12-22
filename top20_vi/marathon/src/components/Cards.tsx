import type { ReactNode } from 'react'
import { Link } from 'react-router'

import { cx } from '../lib/cx'
import { ArrowDisc } from './Button'

/** Announcement row card: title, two-line body, arrow disc. `featured` is the iris one. */
export function AnnouncementCard({ to, title, body, featured, className, force }: { to: string; title: string; body: string; featured?: boolean; className?: string; force?: 'hover' | 'focus' }) {
  return (
    <Link
      to={to}
      data-force={force}
      className={cx(
        'group flex items-center justify-between gap-5 rounded-[var(--radius-lg)] px-6 py-6 transition-[background-color,transform,box-shadow] duration-[var(--duration-base)] ease-[var(--ease-out-soft)] hover:-translate-y-0.5 data-[force=hover]:-translate-y-0.5 data-[force=focus]:outline-3 data-[force=focus]:outline-offset-3 data-[force=focus]:outline-iris-deep sm:px-8',
        featured ? 'on-iris bg-iris text-white hover:bg-iris-deep data-[force=hover]:bg-iris-deep' : 'bg-tint text-ink hover:bg-[#e3e6fb] data-[force=hover]:bg-[#e3e6fb]',
        className,
      )}
    >
      <span>
        <span className="block text-[1.05rem] font-semibold sm:text-[1.15rem]">{title}</span>
        <span className={cx('mt-2 block max-w-xl text-[0.8rem] leading-relaxed', featured ? 'text-on-iris-muted' : 'text-muted')}>{body}</span>
      </span>
      <ArrowDisc tone={featured ? 'white' : 'outline'} />
    </Link>
  )
}

/** Photo card with a dark fade and text on the image. */
export function PhotoCard({ to, image, alt, title, body, className, children }: { to?: string; image: string; alt: string; title: string; body?: string; className?: string; children?: ReactNode }) {
  const inner = (
    <>
      <img src={image} alt={alt} className="absolute inset-0 size-full object-cover transition-transform duration-[900ms] ease-[var(--ease-out-soft)] group-hover:scale-[1.04]" />
      <span aria-hidden className="photo-shade absolute inset-0" />
      <span className="relative flex h-full flex-col justify-end p-6 text-white sm:p-8">
        <span className="block text-[1.9rem] leading-[1.1] font-semibold sm:text-[2.35rem]">{title}</span>
        {body && <span className="mt-3 block max-w-md text-[0.85rem] leading-relaxed text-white/90">{body}</span>}
        {children}
      </span>
    </>
  )
  const cls = cx('on-photo group relative isolate block overflow-hidden rounded-[var(--radius-lg)] bg-[#2d2b52]', className)
  return to ? (
    <Link to={to} className={cls}>
      {inner}
    </Link>
  ) : (
    <div className={cls}>{inner}</div>
  )
}

/** Portrait news card with a pill label at the bottom ("2026 Winner ↗"). */
export function NewsCard({ to, image, alt, label, title, className }: { to: string; image: string; alt: string; label: string; title: string; className?: string }) {
  return (
    <Link to={to} className={cx('on-photo group relative isolate block aspect-[4/5] overflow-hidden rounded-[var(--radius-lg)] bg-tint', className)}>
      <img src={image} alt={alt} className="absolute inset-0 size-full object-cover transition-transform duration-[900ms] ease-[var(--ease-out-soft)] group-hover:scale-[1.05]" />
      <span aria-hidden className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#14123a]/60 to-transparent" />
      <span className="sr-only">{title}</span>
      <span className="absolute inset-x-0 bottom-4 flex justify-center">
        <span className="inline-flex h-8 items-center gap-2 rounded-[8px] bg-iris-deep pr-1.5 pl-3 text-[0.75rem] font-medium text-white shadow-[var(--shadow-card)]">
          {label}
          <span aria-hidden className="grid size-5 place-items-center rounded-full bg-white text-iris-ink transition-transform duration-[var(--duration-base)] group-hover:rotate-45">
            <svg viewBox="0 0 12 12" className="size-2.5">
              <path d="M3.5 8.5l5-5M4.5 3.5h4v4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
        </span>
      </span>
    </Link>
  )
}

/** Plain white card used on inner pages. */
export function Card({ children, className, as: As = 'div' }: { children: ReactNode; className?: string; as?: 'div' | 'article' | 'li' }) {
  return <As className={cx('rounded-[var(--radius-lg)] border border-line bg-white p-5 sm:p-6', className)}>{children}</As>
}

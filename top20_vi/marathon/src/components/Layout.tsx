import type { ReactNode } from 'react'

import { cx } from '../lib/cx'

/** Page width used everywhere: the white sheets sit inside this. */
export function Container({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cx('mx-auto w-full max-w-[1400px] px-3 sm:px-5', className)}>{children}</div>
}

/** A white rounded sheet on the periwinkle page, as in the reference. */
export function Sheet({ children, className, as: As = 'section', id, labelledBy }: { children: ReactNode; className?: string; as?: 'section' | 'div' | 'header'; id?: string; labelledBy?: string }) {
  return (
    <As id={id} aria-labelledby={labelledBy} className={cx('sheet p-3 sm:p-4', className)}>
      {children}
    </As>
  )
}

export function SectionTitle({ id, children, className, align = 'center', eyebrow, caps }: { id?: string; children: ReactNode; className?: string; align?: 'center' | 'left'; eyebrow?: string; caps?: boolean }) {
  return (
    <div className={cx(align === 'center' && 'text-center', className)}>
      {eyebrow && <p className="mb-2 text-[0.75rem] font-semibold tracking-[0.18em] text-iris-ink uppercase">{eyebrow}</p>}
      <h2 id={id} className={cx('text-[1.75rem] leading-[1.15] font-semibold text-ink sm:text-[2.4rem]', caps && 'tracking-[0.01em] uppercase sm:text-[2rem]')}>
        {children}
      </h2>
    </div>
  )
}

export function Stat({ value, label, className }: { value: ReactNode; label: string; className?: string }) {
  return (
    <div className={className}>
      <div className="tabular text-[1.6rem] leading-none font-semibold text-ink">{value}</div>
      <div className="mt-1.5 text-[0.75rem] text-muted">{label}</div>
    </div>
  )
}

export function Progress({ value, label, tone = 'iris', className }: { value: number; label: string; tone?: 'iris' | 'mint' | 'amber' | 'danger'; className?: string }) {
  const pct = Math.max(0, Math.min(100, value))
  return (
    <div role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(pct)} className={cx('h-2 overflow-hidden rounded-full bg-tint', className)}>
      <div className={cx('h-full rounded-full transition-[width] duration-[var(--duration-slow)] ease-[var(--ease-out-soft)]', tone === 'iris' && 'bg-iris', tone === 'mint' && 'bg-mint', tone === 'amber' && 'bg-amber', tone === 'danger' && 'bg-danger')} style={{ width: `${pct}%` }} />
    </div>
  )
}

export function Skeleton({ className }: { className?: string }) {
  return <div aria-hidden className={cx('skeleton rounded-[var(--radius-sm)]', className)} />
}

export function EmptyState({ icon, title, body, action, className }: { icon?: ReactNode; title: string; body?: ReactNode; action?: ReactNode; className?: string }) {
  return (
    <div className={cx('flex flex-col items-center rounded-[var(--radius-lg)] border border-dashed border-[#c4c8ec] bg-tint-2 px-6 py-12 text-center', className)}>
      {icon && <div className="mb-4 grid size-12 place-items-center rounded-full bg-white text-iris-ink shadow-[var(--shadow-card)]">{icon}</div>}
      <h3 className="text-[1.05rem] font-semibold text-ink">{title}</h3>
      {body && <div className="mt-1.5 max-w-md text-sm text-muted">{body}</div>}
      {action && <div className="mt-5">{action}</div>}
    </div>
  )
}

/** Title band at the top of inner pages: iris panel + optional photo. */
export function PageHeader({ eyebrow, title, body, image, alt, children }: { eyebrow?: string; title: string; body?: ReactNode; image?: string; alt?: string; children?: ReactNode }) {
  return (
    <div className={cx('grid gap-3', image && 'lg:grid-cols-[1fr_1.05fr]')}>
      <div className="on-iris flex flex-col justify-center rounded-[var(--radius-lg)] bg-iris px-6 py-9 text-white sm:px-9 sm:py-11">
        {eyebrow && <p className="mb-3 text-[0.75rem] font-semibold tracking-[0.18em] text-on-iris-muted uppercase">{eyebrow}</p>}
        <h1 className="text-[2.1rem] leading-[1.08] font-semibold sm:text-[2.9rem]">{title}</h1>
        {body && <div className="mt-4 max-w-xl text-[0.92rem] leading-relaxed text-on-iris-muted">{body}</div>}
        {children && <div className="mt-6 flex flex-wrap gap-3">{children}</div>}
      </div>
      {image && (
        <div className="relative min-h-56 overflow-hidden rounded-[var(--radius-lg)] bg-tint">
          <img src={image} alt={alt ?? ''} className="absolute inset-0 size-full object-cover" />
        </div>
      )}
    </div>
  )
}

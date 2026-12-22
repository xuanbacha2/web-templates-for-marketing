import { Anchor, Menu } from 'lucide-react'
import { useCallback, useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router'

import { nav, site } from '../content'
import { cx } from '../lib/cx'
import { useStore } from '../lib/store'
import { ButtonLink } from './Button'
import { Drawer } from './Drawer'
import { Logo } from './Logo'

const link = ({ isActive }: { isActive: boolean }) =>
  cx('inline-flex h-10 items-center text-[15px] text-ink transition-opacity hover:opacity-70', isActive && 'underline decoration-1 underline-offset-[6px]')

function TripsLink({ className }: { className?: string }) {
  const count = useStore((s) => s.shortlist.length + s.bookings.filter((b) => b.status === 'requested').length)
  return (
    <NavLink to={nav.trips.to} className={({ isActive }) => cx('relative inline-flex h-10 min-w-10 items-center justify-center gap-2 text-[15px] text-ink transition-opacity hover:opacity-70', isActive && 'underline decoration-1 underline-offset-[6px]', className)}>
      <Anchor aria-hidden strokeWidth={1.5} className="size-[18px]" />
      <span className="sr-only lg:not-sr-only">{nav.trips.label}</span>
      {count > 0 && (
        <span className="round grid h-5 min-w-5 place-items-center rounded-full bg-ink px-1 text-[12px] leading-none font-medium text-paper tabular-nums">
          {count}
          <span className="sr-only"> đã lưu hoặc đang yêu cầu</span>
        </span>
      )}
    </NavLink>
  )
}

/** The header row inside the hero panel: links left, wordmark centred, actions right. */
export function Nav() {
  const [open, setOpen] = useState(false)
  const close = useCallback(() => setOpen(false), [])
  const { pathname } = useLocation()
  useEffect(() => setOpen(false), [pathname])
  return (
    <header className="relative z-30 grid h-[72px] grid-cols-[1fr_auto] items-center border-b border-line px-4 sm:px-[22px] lg:h-[81px] lg:grid-cols-[1fr_auto_1fr]">
      <nav aria-label="Điều hướng chính" className="hidden items-center gap-[30px] lg:flex">
        {nav.left.map((l) => (
          <NavLink key={l.to} to={l.to} className={link}>
            {l.label}
          </NavLink>
        ))}
      </nav>
      <Logo className="justify-self-start lg:justify-self-center" />
      <div className="flex items-center justify-end gap-2 lg:gap-6">
        {nav.right.map((l) => (
          <NavLink key={l.to} to={l.to} className={(s) => cx(link(s), 'max-lg:hidden!')}>
            {l.label}
          </NavLink>
        ))}
        <TripsLink />
        <ButtonLink to={nav.cta.to} size="sm" className="h-[38px]! max-lg:hidden!">
          {nav.cta.label}
        </ButtonLink>
        <button type="button" onClick={() => setOpen(true)} aria-label="Mở menu" aria-expanded={open} className="-mr-2 grid size-11 place-items-center text-ink lg:hidden">
          <Menu aria-hidden strokeWidth={1.5} className="size-6" />
        </button>
      </div>
      <Drawer open={open} onClose={close} title="Danh mục" footer={<ButtonLink to={nav.cta.to} className="w-full">{nav.cta.label}</ButtonLink>}>
        <nav aria-label="Danh mục">
          <ul className="flex flex-col">
            {[{ label: 'Trang chủ', to: '/' }, ...nav.right, ...nav.left, nav.trips].map((l) => (
              <li key={l.to} className="border-b border-line">
                <Link to={l.to} className="flex min-h-14 items-center font-serif text-[28px] text-ink">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-[15px] leading-relaxed text-muted">
            {site.hours}
            <br />
            <a href={site.phoneHref} className="inline-flex min-h-10 items-center text-ink underline underline-offset-4">
              {site.phone}
            </a>
          </p>
        </nav>
      </Drawer>
    </header>
  )
}

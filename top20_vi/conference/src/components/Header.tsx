import { Bookmark, Menu } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router'

import { NAV, SITE } from '../content'
import { cx } from '../lib/cx'
import { useStore } from '../lib/store'
import { ButtonLink, IconButton } from './Button'
import { Drawer } from './Overlay'
import { Wordmark } from './Wordmark'

/** The pink top bar: wordmark, tick-separated mono links, Buy Ticket pill. */
export function Header() {
  const [open, setOpen] = useState(false)
  const { saved } = useStore()
  const { pathname } = useLocation()
  useEffect(() => setOpen(false), [pathname])
  return (
    <header className="sticky top-0 z-50 border-b-2 border-ink/90 bg-pink">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-10 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
      >
        Skip to content
      </a>
      <div className="mx-auto flex h-[68px] max-w-[1440px] items-center gap-6 px-4 sm:px-6 lg:h-[72px] lg:px-10">
        <Link to="/" aria-label={`${SITE.name} home`} className="shrink-0 rounded-[var(--radius-xs)] py-2">
          <Wordmark className="text-[1.3rem] sm:text-[1.8rem]" />
        </Link>
        <nav aria-label="Main" className="ml-4 hidden lg:block xl:ml-10">
          <ul className="flex items-center font-mono text-[0.9375rem]">
            {NAV.map((n, i) => (
              <li key={n.to} className="flex items-center">
                {i > 0 && <span aria-hidden className="mx-3.5 h-2.5 w-[2px] rounded-full bg-ink/70" />}
                <NavLink
                  to={n.to}
                  end={n.end}
                  className={({ isActive }) =>
                    cx('rounded-[var(--radius-xs)] px-1 py-1 transition-colors hover:text-cobalt', isActive ? 'font-bold text-cobalt uppercase' : 'text-ink')
                  }
                >
                  {n.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
        <div className="ml-auto flex items-center gap-2 sm:gap-3">
          <Link
            to="/schedule"
            className="relative inline-flex h-11 items-center gap-2 rounded-full px-3 font-mono text-sm text-ink transition-colors hover:bg-ink/8"
          >
            <Bookmark aria-hidden className="size-[18px]" />
            <span className="max-xl:sr-only">My schedule</span>
            {saved.length > 0 && (
              <span className="grid h-5 min-w-5 place-items-center rounded-full bg-ink px-1 text-[0.6875rem] font-bold text-paper">
                {saved.length}
                <span className="sr-only"> saved</span>
              </span>
            )}
          </Link>
          <ButtonLink to="/tickets" chevrons className="max-sm:hidden">
            Buy Ticket
          </ButtonLink>
          <IconButton tone="ink" aria-label="Open menu" aria-expanded={open} onClick={() => setOpen(true)} className="lg:hidden">
            <Menu className="size-5" />
          </IconButton>
        </div>
      </div>
      <Drawer open={open} onClose={() => setOpen(false)} label="Menu">
        <nav aria-label="Mobile" className="mt-6 flex flex-1 flex-col">
          <ul className="grid gap-1">
            {[...NAV, { to: '/schedule', label: 'My schedule' }, { to: '/venue', label: 'Venue' }, { to: '/faq', label: 'FAQ' }].map((n) => (
              <li key={n.to}>
                <NavLink
                  to={n.to}
                  end={'end' in n ? n.end : undefined}
                  className={({ isActive }) => cx('display block py-2 text-[3rem] transition-colors hover:text-pink', isActive ? 'text-lime' : 'text-paper')}
                >
                  {n.label}
                </NavLink>
              </li>
            ))}
          </ul>
          <div className="mt-auto grid gap-3 pt-8">
            <ButtonLink to="/tickets" variant="pink" size="lg" chevrons>
              Buy Ticket
            </ButtonLink>
            <p className="text-center font-mono text-xs text-on-dark-muted">
              {SITE.dates} · {SITE.venue}, {SITE.venueArea}
            </p>
          </div>
        </nav>
      </Drawer>
    </header>
  )
}

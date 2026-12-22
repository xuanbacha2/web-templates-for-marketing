import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router'

import { NAV } from '../content'
import { cx } from '../lib/cx'
import { useQuote } from '../lib/quote'
import { MenuOverlay } from './MenuOverlay'
import { Wordmark } from './Wordmark'

/**
 * Top bar. Over the home hero it is a translucent espresso band with a
 * hairline (as on the boards); elsewhere it is white and sticky.
 */
export function Header() {
  const { pathname } = useLocation()
  const overHero = pathname === '/'
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { count } = useQuote()

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])

  const dark = overHero
  return (
    <>
      <header
        className={cx(
          'top-0 z-50 w-full border-b transition-[background-color,backdrop-filter] duration-[var(--duration-base)]',
          dark ? 'on-dark fixed border-night-line text-cream' : 'sticky border-line bg-paper/95 text-ink backdrop-blur-md',
          dark && (scrolled ? 'bg-espresso-2/92 backdrop-blur-md' : 'bg-espresso-2/55 backdrop-blur-[2px]'),
        )}
      >
        <div className="container-page flex h-[72px] items-center justify-between gap-6">
          <Wordmark tone={dark ? 'light' : 'dark'} />
          <nav aria-label="Điều hướng chính" className="hidden lg:block">
            <ul className="flex items-center gap-9">
              {NAV.slice(0, 4).map((n) => (
                <li key={n.to}>
                  <NavLink
                    to={n.to}
                    className={({ isActive }) =>
                      cx('link-underline inline-flex min-h-11 items-center label-track', isActive && 'bg-[length:100%_1px]', dark ? 'text-cream' : 'text-ink')
                    }
                  >
                    {n.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex items-center gap-2 sm:gap-6">
            <Link to="/quote" className="inline-flex min-h-11 min-w-11 items-center justify-center gap-2 px-1 label-track">
              <span className="sr-only sm:not-sr-only">Báo giá</span>
              <span
                className={cx(
                  'grid h-6 min-w-6 place-items-center rounded-full px-1.5 text-[11px] tracking-normal tabular-nums',
                  dark ? 'bg-cream text-espresso' : 'bg-espresso text-cream',
                )}
              >
                {count}
              </span>
              <span className="sr-only">{count === 1 ? " món" : " món"}</span>
            </Link>
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-haspopup="dialog"
              aria-expanded={open}
              className="inline-flex min-h-11 items-center px-1 label-track"
            >
              Menu
            </button>
          </div>
        </div>
      </header>
      <MenuOverlay open={open} onClose={() => setOpen(false)} />
    </>
  )
}

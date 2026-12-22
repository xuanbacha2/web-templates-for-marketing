import { Heart, Menu, X } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router'

import { NAV, SITE } from '../content'
import { cx } from '../lib/cx'
import { useStore } from '../lib/store'
import { IconButton } from './Button'
import { useFocusTrap } from './Modal'

export function Logo({ tone = 'ink', className }: { tone?: 'ink' | 'light'; className?: string }) {
  return (
    <Link
      to="/"
      aria-label={`${SITE.name}, home`}
      className={cx('inline-flex min-h-10 items-center gap-2.5 text-[1.0625rem] font-semibold tracking-[-0.03em] whitespace-nowrap', tone === 'light' ? 'text-white' : 'text-ink', className)}
    >
      <LogoMark className="size-7" tone={tone} />
      <span>
        {SITE.short}
        <span className="font-normal"> Estates</span>
      </span>
    </Link>
  )
}

export function LogoMark({ className, tone = 'ink' }: { className?: string; tone?: 'ink' | 'light' }) {
  return (
    <svg viewBox="0 0 28 28" className={className} aria-hidden>
      <rect width="28" height="28" fill={tone === 'light' ? '#fff' : '#141414'} />
      <path d="M5 21V12.5L14 6l9 6.5V21h-5v-5.5h-8V21z" fill={tone === 'light' ? '#141414' : '#e04a33'} />
    </svg>
  )
}

function SavedLink({ className }: { className?: string }) {
  const { homes, searches } = useStore()
  const n = homes.length + searches.length
  return (
    <NavLink
      to="/saved"
      aria-label={n ? `Saved, ${n} items` : 'Saved'}
      className={({ isActive }) =>
        cx('relative inline-flex size-11 items-center justify-center transition-colors hover:bg-ink/10', isActive && 'bg-ink/10', className)
      }
    >
      <Heart className="size-5" aria-hidden />
      {n > 0 && (
        <span className="absolute top-1 right-0.5 inline-flex h-4.5 min-w-4.5 items-center justify-center bg-ink px-1 text-[0.6875rem] leading-none font-semibold text-white tabular">
          {n}
        </span>
      )}
    </NavLink>
  )
}

/**
 * The nav row that sits on the red field. On the home page it starts at the
 * hero's red column (the photograph takes the left third), elsewhere it spans
 * the page.
 */
export function Header({ inset = false }: { inset?: boolean }) {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  useEffect(() => setOpen(false), [pathname])
  return (
    <header className="relative z-30">
      <div className={cx('mx-auto flex max-w-[1440px] items-center gap-6 px-4 pt-4 sm:px-8 lg:pt-5', inset ? 'lg:pr-[7.5%] lg:pl-[29.5%]' : 'lg:px-[4.2%]')}>
        <Logo className={cx(inset && 'lg:hidden')} />
        <nav aria-label="Điều hướng chính" className={cx('ml-auto hidden items-center lg:flex', inset ? 'flex-1 justify-between gap-4' : 'gap-x-[clamp(1.5rem,3.4vw,3.5rem)]')}>
          {inset && <Logo />}
          {NAV.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) => cx('link-line text-[1.0625rem] leading-[2.5rem] text-ink', isActive && 'font-medium')}
            >
              {item.label}
            </NavLink>
          ))}
          <SavedLink className="-mr-2.5" />
        </nav>
        <div className="ml-auto flex items-center gap-1 lg:hidden">
          <SavedLink />
          <IconButton aria-label="Mở menu" aria-expanded={open} onClick={() => setOpen(true)} className="hover:bg-ink/10">
            <Menu className="size-6" />
          </IconButton>
        </div>
      </div>
      <MenuDrawer open={open} onClose={() => setOpen(false)} />
    </header>
  )
}

export function MenuDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <AnimatePresence>
      {open && <DrawerPanel onClose={onClose} />}
    </AnimatePresence>
  )
}

function DrawerPanel({ onClose }: { onClose: () => void }) {
  const ref = useRef<HTMLDivElement>(null)
  useFocusTrap(true, ref, onClose)
  return (
    <div className="fixed inset-0 z-[70] lg:hidden">
      <motion.div className="absolute inset-0 bg-scrim/50" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} />
      <motion.div
        ref={ref}
        role="dialog"
        aria-modal="true"
        aria-label="Menu website"
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-y-0 right-0 flex w-[min(24rem,100%)] flex-col bg-signal px-4 pt-4 pb-8 sm:px-8"
      >
        <div className="flex items-center justify-between">
          <Logo />
          <IconButton aria-label="Đóng menu" onClick={onClose} className="hover:bg-ink/10">
            <X className="size-6" />
          </IconButton>
        </div>
        <nav aria-label="Menu website" className="mt-10 flex flex-col">
          {[...NAV, { to: '/valuation', label: 'Định giá' }, { to: '/saved', label: 'Saved' }].map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) => cx('border-b border-ink/25 py-3 font-display text-[2.5rem] leading-none tracking-[-0.05em]', isActive && 'font-medium')}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
        <div className="mt-auto space-y-1 text-[0.9375rem]">
          <a href={SITE.phoneHref} className="block py-2 font-medium">
            {SITE.phone}
          </a>
          <a href={`mailto:${SITE.email}`} className="block py-2">
            {SITE.email}
          </a>
        </div>
      </motion.div>
    </div>
  )
}

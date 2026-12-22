import { ChevronDown, Menu } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useId, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router'

import { NAV, SOCIALS, type NavItem } from '../content'
import { cx } from '../lib/cx'
import { ButtonLink, IconButton } from './Button'
import { Logo } from './Logo'
import { Drawer } from './Overlay'
import { SocialIcon } from './SocialIcon'

const linkCls = 'inline-flex h-10 items-center gap-1 rounded-full px-3 text-[0.8125rem] font-normal text-ink transition-colors hover:text-iris-ink aria-[current=page]:font-medium aria-[current=page]:text-iris-ink'

function Dropdown({ item }: { item: NavItem }) {
  const [open, setOpen] = useState(false)
  const id = useId()
  const wrap = useRef<HTMLDivElement>(null)
  const btn = useRef<HTMLButtonElement>(null)
  const { pathname } = useLocation()
  const active = item.children!.some((c) => c.to.split('?')[0] === pathname)
  useEffect(() => setOpen(false), [pathname])
  useEffect(() => {
    if (!open) return
    const onDown = (e: PointerEvent) => !wrap.current?.contains(e.target as Node) && setOpen(false)
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        btn.current?.focus()
      }
    }
    document.addEventListener('pointerdown', onDown)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', onDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])
  return (
    <div ref={wrap} className="relative" onBlur={(e) => !wrap.current?.contains(e.relatedTarget as Node) && setOpen(false)}>
      <button ref={btn} type="button" aria-expanded={open} aria-controls={id} onClick={() => setOpen((o) => !o)} className={cx(linkCls, active && 'font-medium text-iris-ink')}>
        {item.label}
        <ChevronDown aria-hidden className={cx('size-3.5 transition-transform duration-[var(--duration-fast)]', open && 'rotate-180')} strokeWidth={2.4} />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div id={id} initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -4 }} transition={{ duration: 0.18 }} className="absolute top-full left-1/2 z-50 mt-2 w-68 -translate-x-1/2 rounded-[var(--radius-md)] bg-white p-2 shadow-[var(--shadow-raise)]">
            <ul>
              {item.children!.map((c) => (
                <li key={c.to}>
                  <Link to={c.to} className="flex flex-col rounded-[var(--radius-sm)] px-3 py-2.5 text-[0.85rem] font-medium text-ink hover:bg-tint">
                    {c.label}
                    {c.note && <span className="text-[0.75rem] font-normal text-muted">{c.note}</span>}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export function Header() {
  const [menu, setMenu] = useState(false)
  const { pathname, search } = useLocation()
  useEffect(() => setMenu(false), [pathname, search])
  return (
    <header className="flex h-16 items-center justify-between gap-3 rounded-[var(--radius-md)] bg-tint px-3 sm:px-5">
      <Logo />
      <nav aria-label="Điều hướng chính" className="hidden items-center lg:flex">
        {NAV.map((item) =>
          item.children ? (
            <Dropdown key={item.label} item={item} />
          ) : (
            <NavLink key={item.label} to={item.to!} end className={linkCls}>
              {item.label}
            </NavLink>
          ),
        )}
      </nav>
      <div className="flex items-center gap-1.5">
        <ul className="hidden items-center gap-1 sm:flex" aria-label="Mạng xã hội">
          {SOCIALS.slice(0, 3).map((s) => (
            <li key={s.id}>
              <a href={s.href} target="_blank" rel="noreferrer" aria-label={`${s.label} (mở tab mới)`} className="grid size-10 place-items-center rounded-full transition-transform hover:-translate-y-0.5">
                <SocialIcon id={s.id} />
              </a>
            </li>
          ))}
        </ul>
        <ButtonLink to="/enter" size="sm" className="lg:hidden">
          Đăng ký
        </ButtonLink>
        <IconButton aria-label="Mở menu" aria-expanded={menu} tone="white" className="lg:hidden" onClick={() => setMenu(true)}>
          <Menu className="size-5" />
        </IconButton>
      </div>
      <Drawer open={menu} onClose={() => setMenu(false)} label="Menu điều hướng">
        <nav aria-label="Menu di động" className="mt-2 flex flex-col gap-5">
          {NAV.map((item) =>
            item.children ? (
              <div key={item.label}>
                <p className="px-3 text-[0.72rem] font-semibold tracking-[0.16em] text-muted uppercase">{item.label}</p>
                <ul className="mt-1">
                  {item.children.map((c) => (
                    <li key={c.to}>
                      <Link to={c.to} className="flex min-h-11 items-center rounded-[var(--radius-sm)] px-3 text-[0.95rem] font-medium hover:bg-tint">
                        {c.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ) : (
              <NavLink key={item.label} to={item.to!} end className="flex min-h-11 items-center rounded-[var(--radius-sm)] px-3 text-[1.05rem] font-semibold hover:bg-tint aria-[current=page]:text-iris-ink">
                {item.label}
              </NavLink>
            ),
          )}
          <ButtonLink to="/enter" size="lg" className="mt-2">
            Đăng ký BIB mùa giải 2027
          </ButtonLink>
        </nav>
      </Drawer>
    </header>
  )
}

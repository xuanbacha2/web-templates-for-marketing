import { NavLink } from 'react-router'

import { cx } from '../lib/cx'

/** Underlined route tabs, used by Planning tools. */
export function NavTabs({ tabs, label }: { tabs: Array<{ to: string; label: string; end?: boolean }>; label: string }) {
  return (
    <nav aria-label={label} className="scrollbar-none -mb-px flex gap-1 overflow-x-auto">
      {tabs.map((t) => (
        <NavLink
          key={t.to}
          to={t.to}
          end={t.end}
          className={({ isActive }) =>
            cx('relative inline-flex h-12 shrink-0 items-center rounded-t-[6px] px-4 text-[14px] font-medium transition-colors', isActive ? 'text-ink after:absolute after:inset-x-3 after:bottom-0 after:h-[2px] after:bg-ink' : 'text-muted hov:text-ink')
          }
        >
          {t.label}
        </NavLink>
      ))}
    </nav>
  )
}

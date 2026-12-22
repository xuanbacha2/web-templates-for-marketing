import { Menu, ShoppingBasket, UserRound } from 'lucide-react'
import { useEffect, useState } from 'react'
import { NavLink, useLocation } from 'react-router'

import { cx } from '../lib/cx'
import { useStore } from '../lib/store'
import { Logo } from './art/Logo'
import { ButtonLink, IconButton, IconLink } from './Button'
import { Modal } from './Overlay'

export const NAV = [
  { to: '/models', label: 'Dòng xe' },
  { to: '/services', label: 'Bảo dưỡng' },
  { to: '/experience', label: 'Trải nghiệm' },
  { to: '/gear', label: 'Phụ kiện' },
]

export function NavPill({ to, label, className, force }: { to: string; label: string; className?: string; force?: 'hover' | 'focus' }) {
  return (
    <NavLink
      to={to}
      data-force={force}
      className={({ isActive }) =>
        cx(
          'round inline-flex h-[50px] min-w-[126px] items-center justify-center rounded-full px-5 text-[16px] whitespace-nowrap transition-colors duration-[var(--duration-fast)]',
          isActive ? 'bg-ink text-white' : 'bg-surface text-ink hover:bg-ink/8 data-[force=hover]:bg-ink/8',
          className,
        )
      }
    >
      {label}
    </NavLink>
  )
}

export function Header() {
  const { summary, setCartOpen } = useStore()
  const [menu, setMenu] = useState(false)
  const { pathname } = useLocation()
  useEffect(() => setMenu(false), [pathname])

  return (
    <header className="container-page relative z-30 flex h-[96px] items-center justify-between gap-4 md:h-[110px]">
      <Logo />
      <nav aria-label="Điều hướng chính" className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-2 lg:flex">
        {NAV.map((n) => (
          <NavPill key={n.to} {...n} />
        ))}
      </nav>
      <div className="flex items-center gap-2.5">
        <IconButton aria-label={`Giỏ hàng, ${summary.itemCount} sản phẩm`} badge={summary.itemCount} onClick={() => setCartOpen(true)}>
          <ShoppingBasket className="size-[22px]" strokeWidth={1.5} />
        </IconButton>
        <IconLink to="/account" aria-label="Tài khoản, đơn hàng và garage">
          <UserRound className="size-[22px]" strokeWidth={1.5} />
        </IconLink>
        <ButtonLink to="/models" className="hidden h-[50px] min-w-[128px] sm:inline-flex">
          Đặt xe
        </ButtonLink>
        <IconButton aria-label="Mở menu" tone="ink" className="lg:hidden" onClick={() => setMenu(true)} aria-expanded={menu}>
          <Menu className="size-5" />
        </IconButton>
      </div>
      <Modal open={menu} onClose={() => setMenu(false)} title="Danh mục">
        <nav aria-label="Điều hướng di động" className="flex flex-col gap-2 pb-2">
          {[{ to: '/', label: 'Trang chủ' }, ...NAV, { to: '/test-ride', label: 'Đăng ký lái thử' }, { to: '/account', label: 'Đơn hàng & Garage' }].map((n) => (
            <NavPill key={n.to} {...n} className="h-14 justify-start border border-line text-lg" />
          ))}
          <ButtonLink to="/models" size="lg" className="mt-2">
            Chọn & đặt cọc xe
          </ButtonLink>
        </nav>
      </Modal>
    </header>
  )
}

import { Link } from 'react-router'

import { cx } from '../lib/cx'

/** Biểu trưng nhận diện Giải Chạy Quốc Tế TP.HCM Techcombank (Concept Demo). */
export function Logo({ className, tone = 'dark' }: { className?: string; tone?: 'dark' | 'light' }) {
  const light = tone === 'light'
  return (
    <Link to="/" className={cx('inline-flex min-h-10 items-center rounded-[6px]', className)}>
      <span className={cx('flex h-10 items-stretch overflow-hidden rounded-[5px] border', light ? 'border-white/60' : 'border-iris/60')}>
        <span className={cx('grid place-items-center px-1.5', light ? 'bg-white text-iris' : 'bg-iris text-white')}>
          <svg viewBox="0 0 28 20" className="h-4.5 w-6" aria-hidden>
            <path d="M2 13c3-4 6-4 8 0s5 4 8 0 6-4 8 0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
            <path d="M3 18h22" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" opacity=".7" />
            <circle cx="20" cy="5" r="2.6" fill="currentColor" />
          </svg>
        </span>
        <span className={cx('flex flex-col justify-center px-2 leading-none', light ? 'text-white' : 'text-iris-ink')}>
          <span className="text-[0.76rem] font-bold tracking-[0.04em] uppercase">Techcombank</span>
          <span className="sr-only"> Giải Chạy Quốc Tế TP.HCM (Trang chủ)</span>
          <span className={cx('mt-0.5 text-[0.52rem] font-medium tracking-[0.18em] uppercase', light ? 'text-white/85' : 'text-muted')}>HCMC Marathon · 2027</span>
        </span>
      </span>
    </Link>
  )
}

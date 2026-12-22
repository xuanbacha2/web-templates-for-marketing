import { Menu as MenuIcon, X } from 'lucide-react'
import { useEffect, useId, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router'

import { BRAND, COMMON, DAYS_SHORT, FOOTER, HOURS, NAV } from '../content'
import { cx } from '../lib/cx'
import { time12 } from '../lib/format'
import { KEYS, useStore, useStoredState } from '../lib/store'
import { useForm } from '../lib/useForm'
import { validateSubscribe } from '../shared/validation'
import { Button, ButtonLink, IconButton } from './Button'
import { Wordmark } from './Display'
import { Drawer } from './Overlay'

const navLink =
  'relative inline-flex min-h-10 items-center text-[0.875rem] text-ink transition-colors hover:text-rust aria-[current=page]:text-rust after:absolute after:inset-x-0 after:bottom-2 after:h-px after:origin-left after:scale-x-0 after:bg-current after:transition-transform after:duration-[var(--duration-base)] hover:after:scale-x-100 aria-[current=page]:after:scale-x-100'

function BagCount({ className }: { className?: string }) {
  const { bagCount } = useStore()
  if (!bagCount) return null
  return (
    <span className={cx('round ml-1.5 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-rust px-1.5 text-[0.6875rem] font-bold text-cream tabular-nums', className)}>
      <span className="sr-only">, </span>
      {bagCount}
      <span className="sr-only"> món trong giỏ</span>
    </span>
  )
}

/** The page header. The home page shows the full-width wordmark above the nav. */
export function Header() {
  const { pathname } = useLocation()
  const big = pathname === '/'
  const [open, setOpen] = useState(false)
  useEffect(() => setOpen(false), [pathname])

  const links = (
    <ul className="flex flex-wrap items-center gap-x-6 gap-y-1 xl:gap-x-9">
      {NAV.map((n) => (
        <li key={n.to}>
          <NavLink to={n.to} className={navLink}>
            {n.label}
            {n.to === '/takeaway' && <BagCount />}
          </NavLink>
        </li>
      ))}
    </ul>
  )

  return (
    <header className="container-page pt-3 md:pt-4">
      {big ? (
        <Link to="/" aria-label={`${BRAND.name}, trang chủ`} className="block focus-visible:outline-offset-2">
          <Wordmark text={BRAND.name} as="span" className="animate-rise" />
        </Link>
      ) : null}
      <div className={cx('flex items-center justify-between gap-4', big ? 'mt-3 md:mt-5' : 'min-h-16 border-b border-line pb-3')}>
        {!big && (
          <Link to="/" className="wordmark inline-flex min-h-11 shrink-0 items-center text-[1.5rem] text-rust focus-visible:outline-offset-4 md:text-[1.75rem]">
            {BRAND.name}
          </Link>
        )}
        <nav aria-label="Điều hướng chính" className={cx('hidden lg:block', !big && 'mx-auto')}>
          {links}
        </nav>
        <div className={cx('flex items-center gap-2 md:gap-6', big && 'max-lg:w-full max-lg:justify-between')}>
          <IconButton aria-label={COMMON.menuOpen} aria-expanded={open} onClick={() => setOpen(true)} className="-ml-2 shrink-0 lg:hidden">
            <MenuIcon className="size-5" />
          </IconButton>
          <span className="hidden sm:block">
            <a href={BRAND.phoneHref} className={cx(navLink, 'tabular-nums')}>
              {BRAND.phone}
            </a>
          </span>
          <ButtonLink to="/reserve" size="sm" variant={big ? 'outline' : 'primary'}>
            {COMMON.reserve}
          </ButtonLink>
        </div>
      </div>
      <Drawer open={open} onClose={() => setOpen(false)} label="Danh mục trang">
        <div className="flex items-center justify-between">
          <span className="wordmark text-2xl text-rust">{BRAND.name}</span>
          <IconButton aria-label={COMMON.menuClose} onClick={() => setOpen(false)} className="-mr-2">
            <X className="size-5" />
          </IconButton>
        </div>
        <nav aria-label="Di động" className="mt-8 flex-1">
          <ul className="flex flex-col">
            {[{ to: '/', label: 'Trang chủ' }, ...NAV, { to: '/reserve', label: COMMON.reserve }].map((n) => (
              <li key={n.to} className="border-b border-line">
                <NavLink end={n.to === '/'} to={n.to} className="caps flex min-h-14 items-center text-lg text-ink aria-[current=page]:text-rust">
                  {n.label}
                  {n.to === '/takeaway' && <BagCount />}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
        <div className="space-y-1 text-sm text-ink-2">
          <a href={BRAND.phoneHref} className="flex min-h-10 items-center gap-2 tabular-nums">
            {BRAND.phone}
          </a>
          <p>{BRAND.address.join(', ')}</p>
        </div>
      </Drawer>
    </header>
  )
}

function Newsletter() {
  const id = useId()
  const [subscribed, setSubscribed] = useStoredState(KEYS.subscribed, false)
  const form = useForm({ email: '' }, '/api/subscribe', validateSubscribe)
  if (subscribed || form.status === 'success')
    return (
      <p role="status" className="text-[0.9375rem] text-cream">
        {FOOTER.subscribed}
      </p>
    )
  const err = form.errors.email ?? (form.status === 'error' ? form.message : '')
  return (
    <form
      noValidate
      onSubmit={async (e) => {
        e.preventDefault()
        if (await form.submit()) setSubscribed(true)
      }}
    >
      <div data-field="email" className="flex flex-col gap-2 sm:flex-row">
        <label htmlFor={id} className="sr-only">
          {FOOTER.email}
        </label>
        <input
          id={id}
          type="email"
          autoComplete="email"
          placeholder="ban@email.vn"
          value={form.values.email}
          onChange={(e) => form.set('email', e.target.value)}
          aria-invalid={err ? true : undefined}
          aria-describedby={err ? `${id}-err` : undefined}
          className={cx(
            'round h-12 min-w-0 flex-1 rounded-full border bg-transparent px-5 text-[0.9375rem] text-cream placeholder:text-cream/70 focus:outline-none focus-visible:border-cream focus-visible:shadow-[0_0_0_3px_rgb(239_235_228/0.35)]',
            err ? 'border-[#ffc9bb]' : 'border-cream/45',
          )}
        />
        <Button type="submit" variant="light" loading={form.status === 'submitting'}>
          {FOOTER.subscribe}
        </Button>
      </div>
      {err && (
        <p id={`${id}-err`} role="alert" className="mt-2 text-[0.8125rem] font-semibold text-[#ffd6cb]">
          {err}
        </p>
      )}
    </form>
  )
}

export function Footer() {
  return (
    <footer className="on-dark mt-24 bg-rust text-cream md:mt-32">
      <div className="container-page grid gap-12 pt-14 pb-10 md:grid-cols-12 md:gap-5 md:pt-20">
        <div className="md:col-span-5">
          <h2 className="caps text-headline">{FOOTER.newsletter}</h2>
          <p className="mt-2 mb-5 max-w-sm text-[0.9375rem] text-cream/85">{FOOTER.newsletterBody}</p>
          <Newsletter />
        </div>
        <div className="md:col-span-2 md:col-start-7">
          <h2 className="mb-3 text-[0.8125rem] text-cream/75">{FOOTER.visit}</h2>
          <address className="text-[0.9375rem] leading-relaxed not-italic">
            {BRAND.address.map((l) => (
              <span key={l} className="block">
                {l}
              </span>
            ))}
            <a href={BRAND.phoneHref} className="link-underline mt-1 inline-flex min-h-10 items-center tabular-nums">
              {BRAND.phone}
            </a>
            <br />
            <a href={BRAND.emailHref} className="link-underline inline-flex min-h-10 items-center">
              {BRAND.email}
            </a>
          </address>
        </div>
        <div className="md:col-span-2">
          <h2 className="mb-3 text-[0.8125rem] text-cream/75">{FOOTER.hours}</h2>
          <dl className="space-y-1 text-[0.9375rem]">
            {[3, 4, 5, 6, 0].map((d) => (
              <div key={d} className="flex justify-between gap-3">
                <dt>{DAYS_SHORT[d]}</dt>
                <dd className="tabular-nums">{HOURS[d] ? `${time12(HOURS[d]![0])}–${time12(HOURS[d]![1] + 30)}` : 'Nghỉ'}</dd>
              </div>
            ))}
            <div className="flex justify-between gap-3 text-cream/75">
              <dt>T2, T3</dt>
              <dd>Nghỉ</dd>
            </div>
          </dl>
        </div>
        <nav aria-label="Chân trang" className="md:col-span-2 md:col-start-11">
          <h2 className="mb-3 text-[0.8125rem] text-cream/75">{FOOTER.explore}</h2>
          <ul className="text-[0.9375rem]">
            {[...NAV, { to: '/reserve', label: COMMON.reserve }].map((n) => (
              <li key={n.to}>
                <Link to={n.to} className="link-underline inline-flex min-h-10 min-w-10 items-center">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="container-page pb-4">
        <Wordmark text={BRAND.name} tone="text-cream" />
        <p className="mt-4 flex flex-wrap justify-between gap-2 border-t border-cream/25 pt-4 text-xs text-cream/80">
          <span>
            © {new Date().getFullYear()} {BRAND.name}
          </span>
          <span>{FOOTER.legal}</span>
        </p>
      </div>
    </footer>
  )
}

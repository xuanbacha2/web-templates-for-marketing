import { Link } from 'react-router'

import { FOOTER, NAV, SITE } from '../content'
import { NewsletterForm } from './NewsletterForm'

export function Footer() {
  return (
    <footer className="on-dark grain relative overflow-hidden bg-espresso text-cream">
      <div className="container-page relative z-10 grid gap-14 pt-20 pb-10 lg:grid-cols-[1.3fr_1fr_1fr_1fr]">
        <div className="max-w-md">
          <p className="font-display text-[1.75rem]">{FOOTER.newsletter.title}</p>
          <p className="mt-3 text-[15px] text-cream-muted">{FOOTER.newsletter.body}</p>
          <div className="mt-8">
            <NewsletterForm />
          </div>
        </div>
        <nav aria-label="Footer">
          <p className="label-track text-cream-muted">Explore</p>
          <ul className="mt-4 space-y-1">
            {[...NAV, { to: '/quote', label: 'Quote list' }, { to: '/styleguide', label: 'Style guide' }].map((n) => (
              <li key={n.to}>
                <Link to={n.to} className="link-underline inline-flex min-h-10 items-center text-[15px]">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <p className="label-track text-cream-muted">Showroom</p>
          <address className="mt-5 text-[15px] leading-relaxed not-italic">
            {SITE.address.map((l) => (
              <span key={l} className="block">
                {l}
              </span>
            ))}
          </address>
          <dl className="mt-5 space-y-1 text-[14px]">
            {SITE.hours.map((h) => (
              <div key={h.days} className="flex flex-wrap gap-x-2">
                <dt className="text-cream-muted">{h.days}</dt>
                <dd>{h.time}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div>
          <p className="label-track text-cream-muted">Contact</p>
          <ul className="mt-4 space-y-1 text-[15px]">
            <li>
              <a href={`mailto:${SITE.email}`} className="link-underline inline-flex min-h-10 items-center">
                {SITE.email}
              </a>
            </li>
            <li>
              <a href={`tel:${SITE.phone.replace(/\s/g, '')}`} className="link-underline inline-flex min-h-10 items-center">
                {SITE.phone}
              </a>
            </li>
            {SITE.social.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noreferrer" className="link-underline inline-flex min-h-10 items-center">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <p aria-hidden className="pointer-events-none relative z-0 -mb-[0.16em] text-center font-display text-[clamp(4rem,14.5vw,14rem)] leading-[0.8] tracking-[-0.01em] whitespace-nowrap text-cream/[0.07]">
        Halde Haus
      </p>
      <div className="container-page relative z-10 flex flex-col gap-2 border-t border-night-line py-6 text-[13px] text-cream-muted sm:flex-row sm:justify-between">
        <p>© {new Date().getFullYear()} {SITE.name}. Interior design and furniture, Hamburg.</p>
        <p>Photography is placeholder imagery; replace it with your own.</p>
      </div>
    </footer>
  )
}

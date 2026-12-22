import { Link } from 'react-router'

import { footer, site } from '../content'
import { Logo } from './Logo'
import { NewsletterForm } from './NewsletterForm'

export function Footer() {
  return (
    <footer className="on-dark bg-ink text-foam">
      <div className="mx-auto w-full max-w-[1180px] px-4 pt-20 pb-10 sm:px-6 xl:px-0">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_0.6fr_0.6fr_1.2fr]">
          <div>
            <Logo onDark />
            <p className="mt-5 max-w-[320px] text-[15px] leading-relaxed text-mist">{footer.blurb}</p>
            <address className="mt-6 text-[15px] leading-relaxed text-mist not-italic">
              {site.address.map((l) => (
                <span key={l} className="block">
                  {l}
                </span>
              ))}
              <a href={site.phoneHref} className="mt-2 inline-flex min-h-10 items-center text-foam hover:underline">
                {site.phone}
              </a>
              <br />
              <a href={`mailto:${site.email}`} className="inline-flex min-h-10 items-center text-foam hover:underline">
                {site.email}
              </a>
            </address>
          </div>
          {footer.columns.map((c) => (
            <nav key={c.title} aria-label={c.title}>
              <h2 className="text-[14px] text-mist">{c.title}</h2>
              <ul className="mt-4 flex flex-col">
                {c.links.map((l) => (
                  <li key={l.label}>
                    <Link to={l.to} className="inline-flex min-h-10 items-center text-[16px] text-foam transition-opacity hover:opacity-75">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
          <div>
            <h2 className="font-serif text-[30px] leading-tight">{footer.newsletterTitle}</h2>
            <p className="mt-2 mb-5 text-[15px] leading-relaxed text-mist">{footer.newsletterText}</p>
            <NewsletterForm />
          </div>
        </div>
        <div className="mt-16 flex flex-col gap-3 border-t border-foam/15 pt-6 text-[14px] text-mist sm:flex-row sm:items-center sm:justify-between">
          <p>{footer.legal}</p>
          <Link to={footer.styleguide.to} className="inline-flex min-h-10 items-center text-foam hover:underline">
            {footer.styleguide.label}
          </Link>
        </div>
      </div>
    </footer>
  )
}

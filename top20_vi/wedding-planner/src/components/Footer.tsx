import { Link } from 'react-router'

import { BRAND, FOOTER } from '../data'
import { Logo } from './Logo'
import { NewsletterForm } from './NewsletterForm'

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="frame px-5 sm:px-10 lg:px-20">
        <div className="grid gap-12 border-b border-line py-14 lg:grid-cols-[1.1fr_1fr] lg:py-20">
          <div className="flex flex-col gap-5">
            <Logo className="text-[44px]" />
            <p className="max-w-sm text-[15px] leading-relaxed text-body">{FOOTER.blurb}</p>
            <div className="text-[14px] text-body">
              <p>{BRAND.studio}</p>
              <p>{BRAND.hours}</p>
              <p className="mt-1 flex flex-wrap gap-x-5">
                <a className="text-link inline-flex min-h-10 items-center" href={`mailto:${BRAND.email}`}>
                  {BRAND.email}
                </a>
                <a className="text-link inline-flex min-h-10 items-center" href={`tel:${BRAND.phone.replace(/\s/g, '')}`}>
                  {BRAND.phone}
                </a>
              </p>
            </div>
          </div>
          <div className="flex flex-col gap-4">
            <h2 className="display text-[34px]">{FOOTER.newsletter.title}</h2>
            <p className="text-[15px] text-body">{FOOTER.newsletter.body}</p>
            <NewsletterForm />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-8 py-12 sm:grid-cols-3">
          {FOOTER.columns.map((c) => (
            <div key={c.title} className="flex flex-col gap-2">
              <h2 className="text-[13px] font-medium text-muted">{c.title}</h2>
              <ul className="flex flex-col">
                {c.links.map((l) => (
                  <li key={l.to}>
                    <Link to={l.to} className="inline-flex min-h-10 items-center text-[15px] text-ink hov:underline hov:underline-offset-4">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="flex flex-col gap-1 border-t border-line py-6 text-[13px] text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {BRAND.name}.</p>
          <p>Website Concept Demo · Trình diễn giao diện mẫu tổ chức tiệc cưới Việt Nam</p>
        </div>
      </div>
    </footer>
  )
}

import { Link } from 'react-router'

import { FOOTER, SITE } from '../content'
import { Newsletter } from './Newsletter'

/** Midnight footer with the giant pink wordmark and four link columns. */
export function Footer() {
  return (
    <footer className="on-dark bg-midnight text-paper">
      <div className="mx-auto max-w-[1440px] px-4 pt-14 sm:px-6 lg:px-10">
        <p aria-hidden className="grain display overflow-hidden text-center text-[22.5vw] leading-[0.82] text-pink select-none min-[1440px]:text-[20.5rem]">
          {SITE.name}
        </p>
        <div className="mt-12 grid gap-10 border-t border-midnight-line pt-10 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_1fr_1.6fr]">
          {FOOTER.columns.map((c) => (
            <nav key={c.title} aria-label={c.title}>
              <h2 className="font-mono text-xs font-bold tracking-[0.08em] uppercase">{c.title}</h2>
              <ul className="mt-4 grid gap-1">
                {c.links.map((l) => (
                  <li key={l.to}>
                    <Link to={l.to} className="inline-flex min-h-10 min-w-10 items-center text-sm text-on-dark-muted transition-colors hover:text-pink">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
          <nav aria-label="Social">
            <h2 className="font-mono text-xs font-bold tracking-[0.08em] uppercase">Social</h2>
            <ul className="mt-4 grid gap-1">
              {SITE.social.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-10 min-w-10 items-center text-sm text-on-dark-muted transition-colors hover:text-pink"
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="sm:col-span-2 lg:col-span-1">
            <Newsletter />
          </div>
        </div>
        <div className="mt-12 flex flex-col gap-2 border-t border-midnight-line py-6 font-mono text-xs text-on-dark-muted sm:flex-row sm:items-center sm:justify-between">
          <span>{FOOTER.bottom.left}</span>
          <span>{FOOTER.bottom.mid}</span>
          <span>{FOOTER.bottom.right}</span>
        </div>
      </div>
    </footer>
  )
}

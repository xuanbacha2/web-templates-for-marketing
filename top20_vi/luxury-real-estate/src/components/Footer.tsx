import { useState, type FormEvent } from 'react'
import { Link } from 'react-router'

import { FOOTER, OFFICES, SITE } from '../content'
import { postJson } from '../lib/api'
import { Button } from './Button'
import { Logo } from './Header'
import { Container } from './Layout'

export function NewsletterForm() {
  const [email, setEmail] = useState('')
  const [state, setState] = useState<'idle' | 'sending' | 'done' | 'error'>('idle')
  const [error, setError] = useState('')
  const submit = async (e: FormEvent) => {
    e.preventDefault()
    setState('sending')
    const res = await postJson('/api/subscribe', { email })
    if (res.ok) setState('done')
    else {
      setError(res.fieldErrors?.email ?? res.error)
      setState('error')
    }
  }
  if (state === 'done') return <p role="status" className="text-white">{FOOTER.newsletter.success}</p>
  return (
    <form noValidate onSubmit={submit} className="space-y-2">
      <label htmlFor="newsletter-email" className="sr-only">
        {FOOTER.newsletter.placeholder}
      </label>
      <div className="flex gap-2">
        <input
          id="newsletter-email"
          type="email"
          autoComplete="email"
          placeholder={FOOTER.newsletter.placeholder}
          value={email}
          onChange={(e) => {
            setEmail(e.target.value)
            if (state === 'error') setState('idle')
          }}
          aria-invalid={state === 'error' || undefined}
          aria-describedby={state === 'error' ? 'newsletter-error' : undefined}
          className="h-12 min-w-0 flex-1 border border-night-line bg-transparent px-3.5 text-white placeholder:text-night-muted focus-visible:border-white focus-visible:outline-none aria-[invalid=true]:border-signal"
        />
        <Button type="submit" variant="light" size="md" loading={state === 'sending'}>
          {FOOTER.newsletter.button}
        </Button>
      </div>
      {state === 'error' && (
        <p id="newsletter-error" className="text-sm text-[#ff9c8a]">
          {error}
        </p>
      )}
    </form>
  )
}

export function Footer() {
  return (
    <footer className="on-dark bg-night text-white">
      <Container className="pt-16 pb-10 sm:pt-20">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_repeat(3,minmax(0,0.6fr))_1.3fr]">
          <div className="space-y-4">
            <Logo tone="light" />
            <p className="max-w-xs text-[0.9375rem] text-night-muted">{FOOTER.blurb}</p>
            <div className="text-[0.9375rem]">
              <a href={SITE.phoneHref} className="flex min-h-10 items-center hover:underline">
                {SITE.phone}
              </a>
              <a href={`mailto:${SITE.email}`} className="flex min-h-10 items-center hover:underline">
                {SITE.email}
              </a>
            </div>
          </div>
          {FOOTER.columns.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h2 className="mb-3 text-sm text-night-muted">{col.title}</h2>
              <ul className="space-y-0.5">
                {col.links.map((l) => (
                  <li key={l.to}>
                    <Link to={l.to} className="link-line inline-flex min-h-10 min-w-10 items-center text-[0.9375rem]">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
          <div className="space-y-3">
            <h2 className="text-sm text-night-muted">{FOOTER.newsletter.title}</h2>
            <p className="text-[0.9375rem]">{FOOTER.newsletter.body}</p>
            <NewsletterForm />
          </div>
        </div>
        <div className="mt-14 grid gap-6 border-t border-night-line pt-8 text-sm text-night-muted sm:grid-cols-2 lg:grid-cols-4">
          {OFFICES.map((o) => (
            <div key={o.id}>
              <p className="text-white">{o.name}</p>
              <p className="mt-1">{o.address}</p>
            </div>
          ))}
        </div>
        <div className="mt-12 overflow-hidden">
          <p className="font-display text-[clamp(4rem,16vw,15.5rem)] leading-[0.8] text-white select-none" aria-hidden>
            {SITE.short}
          </p>
        </div>
        <div className="mt-8 flex flex-col gap-2 text-xs text-night-muted sm:flex-row sm:justify-between">
          <p>{FOOTER.legal}</p>
          <p>{SITE.licence}</p>
        </div>
      </Container>
    </footer>
  )
}

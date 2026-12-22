import { useState, type FormEvent } from 'react'
import { Link } from 'react-router'

import { FOOTER, SITE, SOCIALS } from '../content'
import { postJson } from '../lib/api'
import { useStore } from '../lib/store'
import { EMAIL_RE } from '../shared/race'
import { Button } from './Button'
import { Container } from './Layout'
import { Logo } from './Logo'
import { SocialIcon } from './SocialIcon'

export function Footer() {
  const { subscribed, setSubscribed } = useStore()
  const [email, setEmail] = useState('')
  const [error, setError] = useState<string>()
  const [busy, setBusy] = useState(false)
  const submit = async (e: FormEvent) => {
    e.preventDefault()
    if (!EMAIL_RE.test(email.trim())) return setError('Vui lòng nhập địa chỉ email hợp lệ.')
    setBusy(true)
    setError(undefined)
    const res = await postJson('/api/subscribe', { email })
    setBusy(false)
    if (!res.ok) return setError(res.error)
    setSubscribed(true)
  }
  return (
    <Container className="mt-4 pb-6 sm:mt-6 sm:pb-8">
      <footer className="on-iris rounded-[var(--radius-xl)] bg-iris px-6 py-10 text-white sm:px-10">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_2fr]">
          <div>
            <Logo tone="light" />
            <p className="mt-4 max-w-sm text-[0.875rem] leading-relaxed text-on-iris-muted">{FOOTER.blurb}</p>
            <div className="mt-6 max-w-sm">
              {subscribed ? (
                <p role="status" className="rounded-[var(--radius-sm)] bg-white/12 px-4 py-3 text-sm">
                  Đã ghi nhận email. Thông báo mở cổng BIB và lịch nhận Race Kit sẽ gửi về hộp thư của bạn.
                </p>
              ) : (
                <form onSubmit={submit} noValidate>
                  <label htmlFor="footer-email" className="text-[0.8125rem] font-medium">
                    Nhận bản tin đường chạy qua email
                  </label>
                  <div className="mt-1.5 flex gap-2">
                    <input
                      id="footer-email"
                      type="email"
                      autoComplete="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      aria-invalid={!!error || undefined}
                      aria-describedby={error ? 'footer-email-e' : undefined}
                      placeholder="ban@email.vn"
                      className="h-11 min-w-0 flex-1 rounded-full border border-white/30 bg-white/10 px-4 text-sm text-white placeholder:text-white/70 focus:border-white focus:outline-none"
                    />
                    <Button type="submit" variant="light" loading={busy}>
                      Đăng ký
                    </Button>
                  </div>
                  {error && (
                    <p id="footer-email-e" className="mt-1.5 text-[0.78rem] font-medium text-white">
                      {error}
                    </p>
                  )}
                </form>
              )}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            {FOOTER.columns.map((col) => (
              <div key={col.title}>
                <h2 className="text-[0.75rem] font-semibold tracking-[0.16em] text-on-iris-muted uppercase">{col.title}</h2>
                <ul className="mt-3 space-y-0.5">
                  {col.links.map((l) => (
                    <li key={l.to}>
                      <Link to={l.to} className="inline-flex min-h-10 min-w-10 items-center text-[0.875rem] hover:underline">
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <div>
              <h2 className="text-[0.75rem] font-semibold tracking-[0.16em] text-on-iris-muted uppercase">Kết nối</h2>
              <ul className="mt-3 space-y-0.5">
                {SOCIALS.map((s) => (
                  <li key={s.id}>
                    <a href={s.href} target="_blank" rel="noreferrer" className="inline-flex min-h-10 items-center gap-2 text-[0.875rem] hover:underline">
                      <SocialIcon id={s.id} tone="white" />
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
        <div className="mt-10 flex flex-col justify-between gap-2 border-t border-white/20 pt-5 text-[0.78rem] text-on-iris-muted sm:flex-row">
          <p>{FOOTER.legal}</p>
          <p className="shrink-0">
            {SITE.dateLabel} · {SITE.startLine} → {SITE.finishLine}
          </p>
        </div>
      </footer>
    </Container>
  )
}

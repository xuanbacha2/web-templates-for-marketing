import { useState, type FormEvent } from 'react'

import { postJson } from '../lib/api'
import { readJson, writeJson } from '../lib/storage'
import { validateSubscribe } from '../shared/validation'
import { ArrowButton } from './ArrowLink'

const KEY = 'halde:subscribed'

export function NewsletterForm({ tone = 'light' }: { tone?: 'light' | 'dark' }) {
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [state, setState] = useState<'idle' | 'loading' | 'done'>(() => (readJson<string | null>(KEY, null) ? 'done' : 'idle'))

  async function submit(e: FormEvent) {
    e.preventDefault()
    const errs = validateSubscribe({ email })
    if (errs.email) return setError(errs.email)
    setError('')
    setState('loading')
    const res = await postJson('/api/subscribe', { email })
    if (!res.ok) {
      setState('idle')
      return setError(res.fieldErrors?.email ?? res.error)
    }
    writeJson(KEY, email.trim())
    setState('done')
  }

  const light = tone === 'light'
  if (state === 'done')
    return (
      <p role="status" className={light ? 'text-[15px] text-cream' : 'text-[15px] text-ink'}>
        Cảm ơn bạn. Lá thư tới sẽ vào hộp thư sớm.
      </p>
    )
  return (
    <form onSubmit={submit} noValidate className="flex flex-col gap-2">
      <label htmlFor="nl-email" className="sr-only">
        Địa chỉ email
      </label>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end">
        <input
          id="nl-email"
          type="email"
          autoComplete="email"
          placeholder="Email của bạn"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? 'nl-error' : undefined}
          className={
            light
              ? 'min-h-11 flex-1 border-0 border-b border-cream/40 bg-transparent px-0 text-[16px] text-cream placeholder:text-cream-muted focus:border-cream focus:shadow-[0_1px_0_0_var(--color-cream)] focus:outline-none'
              : 'min-h-11 flex-1 border-0 border-b border-line-strong bg-transparent px-0 text-[16px] placeholder:text-muted focus:border-ink focus:shadow-[0_1px_0_0_var(--color-ink)] focus:outline-none'
          }
        />
        <ArrowButton type="submit" tone={light ? 'light' : 'dark'} width="auto" disabled={state === 'loading'} aria-busy={state === 'loading' || undefined}>
          {state === 'loading' ? 'Đang gửi' : 'Đăng ký'}
        </ArrowButton>
      </div>
      {error && (
        <p id="nl-error" role="alert" className={light ? 'text-[13px] text-[#f2b8a8]' : 'text-[13px] text-danger'}>
          {error}
        </p>
      )}
    </form>
  )
}

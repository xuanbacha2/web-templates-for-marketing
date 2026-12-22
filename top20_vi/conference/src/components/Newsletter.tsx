import { Check } from 'lucide-react'
import { useState } from 'react'

import { FOOTER } from '../content'
import { postJson } from '../lib/api'
import { EMAIL_RE } from '../shared/tickets'
import { Button } from './Button'

export function Newsletter() {
  const [email, setEmail] = useState('')
  const [state, setState] = useState<'idle' | 'loading' | 'done'>('idle')
  const [error, setError] = useState('')
  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!EMAIL_RE.test(email.trim())) return setError('Enter a valid email address.')
    setError('')
    setState('loading')
    const res = await postJson('/api/subscribe', { email })
    if (!res.ok) {
      setState('idle')
      return setError(res.error)
    }
    setState('done')
  }
  if (state === 'done')
    return (
      <p role="status" className="inline-flex items-center gap-2 font-semibold text-lime">
        <Check aria-hidden className="size-5" /> You’re on the list. Speaker drops land in your inbox first.
      </p>
    )
  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-2">
      <label htmlFor="nl-email" className="font-mono text-xs font-bold tracking-[0.06em] text-paper uppercase">
        {FOOTER.newsletter.title}
      </label>
      <div className="flex flex-col gap-2 sm:flex-row">
        <input
          id="nl-email"
          type="email"
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder={FOOTER.newsletter.placeholder}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? 'nl-err' : undefined}
          className="h-11 min-w-0 rounded-full sm:flex-1 border-2 border-paper/25 bg-transparent px-5 text-sm text-paper placeholder:text-on-dark-muted focus:border-pink focus:outline-none aria-invalid:border-[#ff8a9b]"
        />
        <Button type="submit" variant="pink" loading={state === 'loading'} chevrons>
          {FOOTER.newsletter.cta}
        </Button>
      </div>
      {error && (
        <p id="nl-err" className="text-sm font-medium text-[#ff9aa9]">
          {error}
        </p>
      )}
    </form>
  )
}

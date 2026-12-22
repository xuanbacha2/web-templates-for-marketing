import { useState, type FormEvent } from 'react'

import { postJson } from '../lib/api'
import { validateSubscribe } from '../shared/validation'
import { Button } from './Button'
import { Field, Input } from './Field'

export function NewsletterForm() {
  const [email, setEmail] = useState('')
  const [error, setError] = useState<string>()
  const [state, setState] = useState<'idle' | 'loading' | 'done'>('idle')
  const submit = async (e: FormEvent) => {
    e.preventDefault()
    const errs = validateSubscribe({ email })
    if (errs.email) return setError(errs.email)
    setError(undefined)
    setState('loading')
    const res = await postJson('/api/subscribe', { email })
    if (!res.ok) {
      setState('idle')
      return setError(res.fieldErrors?.email ?? res.error)
    }
    setState('done')
  }
  if (state === 'done')
    return (
      <p role="status" className="text-[15px] text-ink">
        Cảm ơn bạn. Thư mùa tới sẽ được gửi về <strong className="font-medium">{email}</strong>.
      </p>
    )
  return (
    <form onSubmit={submit} noValidate className="flex flex-col gap-3 sm:flex-row sm:items-start">
      <Field label="Địa chỉ email" error={error} className="flex-1">
        <Input type="email" autoComplete="email" placeholder="ban@example.com" value={email} onChange={(e) => setEmail(e.target.value)} />
      </Field>
      <Button type="submit" loading={state === 'loading'} className="sm:mt-[30px]" size="lg">
        Đăng ký nhận thư
      </Button>
    </form>
  )
}

import { useState, type FormEvent } from 'react'

import { postJson } from '../lib/api'
import { update, useStore } from '../lib/store'
import { validateNewsletter } from '../shared/validation'
import { Button } from './Button'

export function NewsletterForm() {
  const joined = useStore((s) => s.newsletter)
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  async function submit(e: FormEvent) {
    e.preventDefault()
    const v = validateNewsletter({ email })
    if (!v.ok) return setError(v.fields.email)
    setBusy(true)
    const res = await postJson('/api/newsletter', { email })
    setBusy(false)
    if (!res.ok) return setError(res.fields.email ?? res.error)
    update((s) => ({ ...s, newsletter: true }))
  }

  if (joined)
    return (
      <p role="status" className="text-[15px] text-mist">
        Đã đăng ký thành công. Bản tin mùa biển tiếp theo sẽ gửi vào đầu tháng.
      </p>
    )

  return (
    <form onSubmit={submit} noValidate className="flex flex-col gap-2">
      <div className="flex gap-0">
        <label htmlFor="newsletter-email" className="sr-only">
          Địa chỉ email
        </label>
        <input
          id="newsletter-email"
          type="email"
          autoComplete="email"
          placeholder="Địa chỉ email"
          value={email}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? 'newsletter-error' : undefined}
          onChange={(e) => {
            setEmail(e.target.value)
            setError('')
          }}
          className="h-[50px] min-w-0 flex-1 border border-foam/25 bg-transparent px-4 text-[16px] text-foam placeholder:text-mist/80 focus-visible:border-foam"
        />
        <Button type="submit" variant="light" loading={busy}>
          Đăng ký
        </Button>
      </div>
      {error && (
        <p id="newsletter-error" className="text-[14px] text-danger-light">
          {error}
        </p>
      )}
    </form>
  )
}

import { Check } from 'lucide-react'
import { useState, type FormEvent } from 'react'

import { ROLES, SITE } from '../content'
import { postJson } from '../lib/api'
import { validateApplication, type ApplicationInput, type FieldErrors } from '../shared/validation'
import { Button } from './Button'
import { Field, FormMessage, Input, Select, Textarea } from './Field'

/** Application form for a role. Validates locally, then posts to /api/applications. */
export function ApplicationForm({ role, onDone }: { role: string; onDone?: () => void }) {
  const [v, setV] = useState<ApplicationInput>({ role, name: '', email: '', phone: '', portfolio: '', note: '' })
  const [errors, setErrors] = useState<FieldErrors>({})
  const [formError, setFormError] = useState<string>()
  const [loading, setLoading] = useState(false)
  const [reference, setReference] = useState<string>()
  const set = (k: keyof ApplicationInput) => (e: { target: { value: string } }) => {
    setV((x) => ({ ...x, [k]: e.target.value }))
    if (errors[k]) setErrors(({ [k]: _drop, ...rest }) => rest)
  }
  const submit = async (e: FormEvent) => {
    e.preventDefault()
    const found = validateApplication(v)
    setErrors(found)
    if (Object.keys(found).length) {
      setFormError('Please check the highlighted fields.')
      return
    }
    setFormError(undefined)
    setLoading(true)
    const res = await postJson<{ reference: string }>('/api/applications', v)
    setLoading(false)
    if (res.ok) setReference(res.data.reference)
    else {
      setErrors(res.fieldErrors ?? {})
      setFormError(res.error)
    }
  }
  if (reference)
    return (
      <div role="status" className="flex flex-col items-start gap-5">
        <span className="round inline-flex size-12 items-center justify-center rounded-full bg-signal">
          <Check className="size-5" aria-hidden />
        </span>
        <p className="text-[17px]">
          Thank you, {v.name.split(' ')[0]}. Your application is in. Your reference is <strong className="font-semibold">{reference}</strong>; we reply within two weeks.
        </p>
        <Button variant="outline" onClick={onDone}>
          Close
        </Button>
      </div>
    )
  return (
    <form onSubmit={submit} noValidate className="flex flex-col gap-5">
      {formError && <FormMessage tone="error">{formError}</FormMessage>}
      <Field label="Role" error={errors.role}>
        {(a) => (
          <Select {...a} value={v.role} onChange={set('role')}>
            {ROLES.map((r) => (
              <option key={r.slug} value={r.slug}>
                {r.title}, {r.city}
              </option>
            ))}
          </Select>
        )}
      </Field>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Full name" error={errors.name}>
          {(a) => <Input {...a} value={v.name} onChange={set('name')} autoComplete="name" data-autofocus />}
        </Field>
        <Field label="Email" error={errors.email}>
          {(a) => <Input {...a} type="email" value={v.email} onChange={set('email')} autoComplete="email" />}
        </Field>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Phone" optional error={errors.phone}>
          {(a) => <Input {...a} type="tel" value={v.phone} onChange={set('phone')} autoComplete="tel" />}
        </Field>
        <Field label="Portfolio link" error={errors.portfolio} hint="A website, PDF link or Are.na channel">
          {(a) => <Input {...a} type="url" value={v.portfolio} onChange={set('portfolio')} placeholder="https://" />}
        </Field>
      </div>
      <Field label="A short note" error={errors.note} hint={`Or write to ${SITE.careers}`}>
        {(a) => <Textarea {...a} value={v.note} onChange={set('note')} rows={4} />}
      </Field>
      <Button type="submit" loading={loading} className="self-start" size="lg">
        Send application
      </Button>
    </form>
  )
}

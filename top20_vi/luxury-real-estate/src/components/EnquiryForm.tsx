import { useState, type FormEvent } from 'react'

import { postJson } from '../lib/api'
import { cx } from '../lib/cx'
import { formatDate, todayIso } from '../lib/format'
import { useStore } from '../lib/store'
import { validateEnquiry, type EnquiryKind, type FieldErrors } from '../shared/validation'
import { Button } from './Button'
import { Field, FormMessage, Input, Textarea } from './Field'

export const VIEWING_TIMES = ['10:00', '12:00', '14:00', '16:00', '18:00']

/** A row of radio chips for picking a time. */
export function TimeChips({ value, onChange, label, error, times = VIEWING_TIMES }: { value: string; onChange: (t: string) => void; label: string; error?: string; times?: string[] }) {
  return (
    <fieldset>
      <legend className="label mb-1.5 text-ink-2">{label}</legend>
      <div className="flex flex-wrap gap-2">
        {times.map((t) => (
          <label key={t} className="relative">
            <input type="radio" name="time" value={t} checked={value === t} onChange={() => onChange(t)} className="peer sr-only" />
            <span className="inline-flex h-10 min-w-16 cursor-pointer items-center justify-center border border-line-strong px-3 text-sm font-medium tabular transition-colors peer-checked:border-ink peer-checked:bg-ink peer-checked:text-white peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ink hover:border-ink">
              {t}
            </span>
          </label>
        ))}
      </div>
      {error && <p className="mt-1.5 text-sm text-danger">{error}</p>}
    </fieldset>
  )
}

type Props = {
  kind: EnquiryKind
  subject: string
  to: string
  listingId?: string
  developmentId?: string
  agentId?: string
  unitId?: string
  submitLabel: string
  defaultMessage?: string
  messageLabel?: string
  onDone?: (reference: string) => void
  className?: string
}

export function EnquiryForm({ kind, subject, to, listingId, developmentId, agentId, unitId, submitLabel, defaultMessage = '', messageLabel = 'Message', onDone, className }: Props) {
  const { addEnquiry } = useStore()
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: defaultMessage, date: todayIso(2), time: '' })
  const [errors, setErrors] = useState<FieldErrors>({})
  const [status, setStatus] = useState<'idle' | 'sending' | 'error' | 'done'>('idle')
  const [error, setError] = useState('')
  const [reference, setReference] = useState('')
  const set = (k: keyof typeof form) => (v: string) => {
    setForm((f) => ({ ...f, [k]: v }))
    if (errors[k]) setErrors(({ [k]: _drop, ...rest }) => rest)
  }
  const viewing = kind === 'viewing'
  const messageRequired = kind === 'question' || kind === 'contact' || kind === 'agent'

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    const payload = { kind, ...form, listingId, developmentId, agentId, unitId, ...(viewing ? {} : { date: undefined, time: undefined }) }
    const local = validateEnquiry(payload).errors
    if (Object.keys(local).length) {
      setErrors(local)
      setStatus('idle')
      const first = Object.keys(local)[0]
      requestAnimationFrame(() => (document.querySelector(`[data-field="${first}"] input, [data-field="${first}"] textarea`) as HTMLElement | null)?.focus())
      return
    }
    setStatus('sending')
    const res = await postJson<{ reference: string }>('/api/enquiries', payload)
    if (!res.ok) {
      setErrors(res.fieldErrors ?? {})
      setError(res.error)
      setStatus('error')
      return
    }
    setReference(res.data.reference)
    addEnquiry({ reference: res.data.reference, kind, subject, to, createdAt: new Date().toISOString(), when: viewing ? `${formatDate(form.date)}, ${form.time}` : undefined })
    setStatus('done')
    onDone?.(res.data.reference)
  }

  if (status === 'done') {
    return (
      <div className={cx('space-y-4', className)}>
        <FormMessage tone="success">
          <p className="font-medium">{viewing ? 'Đã gửi yêu cầu xem nhà' : 'Đã gửi lời nhắn'}</p>
          <p className="mt-1">
            {to} will reply within one working day{viewing ? ` to confirm ${formatDate(form.date)} at ${form.time}` : ''}. Your reference is <strong className="font-semibold tabular">{reference}</strong>.
          </p>
        </FormMessage>
        <Button
          variant="outline"
          size="sm"
          onClick={() => {
            setStatus('idle')
            setForm((f) => ({ ...f, message: defaultMessage, time: '' }))
          }}
        >
          Gửi yêu cầu khác
        </Button>
      </div>
    )
  }

  return (
    <form noValidate onSubmit={submit} className={cx('space-y-4', className)}>
      {status === 'error' && error && <FormMessage tone="error">{error}</FormMessage>}
      {viewing && (
        <div className="grid gap-4">
          <div data-field="date">
            <Field label="Day" error={errors.date}>
              {(p) => <Input type="date" min={todayIso()} value={form.date} onChange={(e) => set('date')(e.target.value)} {...p} />}
            </Field>
          </div>
          <div data-field="time">
            <TimeChips label="Time" value={form.time} onChange={set('time')} error={errors.time} />
          </div>
        </div>
      )}
      <div className="grid gap-4 sm:grid-cols-2">
        <div data-field="name">
          <Field label="Name" error={errors.name}>
            {(p) => <Input autoComplete="name" value={form.name} onChange={(e) => set('name')(e.target.value)} {...p} />}
          </Field>
        </div>
        <div data-field="email">
          <Field label="Email" error={errors.email}>
            {(p) => <Input type="email" autoComplete="email" value={form.email} onChange={(e) => set('email')(e.target.value)} {...p} />}
          </Field>
        </div>
      </div>
      <div data-field="phone">
        <Field label="Phone" optional error={errors.phone}>
          {(p) => <Input type="tel" autoComplete="tel" value={form.phone} onChange={(e) => set('phone')(e.target.value)} {...p} />}
        </Field>
      </div>
      <div data-field="message">
        <Field label={messageLabel} optional={!messageRequired} error={errors.message}>
          {(p) => <Textarea rows={4} value={form.message} onChange={(e) => set('message')(e.target.value)} {...p} />}
        </Field>
      </div>
      <Button type="submit" size="lg" loading={status === 'sending'} className="w-full">
        {status === 'sending' ? 'Sending' : submitLabel}
      </Button>
      <p className="text-xs text-muted">Chúng tôi chỉ dùng thông tin của bạn để trả lời yêu cầu này.</p>
    </form>
  )
}

import { useRef, useState, type ChangeEvent, type FormEvent } from 'react'

import type { FieldErrors, Result } from '../shared/validation'
import { postJson } from './api'

type Values = Record<string, string | boolean>
export type FormStatus = 'idle' | 'submitting' | 'error' | 'success'

/**
 * Small form controller: validates with the shared rules before posting,
 * marks fields from the Worker's response, and focuses the first problem.
 */
export function useForm<T extends Values, R = { ok: true; reference: string }>(initial: T, validate: (v: T) => Result<unknown>, endpoint: string) {
  const [values, setValues] = useState<T>(initial)
  const [errors, setErrors] = useState<FieldErrors>({})
  const [status, setStatus] = useState<FormStatus>('idle')
  const [formError, setFormError] = useState('')
  const ref = useRef<HTMLFormElement>(null)

  function focusFirstError() {
    requestAnimationFrame(() => ref.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus())
  }

  function setField(key: keyof T & string, value: string | boolean) {
    setValues((v) => ({ ...v, [key]: value }))
    if (errors[key]) setErrors(({ [key]: _, ...rest }) => rest)
  }

  const bind = (key: keyof T & string) => ({
    name: key,
    value: String(values[key] ?? ''),
    error: errors[key],
    onChange: (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => setField(key, e.target.value),
  })
  const bindCheck = (key: keyof T & string) => ({
    name: key,
    checked: values[key] === true,
    error: errors[key],
    onChange: (e: ChangeEvent<HTMLInputElement>) => setField(key, e.target.checked),
  })

  /** Validates only `keys` (for multi-step forms). Returns true when they pass. */
  function check(keys?: string[]) {
    const r = validate(values)
    if (r.ok) return true
    const relevant = keys ? Object.fromEntries(Object.entries(r.fields).filter(([k]) => keys.includes(k))) : r.fields
    if (!Object.keys(relevant).length) return true
    setErrors(relevant)
    focusFirstError()
    return false
  }

  async function submit(e: FormEvent, onSuccess: (data: R, values: T) => void) {
    e.preventDefault()
    setFormError('')
    if (!check()) return
    setStatus('submitting')
    const res = await postJson<R>(endpoint, values)
    if (!res.ok) {
      setErrors(res.fields)
      setFormError(res.error)
      setStatus('error')
      focusFirstError()
      return
    }
    setStatus('success')
    onSuccess(res.data, values)
  }

  function reset() {
    setValues(initial)
    setErrors({})
    setStatus('idle')
    setFormError('')
  }

  return { values, setValues, setField, errors, status, formError, bind, bindCheck, check, submit, reset, ref }
}

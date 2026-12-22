import type { FieldErrors } from '../shared/validation'

export type ApiResult<T> = { ok: true; data: T } | { ok: false; status: number; error: string; fieldErrors?: FieldErrors }

/** POST JSON to a Worker route and normalise the answer. */
export async function postJson<T>(path: string, body: unknown): Promise<ApiResult<T>> {
  try {
    const res = await fetch(path, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) })
    const data = (await res.json().catch(() => ({}))) as Record<string, unknown>
    if (res.ok) return { ok: true, data: data as T }
    return {
      ok: false,
      status: res.status,
      error: typeof data.error === 'string' ? data.error : 'Something went wrong. Try again.',
      fieldErrors: (data.fieldErrors as FieldErrors | undefined) ?? undefined,
    }
  } catch {
    return { ok: false, status: 0, error: 'You appear to be offline. Check your connection and try again.' }
  }
}

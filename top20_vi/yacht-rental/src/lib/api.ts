import type { FieldErrors } from '../shared/validation'

export type ApiResult<T> = { ok: true; data: T } | { ok: false; error: string; fields: FieldErrors }

// Posts JSON to a Worker route. Field errors come back as a map so forms can
// mark each input; network failures come back as one message.
export async function postJson<T = { ok: true; reference: string }>(path: string, body: unknown): Promise<ApiResult<T>> {
  try {
    const res = await fetch(path, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) })
    const json = (await res.json().catch(() => ({}))) as { error?: string; fields?: FieldErrors }
    if (!res.ok) return { ok: false, error: json.error ?? 'Có lỗi xảy ra. Vui lòng thử lại.', fields: json.fields ?? {} }
    return { ok: true, data: json as T }
  } catch {
    return { ok: false, error: 'Không thể kết nối tới Sóng Xanh Du Thuyền. Vui lòng kiểm tra mạng và thử lại.', fields: {} }
  }
}

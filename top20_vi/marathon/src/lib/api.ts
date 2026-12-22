import { useEffect, useState } from 'react'

export type ApiResult<T> = { ok: true; data: T } | { ok: false; error: string; status?: number; fields?: Record<string, string> }

/** Gửi POST JSON lên Worker và chuẩn hóa lỗi mạng/máy chủ. */
export async function postJson<T>(url: string, body: unknown): Promise<ApiResult<T>> {
  try {
    const res = await fetch(url, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) })
    const json = (await res.json().catch(() => ({}))) as Record<string, unknown>
    if (!res.ok) return { ok: false, status: res.status, error: (json.error as string) ?? `Yêu cầu thất bại (${res.status}).`, fields: json.fields as Record<string, string> | undefined }
    return { ok: true, data: json as T }
  } catch {
    return { ok: false, error: 'Không kết nối được máy chủ. Vui lòng kiểm tra mạng và thử lại.' }
  }
}

export async function getJson<T>(url: string, signal?: AbortSignal): Promise<ApiResult<T>> {
  try {
    const res = await fetch(url, { signal })
    const json = (await res.json().catch(() => ({}))) as Record<string, unknown>
    if (!res.ok) return { ok: false, status: res.status, error: (json.error as string) ?? `Yêu cầu thất bại (${res.status}).` }
    return { ok: true, data: json as T }
  } catch (e) {
    if ((e as Error).name === 'AbortError') return { ok: false, error: 'aborted' }
    return { ok: false, error: 'Không kết nối được máy chủ. Vui lòng kiểm tra mạng và thử lại.' }
  }
}

/** GET kèm trạng thái loading/lỗi; tự gọi lại khi URL thay đổi. */
export function useGet<T>(url: string | null) {
  const [state, setState] = useState<{ loading: boolean; data?: T; error?: string; status?: number }>({ loading: !!url })
  useEffect(() => {
    if (!url) return
    let live = true
    setState((s) => ({ ...s, loading: true, error: undefined }))
    getJson<T>(url).then((r) => {
      if (!live) return
      setState(r.ok ? { loading: false, data: r.data } : { loading: false, error: r.error, status: r.status })
    })
    return () => {
      live = false
    }
  }, [url])
  return state
}

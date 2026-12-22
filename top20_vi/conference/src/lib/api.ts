export type ApiResult<T> = { ok: true; data: T } | { ok: false; error: string; fields?: Record<string, string> }

/** POST JSON to a Worker route and normalise errors (network included). */
export async function postJson<T>(url: string, body: unknown): Promise<ApiResult<T>> {
  try {
    const res = await fetch(url, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) })
    const json = (await res.json().catch(() => ({}))) as Record<string, unknown>
    if (!res.ok)
      return { ok: false, error: (json.error as string) ?? `Request failed (${res.status}).`, fields: json.fields as Record<string, string> | undefined }
    return { ok: true, data: json as T }
  } catch {
    return { ok: false, error: 'Can’t reach the server. Check your connection and try again.' }
  }
}

/** Gửi JSON tới Worker API; ném lỗi tiếng Việt kèm danh sách trường bị thiếu. */
export async function postJson<T>(url: string, body: unknown): Promise<T> {
  let res: Response
  try {
    res = await fetch(url, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) })
  } catch {
    throw new Error('Không thể kết nối máy chủ. Bạn vui lòng kiểm tra mạng và thử lại.')
  }
  const data = (await res.json().catch(() => ({}))) as T & { error?: string; fields?: Record<string, string> }
  if (!res.ok) throw Object.assign(new Error(data.error ?? 'Có lỗi xảy ra. Bạn vui lòng thử lại sau.'), { fields: data.fields ?? {} })
  return data
}

export type FieldErrors = Record<string, string>
export const fieldErrors = (e: unknown): FieldErrors => ((e as { fields?: FieldErrors })?.fields ?? {})

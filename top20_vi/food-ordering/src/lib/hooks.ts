import { useEffect, useRef, useState, type RefObject } from 'react'

import { findPromo } from '../data'
import { promoProblem, quote, type LineInput, type Method } from '../shared/pricing'
import { validateContact, validateLines, validateOrder, validateReview, validateSubscribe } from '../shared/validation'

export function cx(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(' ')
}

export function useDocumentTitle(title: string) {
  useEffect(() => {
    document.title = title ? `${title} | Cơm Tấm Phúc Lộc Thọ` : 'Cơm Tấm Phúc Lộc Thọ — Đặt cơm tấm nóng giao tận nơi TP.HCM'
  }, [title])
}

/** Cập nhật đồng hồ theo chu kỳ `ms` mili-giây. */
export function useNow(ms = 1000) {
  const [now, setNow] = useState(() => Date.now())
  useEffect(() => {
    const t = window.setInterval(() => setNow(Date.now()), ms)
    return () => window.clearInterval(t)
  }, [ms])
  return now
}

/** Số giây còn lại trong mỗi chu kỳ Flash Deal để đồng hồ demo luôn chạy trực tiếp. */
export function cycleRemaining(cycleHours: number, now: number, offsetSeconds = 0) {
  const cycle = cycleHours * 3600
  const t = Math.floor(now / 1000) + offsetSeconds
  return cycle - (t % cycle)
}

export function splitTime(seconds: number) {
  const s = Math.max(0, Math.floor(seconds))
  return { h: Math.floor(s / 3600), m: Math.floor((s % 3600) / 60), s: s % 60 }
}

const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'

/** Giữ focus Tab trong hộp thoại khi mở, đóng bằng Escape và trả focus về nút mở. */
export function useFocusTrap(ref: RefObject<HTMLElement | null>, active: boolean, onClose: () => void) {
  const closeRef = useRef(onClose)
  closeRef.current = onClose
  useEffect(() => {
    if (!active) return
    const previous = document.activeElement as HTMLElement | null
    const node = ref.current
    const first = node?.querySelector<HTMLElement>('[data-autofocus]') ?? node?.querySelector<HTMLElement>(FOCUSABLE)
    window.setTimeout(() => (first ?? node)?.focus(), 30)
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation()
        closeRef.current()
        return
      }
      if (e.key !== 'Tab' || !node) return
      const items = Array.from(node.querySelectorAll<HTMLElement>(FOCUSABLE)).filter((el) => el.offsetParent !== null)
      if (!items.length) return
      const firstEl = items[0]
      const lastEl = items[items.length - 1]
      if (e.shiftKey && (document.activeElement === firstEl || !node.contains(document.activeElement))) {
        e.preventDefault()
        lastEl.focus()
      } else if (!e.shiftKey && document.activeElement === lastEl) {
        e.preventDefault()
        firstEl.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    const overflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = overflow
      window.setTimeout(() => previous?.focus?.(), 0)
    }
  }, [active, ref])
}

export function useReducedMotion() {
  const [reduced, setReduced] = useState(() => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const on = () => setReduced(mq.matches)
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [])
  return reduced
}

export type ApiResult<T = unknown> = { ok: true; data: T } | { ok: false; error: string; fieldErrors?: Record<string, string> }

const makeRef = (prefix: string) => `${prefix}-${Math.random().toString(36).slice(2, 8).toUpperCase()}`

/** Xử lý mô phỏng cục bộ khi bản Concept Demo chạy dạng tĩnh không có Worker phía sau. */
function localDemoFallback<T>(url: string, rawBody: unknown): ApiResult<T> | null {
  const body = (rawBody && typeof rawBody === 'object' ? rawBody : {}) as Record<string, unknown>
  if (url === '/api/promo') {
    const code = typeof body.code === 'string' ? body.code : ''
    const method: Method = body.method === 'pickup' ? 'pickup' : 'delivery'
    const linesError = validateLines(body.lines)
    if (linesError) return { ok: false, error: linesError, fieldErrors: { lines: linesError } }
    const lines = body.lines as LineInput[]
    const promo = findPromo(code)
    const problem = promoProblem(promo, quote(lines, method).subtotal, method)
    if (problem) return { ok: false, error: problem, fieldErrors: { code: problem } }
    const q = quote(lines, method, code)
    return { ok: true, data: { ok: true, code: promo!.code, title: promo!.title, discount: q.discount, deliveryFee: q.deliveryFee } as T }
  }
  if (url === '/api/orders') {
    const errors = validateOrder(body)
    const method = (body.method === 'pickup' ? 'pickup' : 'delivery') as Method
    const lines = (body.lines ?? []) as LineInput[]
    let promoCode: string | undefined
    if (!errors.lines && typeof body.promo === 'string' && body.promo.trim()) {
      const problem = promoProblem(findPromo(body.promo), quote(lines, method).subtotal, method)
      if (problem) errors.promo = problem
      else promoCode = body.promo
    }
    if (Object.keys(errors).length) return { ok: false, error: 'Vui lòng kiểm tra lại các mục được đánh dấu.', fieldErrors: errors }
    const q = quote(lines, method, promoCode, Number(body.tip ?? 0))
    return { ok: true, data: { ok: true, reference: makeRef('PLT'), quote: { ...q, promo: q.promo?.code } } as T }
  }
  if (url === '/api/reviews') {
    const errors = validateReview(body)
    if (Object.keys(errors).length) return { ok: false, error: 'Vui lòng kiểm tra lại các mục được đánh dấu.', fieldErrors: errors }
    return { ok: true, data: { ok: true, reference: makeRef('DG') } as T }
  }
  if (url === '/api/contact') {
    const errors = validateContact(body)
    if (Object.keys(errors).length) return { ok: false, error: 'Vui lòng kiểm tra lại các mục được đánh dấu.', fieldErrors: errors }
    return { ok: true, data: { ok: true, reference: makeRef('LH') } as T }
  }
  if (url === '/api/subscribe') {
    const errors = validateSubscribe(body)
    if (Object.keys(errors).length) return { ok: false, error: 'Vui lòng nhập địa chỉ email hợp lệ.', fieldErrors: errors }
    return { ok: true, data: { ok: true } as T }
  }
  return null
}

/** Gửi POST JSON tới Worker API; tự động chuyển sang mô phỏng cục bộ khi chạy tĩnh. */
export async function postJson<T = unknown>(url: string, body: unknown): Promise<ApiResult<T>> {
  try {
    const res = await fetch(url, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) })
    const isJson = res.headers.get('content-type')?.includes('application/json')
    if (!isJson || res.status === 404 || res.status === 405) {
      const local = localDemoFallback<T>(url, body)
      if (local) return local
    }
    const json = (await res.json().catch(() => ({}))) as Record<string, unknown>
    if (!res.ok)
      return {
        ok: false,
        error: typeof json.error === 'string' ? json.error : 'Có lỗi xảy ra. Vui lòng thử lại.',
        fieldErrors: (json.fieldErrors as Record<string, string>) ?? undefined,
      }
    return { ok: true, data: json as T }
  } catch {
    const local = localDemoFallback<T>(url, body)
    if (local) return local
    return { ok: false, error: 'Chưa kết nối được tới bếp. Kiểm tra mạng và thử lại nhé.' }
  }
}

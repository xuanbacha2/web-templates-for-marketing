import { Check, X } from 'lucide-react'
import { useEffect, useRef, useState, type FormEvent } from 'react'
import { Link } from 'react-router'

import { ArrowLink } from '../components/ArrowLink'
import { Button, ButtonLink } from '../components/Button'
import { EmptyState } from '../components/EmptyState'
import { SelectField, TextArea, TextField } from '../components/Field'
import { Modal } from '../components/Modal'
import { PageHeader } from '../components/PageHeader'
import { Photo } from '../components/Photo'
import { QtyStepper } from '../components/QtyStepper'
import { PRODUCTS, QUOTE } from '../content'
import { postJson } from '../lib/api'
import { formatPrice } from '../lib/format'
import { useQuote } from '../lib/quote'
import { readJson, removeKey, writeJson } from '../lib/storage'
import { useDocumentTitle } from '../lib/useDocumentTitle'
import { validateQuote, type FieldErrors } from '../shared/validation'

const SENT = 'halde:last-quote'
type Sent = { reference: string; email: string; pieces: number }

export function Quote() {
  useDocumentTitle('Danh sách báo giá')
  const quote = useQuote()
  const [sent, setSent] = useState<Sent | null>(() => readJson<Sent | null>(SENT, null))
  const [confirmClear, setConfirmClear] = useState(false)
  const rows = quote.items.map((it) => ({ ...it, product: PRODUCTS.find((p) => p.slug === it.slug)! }))
  const estimate = rows.reduce((n, r) => n + r.product.price * r.qty, 0)

  return (
    <>
      <PageHeader eyebrow="Món đã chọn" title={['{Q}uote list']} lede={QUOTE.intro} />
      <section className="container-page pb-28">
        {sent && (
          <div role="status" className="mb-12 flex flex-col gap-4 border border-line bg-linen p-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="flex items-start gap-3 text-[15px]">
              <Check className="mt-0.5 size-5 shrink-0 text-success" strokeWidth={1.5} aria-hidden />
              <span>
                Yêu cầu báo giá <strong className="font-semibold">{sent.reference}</strong> sent for {sent.pieces} {sent.pieces === 1 ? 'piece' : 'pieces'}. We will reply to {sent.email} within two working days.
              </span>
            </p>
            <Button variant="ghost" size="sm" onClick={() => (removeKey(SENT), setSent(null))}>
              Đóng
            </Button>
          </div>
        )}
        {rows.length === 0 ? (
          <EmptyState title={QUOTE.empty.title} body={QUOTE.empty.body} action={<ButtonLink to="/collection" icon>Xem bộ sưu tập</ButtonLink>} />
        ) : (
          <div className="grid gap-14 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:gap-20">
            <div>
              <div className="flex items-center justify-between border-b border-line pb-4">
                <h2 className="label-track text-ink-2">
                  {quote.count} {quote.count === 1 ? 'piece' : 'pieces'}
                </h2>
                <Button variant="ghost" size="sm" onClick={() => setConfirmClear(true)}>
                  Xoá danh sách
                </Button>
              </div>
              <ul>
                {rows.map((r) => (
                  <li key={r.slug + r.finish} className="grid grid-cols-[6rem_1fr] gap-5 border-b border-line py-6 sm:grid-cols-[8rem_1fr_auto]">
                    <Photo src={r.product.image} alt="" ratio="1 / 1" />
                    <div className="min-w-0">
                      <h3 className="font-serif text-[1.25rem]">
                        <Link to={`/collection/${r.slug}`} className="link-underline">
                          {r.product.name}
                        </Link>
                      </h3>
                      <p className="mt-1 text-[13.5px] text-muted">
                        {r.finish} · {r.product.leadTime}
                      </p>
                      <div className="mt-4 flex flex-wrap items-center gap-4">
                        <QtyStepper value={r.qty} onChange={(n) => quote.setQty(r.slug, r.finish, n)} label={`Quantity of ${r.product.name}, ${r.finish}`} />
                        <button
                          type="button"
                          onClick={() => quote.remove(r.slug, r.finish)}
                          className="inline-flex min-h-11 items-center gap-1.5 text-[13px] text-muted hover:text-ink"
                          aria-label={`Bỏ ${r.product.name}, ${r.finish}`}
                        >
                          <X className="size-3.5" strokeWidth={1.5} aria-hidden /> Bỏ
                        </button>
                      </div>
                    </div>
                    <p className="col-start-2 text-[15px] tabular-nums sm:col-start-3 sm:text-right">{formatPrice(r.product.price * r.qty)}</p>
                  </li>
                ))}
              </ul>
              <div className="flex items-baseline justify-between pt-6">
                <p className="text-[14px] text-muted">Tạm tính trước phí giao</p>
                <p className="font-serif text-[1.75rem] tabular-nums">{formatPrice(estimate)}</p>
              </div>
              <ArrowLink to="/collection" className="mt-10">
                Xem tiếp
              </ArrowLink>
            </div>
            <QuoteForm
              onSent={(s) => {
                writeJson(SENT, s)
                setSent(s)
                quote.clear()
                window.scrollTo({ top: 0, behavior: 'smooth' })
              }}
            />
          </div>
        )}
      </section>
      <Modal open={confirmClear} onClose={() => setConfirmClear(false)} title="Xoá danh sách?" description="Thao tác này xoá toàn bộ món trong danh sách báo giá trên máy này.">
        <div className="flex flex-wrap justify-end gap-3">
          <Button variant="ghost" onClick={() => setConfirmClear(false)} data-autofocus>
            Giữ lại
          </Button>
          <Button
            onClick={() => {
              quote.clear()
              setConfirmClear(false)
            }}
          >
            Xoá danh sách
          </Button>
        </div>
      </Modal>
    </>
  )
}

function QuoteForm({ onSent }: { onSent: (s: Sent) => void }) {
  const quote = useQuote()
  const [form, setForm] = useState({ name: '', email: '', phone: '', postcode: '', timeline: '', notes: '' })
  const [errors, setErrors] = useState<FieldErrors>({})
  const [serverError, setServerError] = useState('')
  const [loading, setLoading] = useState(false)
  const firstError = useRef<string | null>(null)
  const set = (k: keyof typeof form, v: string) => {
    setForm((f) => ({ ...f, [k]: v }))
    setErrors(({ [k]: _drop, ...rest }) => rest)
  }
  useEffect(() => {
    if (firstError.current) document.getElementById(`q-${firstError.current}`)?.focus()
    firstError.current = null
  }, [errors])

  async function submit(e: FormEvent) {
    e.preventDefault()
    const body = { ...form, items: quote.items }
    const errs = validateQuote(body)
    setServerError('')
    if (Object.keys(errs).length) {
      firstError.current = Object.keys(errs)[0]
      return setErrors(errs)
    }
    setLoading(true)
    const res = await postJson<{ reference: string }>('/api/quotes', body)
    setLoading(false)
    if (!res.ok) {
      setErrors(res.fieldErrors ?? {})
      return setServerError(res.error)
    }
    onSent({ reference: res.data.reference, email: form.email.trim(), pieces: quote.count })
  }

  return (
    <form onSubmit={submit} noValidate aria-labelledby="qf-title" className="self-start bg-linen p-6 sm:p-10 lg:sticky lg:top-28">
      <h2 id="qf-title" className="font-display text-[1.75rem]">
        Gửi yêu cầu báo giá
      </h2>
      <p className="mt-2 text-[14px] text-muted">Giá, thời gian đóng và giao tận cửa. Không ràng buộc.</p>
      <div className="mt-8 grid gap-7">
        <TextField id="q-name" label="Họ và tên" autoComplete="name" value={form.name} onChange={(e) => set('name', e.target.value)} error={errors.name} />
        <TextField id="q-email" label="Email" type="email" autoComplete="email" value={form.email} onChange={(e) => set('email', e.target.value)} error={errors.email} />
        <div className="grid gap-7 sm:grid-cols-2">
          <TextField id="q-phone" label="Số điện thoại" type="tel" optional autoComplete="tel" value={form.phone} onChange={(e) => set('phone', e.target.value)} error={errors.phone} />
          <TextField id="q-postcode" label="Mã bưu chính / quận giao" autoComplete="postal-code" value={form.postcode} onChange={(e) => set('postcode', e.target.value)} error={errors.postcode} />
        </div>
        <SelectField id="q-timeline" label="Khi nào bạn cần hàng?" options={QUOTE.timelines} placeholder="Chọn một" value={form.timeline} onChange={(e) => set('timeline', e.target.value)} error={errors.timeline} />
        <TextArea id="q-notes" label="Ghi chú" optional rows={3} value={form.notes} onChange={(e) => set('notes', e.target.value)} error={errors.notes} />
      </div>
      {(serverError || errors.items) && (
        <p role="alert" className="mt-6 border-l-2 border-danger pl-4 text-[14px] text-danger">
          {errors.items ?? serverError}
        </p>
      )}
      <Button type="submit" loading={loading} className="mt-8 w-full" icon>
        Gửi yêu cầu
      </Button>
    </form>
  )
}

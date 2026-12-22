import { ArrowLeft, Lock, ShoppingBasket } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router'

import { Button, ButtonLink } from '../components/Button'
import { LineThumb, SummaryRows } from '../components/Cart'
import { Field, FormMessage, Input, Select } from '../components/Field'
import { Card, EmptyState, Segmented, Steps } from '../components/Primitives'
import { DEALERS } from '../data'
import { postJson } from '../lib/api'
import { money } from '../lib/format'
import { useStore, type Order } from '../lib/store'
import { useDocumentTitle } from '../lib/useDocumentTitle'
import { COUNTRIES, PAYMENT_METHODS, validateAddress, validateCard, type FieldErrors, type PaymentMethod } from '../shared/validation'

const STEPS = ['Thông tin', 'Giao nhận', 'Thanh toán']

type Details = { name: string; email: string; phone: string; address: string; city: string; postcode: string; country: string }

export function Checkout() {
  useDocumentTitle('Thanh toán & Đặt cọc')
  const { summary, cart, clear, addOrder } = useStore()
  const navigate = useNavigate()
  const [step, setStep] = useState(0)
  const [details, setDetails] = useState<Details>({ name: '', email: '', phone: '', address: '', city: '', postcode: '', country: 'TP. Hồ Chí Minh' })
  const [dealer, setDealer] = useState('')
  const [method, setMethod] = useState<PaymentMethod>('card')
  const [card, setCard] = useState({ number: '', expiry: '', cvc: '', holder: '' })
  const [errors, setErrors] = useState<FieldErrors>({})
  const [formError, setFormError] = useState<string>()
  const [busy, setBusy] = useState(false)

  if (summary.lines.length === 0)
    return (
      <div className="container-page pt-10">
        <EmptyState icon={ShoppingBasket} title="Chưa có sản phẩm để thanh toán" body="Giỏ hàng đang trống. Vui lòng chọn một mẫu xe hoặc phụ kiện trước." action={<ButtonLink to="/models">Xem dòng xe</ButtonLink>} />
      </div>
    )

  const hasBike = summary.bikeCount > 0
  const set = (k: keyof Details) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => setDetails((d) => ({ ...d, [k]: e.target.value }))

  function focusFirstError(errs: FieldErrors) {
    const first = Object.keys(errs)[0]
    if (first) window.setTimeout(() => document.querySelector<HTMLElement>(`[name="${first}"]`)?.focus(), 0)
  }

  function next(e: FormEvent) {
    e.preventDefault()
    setFormError(undefined)
    let errs: FieldErrors = {}
    if (step === 0) errs = validateAddress(details)
    if (step === 1 && hasBike && !dealer) errs = { dealer: 'Vui lòng chọn showroom Honda DreamWing bàn giao xe.' }
    setErrors(errs)
    if (Object.keys(errs).length) return focusFirstError(errs)
    setStep((s) => s + 1)
  }

  async function place(e: FormEvent) {
    e.preventDefault()
    setFormError(undefined)
    const errs = method === 'card' ? validateCard(card) : {}
    setErrors(errs)
    if (Object.keys(errs).length) return focusFirstError(errs)
    setBusy(true)
    const digits = card.number.replace(/\D/g, '')
    const res = await postJson<{ id: string; totals: Order['totals'] }>('/api/orders', {
      lines: cart,
      customer: details,
      dealer: hasBike ? dealer : undefined,
      payment: { method, last4: method === 'card' ? digits.slice(-4) : undefined },
    })
    setBusy(false)
    if (!res.ok) {
      setFormError(res.error)
      if (res.fieldErrors) setErrors(res.fieldErrors)
      return
    }
    const order: Order = {
      id: res.data.id,
      createdAt: new Date().toISOString(),
      lines: cart,
      names: summary.lines.map((p) => ({ name: p.name, detail: p.detail, qty: p.line.qty, total: p.total, kind: p.line.kind, slug: p.line.slug, paint: p.line.kind === 'bike' ? p.line.paint : undefined })),
      totals: res.data.totals,
      customer: { name: details.name, email: details.email, city: details.city },
      delivery: hasBike ? (DEALERS.find((d) => d.id === dealer)?.name ?? dealer) : `Giao tới ${details.city}, ${details.country}`,
      payment: method === 'card' ? `Thẻ đuôi ${digits.slice(-4)}` : PAYMENT_METHODS.find((m) => m.value === method)!.label,
      status: 'Đã xác nhận',
    }
    addOrder(order)
    clear()
    navigate(`/orders/${order.id}`, { replace: true })
  }

  return (
    <div className="container-page pt-4">
      <div className="mb-8 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
        <h1 className="font-display text-[clamp(2.4rem,1.6rem+2.6vw,4rem)]">Thanh toán</h1>
        <Steps steps={STEPS} current={step} />
      </div>
      <div className="grid grid-cols-[minmax(0,1fr)] items-start gap-[6px] lg:grid-cols-[1.6fr_1fr]">
        <Card className="p-6 md:p-8">
          {step === 0 && (
            <form onSubmit={next} noValidate className="grid gap-5 md:grid-cols-2">
              <h2 className="text-xl font-semibold tracking-tight md:col-span-2">Thông tin liên hệ</h2>
              <Field label="Họ và tên" error={errors.name}>
                {(p) => <Input {...p} name="name" autoComplete="name" placeholder="Nguyễn Văn Minh" value={details.name} onChange={set('name')} />}
              </Field>
              <Field label="Email" error={errors.email}>
                {(p) => <Input {...p} name="email" type="email" autoComplete="email" placeholder="ban@email.vn" value={details.email} onChange={set('email')} />}
              </Field>
              <Field label="Số điện thoại" error={errors.phone} hint="Dùng để cập nhật tiến độ giao hàng hoặc lịch nhận xe tại DreamWing.">
                {(p) => <Input {...p} name="phone" type="tel" autoComplete="tel" placeholder="0903 123 456" value={details.phone} onChange={set('phone')} />}
              </Field>
              <Field label="Tỉnh / Thành phố" error={errors.country}>
                {(p) => (
                  <Select {...p} name="country" value={details.country} onChange={set('country')}>
                    {COUNTRIES.map((c) => (
                      <option key={c}>{c}</option>
                    ))}
                  </Select>
                )}
              </Field>
              <Field label="Số nhà, tên đường, phường/xã" error={errors.address} className="md:col-span-2">
                {(p) => <Input {...p} name="address" autoComplete="street-address" placeholder="165 Pasteur, P. Võ Thị Sáu" value={details.address} onChange={set('address')} />}
              </Field>
              <Field label="Quận / Huyện" error={errors.city}>
                {(p) => <Input {...p} name="city" autoComplete="address-level2" placeholder="Quận 3" value={details.city} onChange={set('city')} />}
              </Field>
              <Field label="Mã bưu chính" error={errors.postcode}>
                {(p) => <Input {...p} name="postcode" autoComplete="postal-code" placeholder="700000" value={details.postcode} onChange={set('postcode')} />}
              </Field>
              <div className="flex justify-end md:col-span-2">
                <Button type="submit" size="lg">
                  Tiếp tục sang giao nhận
                </Button>
              </div>
            </form>
          )}

          {step === 1 && (
            <form onSubmit={next} noValidate className="flex flex-col gap-6">
              <h2 className="text-xl font-semibold tracking-tight">Phương thức giao nhận</h2>
              {hasBike && (
                <Field label="Showroom bàn giao xe" error={errors.dealer} hint="Xe được kiểm tra PDI, lắp gói phụ kiện và hỗ trợ đăng ký biển số tại showroom bạn chọn.">
                  {(p) => (
                    <Select {...p} name="dealer" value={dealer} onChange={(e) => setDealer(e.target.value)}>
                      <option value="">Chọn showroom Honda DreamWing</option>
                      {DEALERS.map((d) => (
                        <option key={d.id} value={d.id}>
                          {d.name} — {d.address}
                        </option>
                      ))}
                    </Select>
                  )}
                </Field>
              )}
              {summary.gearSubtotal > 0 && (
                <div className="rounded-[var(--radius-sm)] bg-canvas p-5">
                  <p className="font-medium">Phụ kiện &amp; đồ bảo hộ</p>
                  <p className="text-muted">
                    {hasBike
                      ? 'Phụ kiện sẽ được chuẩn bị sẵn cùng xe tại showroom Honda DreamWing.'
                      : `Giao nhanh tới ${details.address}, ${details.city}, ${details.country} trong 2–4 ngày làm việc. Phí giao hàng: ${summary.shipping ? money(summary.shipping) : 'Miễn phí'}.`}
                  </p>
                </div>
              )}
              <div className="flex justify-between gap-3">
                <Button variant="ghost" icon={<ArrowLeft className="size-4" />} onClick={() => setStep(0)}>
                  Quay lại
                </Button>
                <Button type="submit" size="lg">
                  Tiếp tục thanh toán
                </Button>
              </div>
            </form>
          )}

          {step === 2 && (
            <form onSubmit={place} noValidate className="flex flex-col gap-6">
              <h2 className="text-xl font-semibold tracking-tight">Hình thức thanh toán</h2>
              <Segmented label="Phương thức thanh toán" options={PAYMENT_METHODS.map((m) => ({ value: m.value, label: m.label }))} value={method} onChange={setMethod} disabledOptions={hasBike ? [] : ['finance']} />
              {method === 'card' && (
                <div className="grid gap-5 md:grid-cols-2">
                  <FormMessage tone="success">Đây là cổng thanh toán Concept Demo — không trừ tiền thật. Nhập 4242 4242 4242 4242 với ngày hết hạn bất kỳ trong tương lai.</FormMessage>
                  <span className="hidden md:block" />
                  <Field label="Số thẻ" error={errors.number} className="md:col-span-2">
                    {(p) => (
                      <Input
                        {...p}
                        name="number"
                        inputMode="numeric"
                        autoComplete="cc-number"
                        placeholder="4242 4242 4242 4242"
                        value={card.number}
                        onChange={(e) => setCard((c) => ({ ...c, number: e.target.value.replace(/[^\d ]/g, '').slice(0, 23) }))}
                      />
                    )}
                  </Field>
                  <Field label="Ngày hết hạn" error={errors.expiry}>
                    {(p) => <Input {...p} name="expiry" inputMode="numeric" autoComplete="cc-exp" placeholder="MM / YY" value={card.expiry} onChange={(e) => setCard((c) => ({ ...c, expiry: e.target.value.slice(0, 7) }))} />}
                  </Field>
                  <Field label="Mã bảo mật (CVV)" error={errors.cvc}>
                    {(p) => <Input {...p} name="cvc" inputMode="numeric" autoComplete="cc-csc" placeholder="123" value={card.cvc} onChange={(e) => setCard((c) => ({ ...c, cvc: e.target.value.replace(/\D/g, '').slice(0, 4) }))} />}
                  </Field>
                  <Field label="Tên chủ thẻ" error={errors.holder} className="md:col-span-2">
                    {(p) => <Input {...p} name="holder" autoComplete="cc-name" placeholder="NGUYEN VAN MINH" value={card.holder} onChange={(e) => setCard((c) => ({ ...c, holder: e.target.value }))} />}
                  </Field>
                </div>
              )}
              {method === 'finance' && <p className="rounded-[var(--radius-sm)] bg-canvas p-5 text-muted">Tư vấn tài chính tại Honda DreamWing sẽ gửi bảng tính chi tiết hồ sơ vay ngân hàng (trả trước 20–50%, kỳ hạn 12–48 tháng, lãi suất tham khảo ~9,5%/năm) trong 1 ngày làm việc.</p>}
              {method === 'dealer' && <p className="rounded-[var(--radius-sm)] bg-canvas p-5 text-muted">Thanh toán trực tiếp bằng tiền mặt hoặc chuyển khoản tại showroom khi {hasBike ? 'bàn giao xe' : 'nhận hàng'}. Đơn giữ chỗ có hiệu lực 7 ngày.</p>}
              {formError && <FormMessage tone="error">{formError}</FormMessage>}
              <div className="flex justify-between gap-3">
                <Button variant="ghost" icon={<ArrowLeft className="size-4" />} onClick={() => setStep(1)}>
                  Quay lại
                </Button>
                <Button type="submit" size="lg" loading={busy} icon={<Lock className="size-4" aria-hidden />}>
                  {method === 'card' ? `Thanh toán ${money(summary.dueToday)}` : 'Xác nhận đặt đơn'}
                </Button>
              </div>
            </form>
          )}
        </Card>

        <Card as="aside" className="flex flex-col gap-5 p-6 md:p-8 lg:sticky lg:top-6" aria-label="Tóm tắt đơn hàng">
          <h2 className="text-xl font-semibold tracking-tight">Tóm tắt đơn hàng</h2>
          <ul className="flex flex-col gap-4">
            {summary.lines.map((p) => (
              <li key={p.line.key} className="flex items-center gap-3">
                <span className="flex size-16 shrink-0 items-center justify-center rounded-[var(--radius-sm)] bg-canvas">
                  <LineThumb line={p.line} className="w-[88%]" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate font-medium">
                    {p.name} {p.line.qty > 1 && <span className="text-muted">× {p.line.qty}</span>}
                  </span>
                  <span className="block truncate text-sm text-muted">{p.detail}</span>
                </span>
                <span className="tabular">{money(p.total)}</span>
              </li>
            ))}
          </ul>
          <SummaryRows summary={summary} />
        </Card>
      </div>
    </div>
  )
}

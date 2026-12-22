import { Banknote, Bike, CreditCard, Lock, ShoppingBag, Store, TicketPercent, Wallet, X } from 'lucide-react'
import { useMemo, useState, type FormEvent, type ReactNode } from 'react'
import { useNavigate } from 'react-router'

import { Button, ButtonLink } from '../components/Button'
import { EmptyState, Row } from '../components/Display'
import { ChoiceGroup, Field, FormMessage, Input, Select, Textarea } from '../components/Form'
import { CartLineRow, FreeDeliveryMeter, PageHeader } from '../components/Layout'
import { BRANCHES, PROMO_CODES, SITE } from '../data'
import { postJson, useDocumentTitle } from '../lib/hooks'
import { describeOptions, useStore, type Order } from '../lib/store'
import { money, quote, type Method, type Quote } from '../shared/pricing'
import { SLOTS, TIPS, validateCard, validateOrder, type FieldErrors, type Payment } from '../shared/validation'

const DETAILS_KEY = 'plt-details'

interface Details {
  name: string
  email: string
  phone: string
  street: string
  district: string
  city: string
  branchId: string
  instructions: string
}

function loadDetails(): Details {
  const empty: Details = {
    name: '',
    email: '',
    phone: '',
    street: '',
    district: 'Quận 3',
    city: 'TP. Hồ Chí Minh',
    branchId: BRANCHES[0].id,
    instructions: '',
  }
  try {
    return { ...empty, ...(JSON.parse(localStorage.getItem(DETAILS_KEY) ?? '{}') as Partial<Details>) }
  } catch {
    return empty
  }
}

function Section({ n, title, children }: { n: number; title: string; children: ReactNode }) {
  return (
    <section className="rounded-[var(--radius-lg)] border p-6 md:p-8" aria-labelledby={`step-${n}`}>
      <h2 id={`step-${n}`} className="mb-5 flex items-center gap-3 text-[20px] font-semibold">
        <span className="round flex size-8 items-center justify-center rounded-full bg-forest text-[14px] text-white">{n}</span>
        {title}
      </h2>
      {children}
    </section>
  )
}

const slotLabel = (s: string) => (s === 'asap' ? 'Giao ngay khi bếp làm xong (25–35 phút)' : `Hôm nay lúc ${s}`)

export function Checkout() {
  useDocumentTitle('Thanh toán')
  const { items, subtotal, clear, addOrder } = useStore()
  const navigate = useNavigate()
  const [method, setMethod] = useState<Method>('delivery')
  const [d, setD] = useState<Details>(loadDetails)
  const [slot, setSlot] = useState<string>('asap')
  const [payment, setPayment] = useState<Payment>('cash')
  const [card, setCard] = useState({ cardNumber: '', cardExpiry: '', cardCvc: '' })
  const [tip, setTip] = useState<number>(0)
  const [promoInput, setPromoInput] = useState('')
  const [promo, setPromo] = useState<string>()
  const [promoState, setPromoState] = useState<{ loading?: boolean; error?: string }>({})
  const [errors, setErrors] = useState<FieldErrors>({})
  const [formError, setFormError] = useState<string>()
  const [submitting, setSubmitting] = useState(false)

  const lines = useMemo(() => items.map((i) => ({ slug: i.slug, size: i.size, extras: i.extras, quantity: i.quantity })), [items])
  const q: Quote = quote(lines, method, promo, method === 'delivery' ? tip : 0)
  const promoLapsed = promo && q.promoError
  const selectedBranch = BRANCHES.find((b) => b.id === d.branchId) ?? BRANCHES[0]

  const set = (k: keyof Details) => (e: { target: { value: string } }) => setD((prev) => ({ ...prev, [k]: e.target.value }))

  const applyPromo = async (e?: { preventDefault(): void }, overrideCode?: string) => {
    e?.preventDefault()
    const raw = (overrideCode ?? promoInput).trim()
    if (!raw) return setPromoState({ error: 'Nhập mã ưu đãi (ví dụ: COMTRUA15).' })
    setPromoState({ loading: true })
    const res = await postJson<{ code: string }>('/api/promo', { code: raw, lines, method })
    if (res.ok) {
      setPromo(res.data.code)
      setPromoInput('')
      setPromoState({})
    } else setPromoState({ error: res.fieldErrors?.code ?? res.fieldErrors?.lines ?? res.error })
  }

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    setFormError(undefined)
    const body = { ...d, method, slot, payment, tip: method === 'delivery' ? tip : 0, lines, promo: promoLapsed ? undefined : promo }
    const local = { ...validateOrder(body), ...(payment === 'card' ? validateCard(card) : {}) }
    if (Object.keys(local).length) {
      setErrors(local)
      setFormError('Vui lòng kiểm tra lại các mục được đánh dấu bên trên.')
      window.setTimeout(() => document.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus(), 30)
      return
    }
    setErrors({})
    setSubmitting(true)
    const res = await postJson<{ reference: string; quote: Order['quote'] }>('/api/orders', body)
    setSubmitting(false)
    if (!res.ok) {
      setErrors(res.fieldErrors ?? {})
      setFormError(res.error)
      return
    }
    try {
      localStorage.setItem(DETAILS_KEY, JSON.stringify(d))
    } catch {
      /* không lưu được storage */
    }
    addOrder({
      reference: res.data.reference,
      createdAt: Date.now(),
      method,
      name: d.name.trim(),
      phone: d.phone.trim(),
      address: method === 'delivery' ? `${d.street.trim()}, ${d.district.trim()}, ${d.city.trim()}` : selectedBranch.address,
      slot,
      payment,
      lines: items.map((i) => ({ slug: i.slug, name: i.dish.name, quantity: i.quantity, unit: i.unit, options: describeOptions(i.dish, i.size, i.extras) })),
      quote: res.data.quote,
    })
    clear()
    navigate(`/orders/${res.data.reference}?placed=1`)
  }

  if (!items.length)
    return (
      <>
        <PageHeader title="Thanh toán" />
        <div className="container-page py-16">
          <EmptyState
            icon={<ShoppingBag aria-hidden />}
            title="Giỏ hàng chưa có món nào"
            body="Chọn vài phần cơm sườn, đùi gà hoặc combo nóng hổi rồi quay lại đây để hoàn tất đặt món."
            action={
              <ButtonLink to="/menu" variant="leaf">
                Xem thực đơn
              </ButtonLink>
            }
          />
        </div>
      </>
    )

  return (
    <>
      <PageHeader title="Hoàn tất đặt món" body="Bản Concept Demo: hệ thống đối soát giá VNĐ và mô phỏng theo dõi giao hàng trực tiếp, không phát sinh thu tiền thật." />
      <form onSubmit={submit} noValidate className="container-page grid gap-8 py-12 lg:grid-cols-[1.5fr_1fr] lg:gap-10 lg:py-16">
        <div className="flex flex-col gap-6">
          <Section n={1} title="Hình thức nhận món">
            <ChoiceGroup
              legend="Bạn muốn giao tận nơi hay đến lấy tại quán?"
              hideLegend
              value={method}
              onChange={setMethod}
              error={errors.method}
              options={[
                { value: 'delivery', label: 'Giao tận nơi', detail: `${SITE.deliveryMinutes[0]}–${SITE.deliveryMinutes[1]} phút`, icon: <Bike aria-hidden /> },
                { value: 'pickup', label: 'Đặt trước, ghé lấy', detail: `Sẵn sàng sau ${SITE.pickupMinutes[0]}–${SITE.pickupMinutes[1]} phút`, icon: <Store aria-hidden /> },
              ]}
            />
          </Section>

          <Section n={2} title="Thông tin người nhận">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Họ và tên" error={errors.name} className="sm:col-span-2">
                <Input autoComplete="name" placeholder="Nguyễn Minh Quân" value={d.name} onChange={set('name')} />
              </Field>
              <Field label="Email nhận biên nhận" error={errors.email}>
                <Input type="email" autoComplete="email" placeholder="minhquan@email.vn" value={d.email} onChange={set('email')} />
              </Field>
              <Field label="Số điện thoại" error={errors.phone} hint="Dùng để tài xế hoặc chi nhánh liên hệ khi giao.">
                <Input type="tel" autoComplete="tel" placeholder="0909 123 456" value={d.phone} onChange={set('phone')} />
              </Field>
            </div>
          </Section>

          {method === 'delivery' ? (
            <Section n={3} title="Địa chỉ giao hàng TP.HCM">
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Số nhà, tên đường, toà nhà" error={errors.street} className="sm:col-span-2">
                  <Input autoComplete="street-address" placeholder="Ví dụ: 538 Nguyễn Thị Minh Khai, Tầng 4" value={d.street} onChange={set('street')} />
                </Field>
                <Field label="Quận / Huyện" error={errors.district}>
                  <Input value={d.district} onChange={set('district')} placeholder="Quận 3, Phú Nhuận..." />
                </Field>
                <Field label="Thành phố" error={errors.city}>
                  <Input autoComplete="address-level2" value={d.city} onChange={set('city')} />
                </Field>
                <Field label="Ghi chú cho tài xế" optional error={errors.instructions} className="sm:col-span-2">
                  <Textarea rows={2} className="min-h-20" value={d.instructions} onChange={set('instructions')} placeholder="Gửi bảo vệ sảnh, gọi trước 5 phút, lấy thêm đũa muỗng..." />
                </Field>
              </div>
            </Section>
          ) : (
            <Section n={3} title="Chọn chi nhánh Phúc Lộc Thọ gần bạn">
              <Field label="Chi nhánh nhận món">
                <Select value={d.branchId} onChange={set('branchId')}>
                  {BRANCHES.map((b) => (
                    <option key={b.id} value={b.id}>
                      {b.district} — {b.address}
                    </option>
                  ))}
                </Select>
              </Field>
              <p className="mt-3 text-[14px] text-muted">
                Giờ mở cửa: {selectedBranch.hours}. Đọc mã đơn hàng tại quầy ưu tiên để nhận cơm ngay không phải chờ.
              </p>
            </Section>
          )}

          <Section n={4} title="Thời gian nhận món">
            <Field label="Khung giờ" error={errors.slot}>
              <Select value={slot} onChange={(e) => setSlot(e.target.value)}>
                {SLOTS.map((s) => (
                  <option key={s} value={s}>
                    {slotLabel(s)}
                  </option>
                ))}
              </Select>
            </Field>
          </Section>

          <Section n={5} title="Phương thức thanh toán">
            <ChoiceGroup
              legend="Chọn cách thanh toán"
              hideLegend
              value={payment}
              onChange={setPayment}
              columns={3}
              error={errors.payment}
              options={[
                { value: 'cash', label: method === 'delivery' ? 'Tiền mặt (COD)' : 'Tại quầy', icon: <Banknote aria-hidden /> },
                { value: 'wallet', label: 'Ví điện tử', detail: 'MoMo / ZaloPay / VNPay', icon: <Wallet aria-hidden /> },
                { value: 'card', label: 'Thẻ (Demo)', icon: <CreditCard aria-hidden /> },
              ]}
            />
            {payment === 'card' && (
              <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-[2fr_1fr_1fr]">
                <Field label="Số thẻ demo" error={errors.cardNumber} className="col-span-2 sm:col-span-1" hint="Thử nhanh với: 4242 4242 4242 4242">
                  <Input
                    inputMode="numeric"
                    autoComplete="off"
                    value={card.cardNumber}
                    onChange={(e) =>
                      setCard((c) => ({
                        ...c,
                        cardNumber: e.target.value
                          .replace(/\D/g, '')
                          .slice(0, 16)
                          .replace(/(\d{4})(?=\d)/g, '$1 '),
                      }))
                    }
                    placeholder="4242 4242 4242 4242"
                  />
                </Field>
                <Field label="Hết hạn" error={errors.cardExpiry}>
                  <Input
                    inputMode="numeric"
                    autoComplete="off"
                    placeholder="MM/YY"
                    value={card.cardExpiry}
                    onChange={(e) => {
                      const v = e.target.value.replace(/\D/g, '').slice(0, 4)
                      setCard((c) => ({ ...c, cardExpiry: v.length > 2 ? `${v.slice(0, 2)}/${v.slice(2)}` : v }))
                    }}
                  />
                </Field>
                <Field label="CVV" error={errors.cardCvc}>
                  <Input inputMode="numeric" autoComplete="off" value={card.cardCvc} onChange={(e) => setCard((c) => ({ ...c, cardCvc: e.target.value.replace(/\D/g, '').slice(0, 4) }))} />
                </Field>
                <p className="col-span-2 flex items-center gap-2 text-[13px] text-muted sm:col-span-3">
                  <Lock className="size-3.5 shrink-0" aria-hidden />
                  Số thẻ chỉ kiểm tra định dạng tại trình duyệt, không lưu và không thu tiền thật.
                </p>
              </div>
            )}
            {method === 'delivery' && (
              <div className="mt-6">
                <ChoiceGroup
                  legend="Thưởng thêm cho tài xế (100% chuyển trực tiếp cho tài xế)"
                  value={String(tip)}
                  onChange={(v) => setTip(Number(v))}
                  columns={4}
                  size="sm"
                  error={errors.tip}
                  options={TIPS.map((t) => ({ value: String(t), label: t ? money(t) : 'Không thưởng' }))}
                />
              </div>
            )}
          </Section>
        </div>

        <aside className="lg:sticky lg:top-[128px] lg:self-start" aria-label="Tóm tắt đơn hàng">
          <div className="rounded-[var(--radius-lg)] bg-card p-6 md:p-7">
            <h2 className="text-[20px] font-semibold">Đơn hàng của bạn</h2>
            <ul className="mt-2 divide-y divide-line-strong/60">
              {items.map((i) => (
                <CartLineRow key={i.id} item={i} compact />
              ))}
            </ul>
            {method === 'delivery' && (
              <div className="mt-3">
                <FreeDeliveryMeter subtotal={subtotal} />
              </div>
            )}

            <div className="mt-5 border-t border-line-strong/60 pt-5">
              {promo ? (
                <div className="flex items-center justify-between gap-3 rounded-[var(--radius-sm)] bg-white px-4 py-3">
                  <span className="flex items-center gap-2 text-[14px] font-medium">
                    <TicketPercent className="size-4 shrink-0 text-leaf" aria-hidden />
                    <span>
                      {promo}
                      {q.promo && <span className="ml-1.5 font-normal text-muted">· {q.promo.title}</span>}
                    </span>
                  </span>
                  <button type="button" onClick={() => setPromo(undefined)} className="round inline-flex size-10 items-center justify-center rounded-full hover:bg-card" aria-label={`Bỏ mã ${promo}`}>
                    <X className="size-4" aria-hidden />
                  </button>
                </div>
              ) : (
                <div className="flex flex-col gap-2">
                  <label htmlFor="promo" className="text-[14px] font-medium">
                    Mã ưu đãi
                  </label>
                  <div className="flex gap-2">
                    <Input
                      id="promo"
                      value={promoInput}
                      onChange={(e) => setPromoInput(e.target.value.toUpperCase())}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') applyPromo(e)
                      }}
                      placeholder="COMTRUA15"
                      aria-invalid={promoState.error ? true : undefined}
                      aria-describedby={promoState.error ? 'promo-err' : undefined}
                    />
                    <Button variant="outline" onClick={() => applyPromo()} loading={promoState.loading} className="shrink-0">
                      Áp dụng
                    </Button>
                  </div>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {PROMO_CODES.map((p) => (
                      <button
                        key={p.code}
                        type="button"
                        onClick={() => applyPromo(undefined, p.code)}
                        className="rounded-[8px] border border-line-strong bg-white px-2.5 py-1 text-[12px] font-medium text-forest hover:border-leaf hover:bg-lime-soft"
                      >
                        {p.code}
                      </button>
                    ))}
                  </div>
                  {promoState.error && (
                    <p id="promo-err" className="text-[13px] text-tomato-ink">
                      {promoState.error}
                    </p>
                  )}
                </div>
              )}
              {promoLapsed && <p className="mt-2 text-[13px] text-tomato-ink">{q.promoError}</p>}
              {errors.promo && <p className="mt-2 text-[13px] text-tomato-ink">{errors.promo}</p>}
            </div>

            <dl className="mt-5 flex flex-col gap-2.5 border-t border-line-strong/60 pt-5">
              <Row label="Tạm tính" value={money(q.subtotal)} />
              {q.discount > 0 && <Row label="Giảm giá" value={`−${money(q.discount)}`} tone="discount" />}
              {method === 'delivery' && <Row label="Phí giao hàng" value={q.deliveryFee ? money(q.deliveryFee) : 'Miễn phí'} />}
              {q.tip > 0 && <Row label="Thưởng tài xế" value={money(q.tip)} />}
              <Row label="Tổng cộng (đã gồm VAT)" value={money(q.total)} strong className="mt-2 border-t border-line-strong/60 pt-3" />
            </dl>

            <div className="mt-6 flex flex-col gap-3">
              {formError && <FormMessage tone="error">{errors.lines ?? formError}</FormMessage>}
              <Button type="submit" variant="sun" size="lg" loading={submitting} className="w-full">
                Đặt món · {money(q.total)}
              </Button>
            </div>
          </div>
        </aside>
      </form>
    </>
  )
}

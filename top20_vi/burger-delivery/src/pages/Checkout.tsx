import { Lock, ShoppingBag, Tag, Ticket, X } from 'lucide-react'
import { useMemo, useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router'

import { Button, ButtonLink } from '../components/Button'
import { EmptyState, Notice, PageHero } from '../components/Display'
import { ChoiceGroup, SelectField, TextField } from '../components/Form'
import { LineThumb, lineDetail } from '../components/Layout'
import { useToast } from '../components/Overlay'
import { PROMO_CODES, REWARDS, SITE, STORES } from '../data'
import { demoRef, postJson, useDocumentTitle } from '../lib/hooks'
import { useStore } from '../lib/store'
import { evaluatePromo, lineName, lineUnitPrice, money, totals, type Fulfilment, type Totals } from '../shared/pricing'
import { validateOrder, type FieldErrors } from '../shared/validation'

const TIPS = [0, 10000, 20000, 30000]

function timeSlots(fulfilment: Fulfilment, now = new Date()) {
  const slots: { value: string; label: string }[] = [
    { value: 'asap', label: fulfilment === 'delivery' ? 'Giao ngay (khoảng 25 phút)' : 'Lấy ngay (khoảng 12 phút)' },
  ]
  const d = new Date(now)
  d.setMinutes(Math.ceil((d.getMinutes() + 25) / 15) * 15, 0, 0)
  for (let i = 0; i < 8; i++) {
    const hh = String(d.getHours()).padStart(2, '0')
    const mm = String(d.getMinutes()).padStart(2, '0')
    slots.push({ value: `${hh}:${mm}`, label: `${hh}:${mm}` })
    d.setMinutes(d.getMinutes() + 15)
  }
  return slots
}

export function Checkout() {
  useDocumentTitle('Thanh toán')
  const { bag, store, setStoreId, fulfilment, setFulfilment, member, addReward, recordOrder, clearBag, removeLine } = useStore()
  const navigate = useNavigate()
  const toast = useToast()
  const slots = useMemo(() => timeSlots(fulfilment), [fulfilment])
  const [form, setForm] = useState({
    name: member?.name ?? '',
    phone: '',
    email: member?.email ?? '',
    street: '',
    district: '',
    time: 'asap',
    payment: 'card' as 'card' | 'store',
  })
  const [tip, setTip] = useState(10000)
  const [promoInput, setPromoInput] = useState('')
  const [appliedPromo, setAppliedPromo] = useState<string | undefined>(undefined)
  const [promoFeedback, setPromoFeedback] = useState<{ tone: 'success' | 'error'; text: string } | null>(null)
  const [errors, setErrors] = useState<FieldErrors>({})
  const [status, setStatus] = useState<'idle' | 'loading' | 'error'>('idle')
  const [message, setMessage] = useState('')

  const effectiveTip = fulfilment === 'delivery' ? tip : 0
  const t = totals(bag, fulfilment, effectiveTip, appliedPromo)
  const wallet = member?.wallet.filter((w) => !w.used) ?? []
  const hasReward = bag.some((l) => l.kind === 'reward')

  const applyPromoCode = (raw: string) => {
    const clean = raw.trim().toUpperCase()
    setPromoInput(clean)
    if (!clean) {
      setAppliedPromo(undefined)
      setPromoFeedback(null)
      return
    }
    const baseDelivery = fulfilment === 'delivery' && t.subtotal > 0 && t.freeDeliveryLeft > 0 ? SITE.deliveryFee : 0
    const check = evaluatePromo(clean, t.subtotal, baseDelivery, fulfilment)
    if (check.error || !check.promo) {
      setAppliedPromo(undefined)
      setPromoFeedback({ tone: 'error', text: check.error ?? 'Mã giảm giá không hợp lệ.' })
      return
    }
    setAppliedPromo(check.promo.code)
    setPromoFeedback({
      tone: 'success',
      text: check.discount > 0 ? `Đã áp mã ${check.promo.code}: giảm ${money(check.discount)}.` : `Đã áp mã ${check.promo.code} (đơn của bạn đã đạt miễn phí giao hàng).`,
    })
  }

  const removePromo = () => {
    setAppliedPromo(undefined)
    setPromoInput('')
    setPromoFeedback(null)
  }

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    const payload = { ...form, fulfilment, storeId: store?.id ?? '', tip: effectiveTip, promoCode: appliedPromo, lines: bag }
    const local = validateOrder(payload)
    setErrors(local)
    if (Object.keys(local).length) {
      setStatus('error')
      setMessage(local.lines ?? 'Vui lòng kiểm tra lại các mục được đánh dấu.')
      return
    }
    setStatus('loading')
    const res = await postJson<{ reference: string; totals: Totals; readyInMinutes: number; placedAt: string }>('/api/orders', payload)
    if (!res.ok && !res.unavailable) {
      setStatus('error')
      setErrors(res.fieldErrors ?? {})
      setMessage(res.fieldErrors?.lines ?? res.error)
      return
    }
    const orderData = res.ok
      ? res.data
      : {
          reference: demoRef('BNSG'),
          totals: t,
          readyInMinutes: fulfilment === 'delivery' ? 25 : 12,
          placedAt: new Date().toISOString(),
        }
    const order = recordOrder({
      reference: orderData.reference,
      placedAt: orderData.placedAt,
      readyInMinutes: orderData.readyInMinutes,
      fulfilment,
      storeId: store!.id,
      name: form.name.trim(),
      lines: bag,
      totals: orderData.totals,
    })
    clearBag()
    if (order.pointsEarned) toast(`Đã cộng ${order.pointsEarned.toLocaleString('vi-VN')} điểm vào Ví tích điểm`)
    navigate(`/orders/${order.reference}`)
  }

  if (!bag.length)
    return (
      <>
        <PageHero title="Thanh toán" />
        <div className="container-page mt-20 max-w-[640px]">
          <EmptyState icon={<ShoppingBag aria-hidden />} title="Giỏ hàng đang trống" body="Thêm món từ thực đơn hoặc tự phối chiếc burger của riêng bạn trước khi thanh toán." action={<ButtonLink to="/menu">Xem thực đơn</ButtonLink>} />
        </div>
      </>
    )

  return (
    <>
      <PageHero kicker="Chảo gang đã sẵn sàng" title="Thanh toán" />
      <form onSubmit={submit} noValidate className="container-page mt-20 grid gap-8 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:items-start">
        <div className="flex flex-col gap-6">
          {status === 'error' && message && <Notice tone="error">{message}</Notice>}

          <section className="flex flex-col gap-5 rounded-[var(--radius-lg)] border-2 border-bun-2 p-5 sm:p-6" aria-labelledby="how">
            <h2 id="how" className="display text-[30px]">
              Hình thức &amp; địa chỉ nhận
            </h2>
            <ChoiceGroup
              label="Nhận tại quán hay giao tận nơi"
              hideLabel
              tone="white"
              value={fulfilment}
              onChange={(v) => {
                setFulfilment(v)
                if (appliedPromo === 'FREESHIPQ1' && v === 'pickup') removePromo()
              }}
              error={errors.fulfilment}
              options={[
                { value: 'delivery', label: 'Giao nóng tận nơi', note: `${money(SITE.deliveryFee)} · Miễn phí từ ${money(SITE.freeDeliveryOver)}` },
                { value: 'pickup', label: 'Ghé quán lấy', note: 'Sẵn sàng sau khoảng 12 phút' },
              ]}
            />
            <SelectField label="Chi nhánh chế biến" value={store?.id ?? ''} onChange={(e) => setStoreId(e.target.value || null)} error={errors.storeId} hint={store ? `${store.street}, ${store.city}` : undefined}>
              <option value="">Chọn chi nhánh</option>
              {STORES.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name}
                  {s.features.includes('delivery') ? '' : ' (chỉ nhận tại quán)'}
                </option>
              ))}
            </SelectField>
            {fulfilment === 'delivery' && (
              <div className="grid gap-4 sm:grid-cols-[1.6fr_1fr]">
                <TextField label="Số nhà, tên đường" autoComplete="street-address" placeholder="68 Nguyễn Huệ" value={form.street} onChange={(e) => setForm({ ...form, street: e.target.value })} error={errors.street} />
                <TextField label="Phường / Quận" autoComplete="address-level2" placeholder="P. Bến Nghé, Q.1" value={form.district} onChange={(e) => setForm({ ...form, district: e.target.value })} error={errors.district} />
              </div>
            )}
            <SelectField label={fulfilment === 'delivery' ? 'Khung giờ giao' : 'Khung giờ đến lấy'} value={form.time} onChange={(e) => setForm({ ...form, time: e.target.value })} error={errors.time}>
              {slots.map((s) => (
                <option key={s.value} value={s.value}>
                  {s.label}
                </option>
              ))}
            </SelectField>
          </section>

          <section className="flex flex-col gap-4 rounded-[var(--radius-lg)] border-2 border-bun-2 p-5 sm:p-6" aria-labelledby="you">
            <h2 id="you" className="display text-[30px]">
              Thông tin người nhận
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <TextField label="Họ và tên" autoComplete="name" placeholder="Nguyễn Minh Khang" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} error={errors.name} />
              <TextField label="Số điện thoại" type="tel" autoComplete="tel" placeholder="0901 234 567" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} error={errors.phone} hint="Tài xế gọi khi tới nơi" />
              <TextField wrapClass="sm:col-span-2" label="Email nhận biên lai" type="email" autoComplete="email" placeholder="ban@vidu.vn" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} error={errors.email} />
            </div>
          </section>

          <section className="flex flex-col gap-4 rounded-[var(--radius-lg)] border-2 border-bun-2 p-5 sm:p-6" aria-labelledby="pay">
            <h2 id="pay" className="display text-[30px]">
              Thanh toán
            </h2>
            {fulfilment === 'delivery' && (
              <ChoiceGroup label="Gửi thêm tip cho tài xế" columns={4} tone="white" value={String(tip)} onChange={(v) => setTip(Number(v))} error={errors.tip} options={TIPS.map((n) => ({ value: String(n), label: n ? money(n) : 'Không tip' }))} />
            )}
            <ChoiceGroup
              label="Phương thức thanh toán"
              tone="white"
              value={form.payment}
              onChange={(v) => setForm({ ...form, payment: v })}
              error={errors.payment}
              options={[
                { value: 'card', label: 'Thẻ / VietQR Demo', note: 'Không phát sinh trừ tiền thật' },
                { value: 'store', label: fulfilment === 'delivery' ? 'Trả tiền khi nhận món' : 'Thanh toán tại quầy', note: 'Tiền mặt, thẻ hoặc chuyển khoản' },
              ]}
            />
            <p className="flex items-center gap-2 text-[13px] text-muted">
              <Lock className="size-4 shrink-0" aria-hidden />
              Đây là bước thanh toán mô phỏng (Concept Demo). Hệ thống không thu thập thông tin thẻ thật.
            </p>
          </section>
        </div>

        <aside className="flex flex-col gap-5 rounded-[var(--radius-xl)] border-2 border-ink bg-bun p-5 sm:p-6 lg:sticky lg:top-[120px]" aria-labelledby="summary">
          <h2 id="summary" className="display text-[30px]">
            Đơn hàng của bạn
          </h2>
          <ul className="flex flex-col divide-y-2 divide-bun-2">
            {bag.map((l) => (
              <li key={l.key} className="flex items-center gap-3 py-3">
                <LineThumb line={l} />
                <div className="min-w-0 flex-1">
                  <p className="condensed truncate text-[18px]">
                    {l.qty > 1 && `${l.qty} × `}
                    {lineName(l)}
                  </p>
                  <p className="truncate text-[13px] text-muted">{lineDetail(l)}</p>
                </div>
                <span className="condensed shrink-0 text-[18px]">{l.kind === 'reward' ? 'Miễn phí' : money(lineUnitPrice(l) * l.qty)}</span>
                {l.kind === 'reward' && (
                  <button type="button" onClick={() => removeLine(l.key)} className="min-h-10 px-1 text-[13px] font-semibold underline">
                    Bỏ
                  </button>
                )}
              </li>
            ))}
          </ul>

          {/* Ô nhập & bấm nhanh mã giảm giá */}
          <div className="flex flex-col gap-2.5 rounded-[var(--radius-sm)] border-2 border-bun-2 bg-cream p-3.5">
            <label htmlFor="promo-code" className="flex items-center gap-1.5 text-[14px] font-semibold">
              <Tag className="size-4 text-ketchup-ink" aria-hidden />
              Mã giảm giá
            </label>
            <div className="flex gap-2">
              <input
                id="promo-code"
                type="text"
                value={promoInput}
                onChange={(e) => setPromoInput(e.target.value.toUpperCase())}
                placeholder="Nhập SAIGON20 hoặc FREESHIPQ1"
                className="h-10 min-w-0 flex-1 rounded-[var(--radius-sm)] border-2 border-bun-2 bg-white px-3 font-mono text-[14px] uppercase focus:border-ink focus:outline-none"
              />
              {appliedPromo ? (
                <Button variant="outline" size="sm" onClick={removePromo} icon={<X aria-hidden />}>
                  Gỡ
                </Button>
              ) : (
                <Button variant="ink" size="sm" onClick={() => applyPromoCode(promoInput)}>
                  Áp dụng
                </Button>
              )}
            </div>
            <div className="flex flex-wrap gap-1.5">
              {PROMO_CODES.map((p) => (
                <button
                  key={p.code}
                  type="button"
                  onClick={() => applyPromoCode(p.code)}
                  className="inline-flex items-center gap-1 rounded-[8px] border border-dashed border-ink/40 bg-bun px-2.5 py-1 text-[12px] font-semibold transition-colors hover:border-ink hover:bg-bun-2"
                >
                  <span className="font-mono text-ketchup-ink">{p.code}</span>
                  <span className="text-muted">· {p.label}</span>
                </button>
              ))}
            </div>
            {promoFeedback && (
              <p className={promoFeedback.tone === 'error' ? 'text-[13px] font-semibold text-ketchup-ink' : 'text-[13px] font-semibold text-pickle'}>
                {promoFeedback.text}
              </p>
            )}
          </div>

          {member && wallet.length > 0 && !hasReward && (
            <div className="flex flex-col gap-2 rounded-[var(--radius-sm)] bg-cream p-3">
              <p className="text-[14px] font-semibold">Dùng quà từ Ví tích điểm</p>
              <div className="flex flex-wrap gap-2">
                {wallet.map((w) => (
                  <Button key={w.code} variant="outline" size="sm" icon={<Ticket aria-hidden />} onClick={() => addReward(w.code)}>
                    {REWARDS.find((r) => r.id === w.rewardId)?.name}
                  </Button>
                ))}
              </div>
            </div>
          )}

          <dl className="flex flex-col gap-2 border-t-2 border-ink/15 pt-4 text-[15px]">
            <Row label="Tạm tính" value={money(t.subtotal)} />
            {fulfilment === 'delivery' && <Row label="Phí giao nóng" value={t.delivery ? money(t.delivery) : 'Miễn phí'} />}
            {t.discount > 0 && <Row label={`Ưu đãi (${t.promoCode})`} value={`-${money(t.discount)}`} highlight />}
            <Row label="Thuế VAT (8%)" value={money(t.tax)} />
            {fulfilment === 'delivery' && t.tip > 0 && <Row label="Tip tài xế" value={money(t.tip)} />}
            <div className="flex items-baseline justify-between border-t-2 border-ink/15 pt-3">
              <dt className="font-semibold">Tổng thanh toán</dt>
              <dd className="condensed text-[34px] tabular-nums">{money(t.total)}</dd>
            </div>
          </dl>
          <p className="text-[13px] text-muted">
            {member ? (
              `Bạn sẽ tích được ${t.points.toLocaleString('vi-VN')} điểm sau đơn này.`
            ) : (
              <>
                <Link to="/rewards" className="font-semibold text-ink underline">
                  Mở Ví tích điểm
                </Link>{' '}
                để nhận {t.points.toLocaleString('vi-VN')} điểm cho đơn hàng này.
              </>
            )}
          </p>
          <Button type="submit" size="lg" loading={status === 'loading'} className="w-full">
            Đặt món ngay · {money(t.total)}
          </Button>
        </aside>
      </form>
    </>
  )
}

function Row({ label, value, highlight }: { label: string; value: string; highlight?: boolean }) {
  return (
    <div className="flex justify-between">
      <dt className={highlight ? 'font-semibold text-pickle' : 'text-muted'}>{label}</dt>
      <dd className={highlight ? 'font-semibold text-pickle tabular-nums' : 'tabular-nums'}>{value}</dd>
    </div>
  )
}

import { ArrowLeft, Lock } from 'lucide-react'
import { useEffect, useRef, useState, type FormEvent } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router'

import { Button } from '../components/Button'
import { Card } from '../components/Cards'
import { Checkbox, FormError, Input, RadioCard, Select } from '../components/Field'
import { Stepper } from '../components/Stepper'
import { PageSheet, TopSheet } from '../components/TopSheet'
import { COUNTRIES } from '../content'
import { postJson } from '../lib/api'
import { money } from '../lib/format'
import { readJson, removeKey, writeJson } from '../lib/storage'
import { useStore } from '../lib/store'
import { useToast } from '../components/Toast'
import { useDocumentTitle } from '../lib/useDocumentTitle'
import { ADD_ONS, DISTANCES, PROTECT_PERCENT, SIZES, findDistance, parseTime, priceEntry, validatePayment, validateRunner, waveFor, type AddOnId, type DistanceId, type Fields } from '../shared/race'

const DRAFT_KEY = 'hcm.entry-draft.v2'
const STEPS = ['Thông tin VĐV', 'Tiện ích thêm', 'Thanh toán']
const RUNNER_FIELDS = ['distance', 'firstName', 'lastName', 'email', 'dob', 'country', 'predicted', 'size', 'emergencyName', 'emergencyPhone']

type Draft = { distance: DistanceId; firstName: string; lastName: string; email: string; dob: string; country: string; club: string; predicted: string; size: string; emergencyName: string; emergencyPhone: string; addOns: AddOnId[]; donation: number }
const EMPTY: Draft = { distance: 'marathon', firstName: '', lastName: '', email: '', dob: '', country: 'Việt Nam', club: '', predicted: '', size: '', emergencyName: '', emergencyPhone: '', addOns: [], donation: 0 }

export function Checkout() {
  useDocumentTitle('Đăng ký & Thanh toán BIB')
  const [params] = useSearchParams()
  const navigate = useNavigate()
  const toast = useToast()
  const { addEntry } = useStore()
  const [draft, setDraft] = useState<Draft>(() => {
    const saved = readJson<Draft>(DRAFT_KEY, EMPTY)
    const d = findDistance(params.get('distance'))?.id
    const safeSavedDist = findDistance(saved.distance)?.id ?? 'marathon'
    return { ...EMPTY, ...saved, distance: d ?? safeSavedDist }
  })
  const [pay, setPay] = useState({ card: '', expiry: '', cvc: '', name: '', terms: false })
  const [step, setStep] = useState(0)
  const [errors, setErrors] = useState<Fields>({})
  const [formError, setFormError] = useState<string>()
  const [busy, setBusy] = useState(false)
  const heading = useRef<HTMLHeadingElement>(null)

  useEffect(() => writeJson(DRAFT_KEY, draft), [draft])
  useEffect(() => heading.current?.focus(), [step])

  const set = <K extends keyof Draft>(k: K, v: Draft[K]) => {
    setDraft((d) => ({ ...d, [k]: v }))
    setErrors((e) => ({ ...e, [k]: '' }))
  }
  const distance = findDistance(draft.distance) ?? DISTANCES[0]
  const price = priceEntry(distance.id, draft.addOns, draft.donation)
  const wave = waveFor(distance.id, parseTime(draft.predicted))
  const toggleAddOn = (id: AddOnId) => set('addOns', draft.addOns.includes(id) ? draft.addOns.filter((a) => a !== id) : [...draft.addOns, id])

  const next = (e: FormEvent) => {
    e.preventDefault()
    setFormError(undefined)
    if (step === 0) {
      const f = validateRunner(draft)
      setErrors(f)
      if (Object.keys(f).length) {
        setFormError('Vui lòng kiểm tra lại các mục được đánh dấu đỏ.')
        document.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus()
        return
      }
    }
    if (step < 2) return setStep(step + 1)
    void submit()
  }

  const submit = async () => {
    const body = { ...draft, card: pay.card, expiry: pay.expiry, cvc: pay.cvc, terms: pay.terms }
    const f = validatePayment(body)
    setErrors(f)
    if (Object.keys(f).length) {
      setFormError('Vui lòng kiểm tra lại thông tin thanh toán.')
      return
    }
    setBusy(true)
    const res = await postJson<{ ref: string; bib: number; wave: string; start: string; total: number }>('/api/entries', body)
    setBusy(false)
    if (!res.ok) {
      setFormError(res.error)
      if (res.fields) {
        setErrors(res.fields)
        if (Object.keys(res.fields).some((k) => RUNNER_FIELDS.includes(k))) setStep(0)
      }
      return
    }
    addEntry({ ...res.data, distance: draft.distance, firstName: draft.firstName, lastName: draft.lastName, email: draft.email, predicted: draft.predicted, addOns: draft.addOns, createdAt: new Date().toISOString() })
    removeKey(DRAFT_KEY)
    toast(`Đăng ký thành công. Số BIB của bạn là #${res.data.bib}.`)
    navigate(`/enter/confirmation/${res.data.ref}`)
  }

  return (
    <>
      <TopSheet>
        <div className="flex flex-wrap items-center justify-between gap-4 px-1 py-2 sm:px-3">
          <Link to="/enter" className="inline-flex min-h-10 items-center gap-1.5 text-sm font-medium text-iris-ink hover:underline">
            <ArrowLeft aria-hidden className="size-4" /> Tất cả cự ly
          </Link>
          <Stepper steps={STEPS} current={step} onStep={setStep} />
        </div>
      </TopSheet>
      <PageSheet className="p-4 sm:p-8">
        <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
          <form onSubmit={next} noValidate>
            <h1 ref={heading} tabIndex={-1} className="text-[1.6rem] font-semibold focus:outline-none sm:text-[2rem]">
              {step === 0 ? 'Thông tin vận động viên' : step === 1 ? 'Tiện ích thêm & Đóng góp quỹ' : 'Thanh toán BIB (Demo)'}
            </h1>
            <p className="mt-1 text-sm text-muted">Bước {step + 1} / 3 · Bản nháp được tự động lưu trên trình duyệt của bạn.</p>
            <div className="mt-5">
              <FormError>{formError}</FormError>
            </div>

            {step === 0 && (
              <div className="mt-5 space-y-6">
                <fieldset>
                  <legend className="mb-2 text-[0.8125rem] font-medium">Cự ly đăng ký</legend>
                  <div className="grid gap-2 sm:grid-cols-2">
                    {DISTANCES.map((d) => (
                      <RadioCard key={d.id} name="distance" value={d.id} checked={draft.distance === d.id} onChange={(v) => set('distance', v as DistanceId)} title={d.short} meta={`${money(d.price)} · xuất phát ${d.start}`} />
                    ))}
                  </div>
                </fieldset>
                <div className="grid gap-4 sm:grid-cols-2">
                  <Input label="Họ và tên đệm" autoComplete="family-name" placeholder="VD: Nguyễn Minh" value={draft.firstName} onChange={(e) => set('firstName', e.target.value)} error={errors.firstName} />
                  <Input label="Tên" autoComplete="given-name" placeholder="VD: Quân" value={draft.lastName} onChange={(e) => set('lastName', e.target.value)} error={errors.lastName} />
                  <Input label="Email nhận mã QR Race Kit" type="email" autoComplete="email" placeholder="vd: quan.runner@email.vn" value={draft.email} onChange={(e) => set('email', e.target.value)} error={errors.email} hint="Mã số BIB và lịch nhận Race Kit gửi qua email này." />
                  <Input label="Ngày sinh" type="date" autoComplete="bday" value={draft.dob} onChange={(e) => set('dob', e.target.value)} error={errors.dob} hint="Dùng để xếp nhóm tuổi thi đấu hợp lệ." />
                  <Select label="Quốc gia / Vùng lãnh thổ" value={draft.country} onChange={(e) => set('country', e.target.value)} error={errors.country}>
                    <option value="">Chọn quốc gia…</option>
                    {COUNTRIES.map((c) => (
                      <option key={c}>{c}</option>
                    ))}
                  </Select>
                  <Input label="Câu lạc bộ chạy bộ" optional placeholder="VD: Saigon Runners, VietRunners" value={draft.club} onChange={(e) => set('club', e.target.value)} />
                  <Input label="Thành tích dự kiến" optional placeholder="giờ:phút, VD: 3:55" inputMode="numeric" value={draft.predicted} onChange={(e) => set('predicted', e.target.value)} error={errors.predicted} hint={`Tự động xếp ${wave.wave}, xuất phát ${wave.start}.`} />
                  <Select label="Size áo thi đấu" value={draft.size} onChange={(e) => set('size', e.target.value)} error={errors.size}>
                    <option value="">Chọn size áo…</option>
                    {SIZES.map((s) => (
                      <option key={s}>{s}</option>
                    ))}
                  </Select>
                  <Input label="Người liên hệ khẩn cấp" placeholder="Họ tên người thân" value={draft.emergencyName} onChange={(e) => set('emergencyName', e.target.value)} error={errors.emergencyName} />
                  <Input label="Số điện thoại khẩn cấp" type="tel" autoComplete="tel" placeholder="09xx xxx xxx" value={draft.emergencyPhone} onChange={(e) => set('emergencyPhone', e.target.value)} error={errors.emergencyPhone} />
                </div>
              </div>
            )}

            {step === 1 && (
              <div className="mt-5 space-y-6">
                <fieldset className="grid gap-2 sm:grid-cols-2">
                  <legend className="mb-2 text-[0.8125rem] font-medium">Dịch vụ bổ sung</legend>
                  {ADD_ONS.map((a) => {
                    const amount = a.price === 'percent' ? `${PROTECT_PERCENT}% · ${money(Math.round((distance.price * PROTECT_PERCENT) / 100 / 1000) * 1000)}` : money(a.price)
                    return (
                      <div key={a.id} className="rounded-[var(--radius-md)] border border-line bg-white px-4 py-3">
                        <Checkbox checked={draft.addOns.includes(a.id)} onChange={() => toggleAddOn(a.id)}>
                          <span className="block font-medium">
                            {a.name} <span className="font-normal text-muted">· {amount}</span>
                          </span>
                          <span className="block text-[0.8rem] text-muted">{a.detail}</span>
                        </Checkbox>
                      </div>
                    )
                  })}
                </fieldset>
                <fieldset>
                  <legend className="mb-2 text-[0.8125rem] font-medium">Đóng góp Quỹ Bước Chạy Vì Cộng Đồng</legend>
                  <div className="flex flex-wrap gap-2">
                    {[0, 50000, 100000, 200000].map((v) => (
                      <RadioCard key={v} name="donation" value={String(v)} checked={draft.donation === v} onChange={() => set('donation', v)} title={v === 0 ? 'Không đóng góp' : money(v)} className="min-w-28 py-3" />
                    ))}
                  </div>
                  <p className="mt-2 text-[0.8rem] text-muted">100% khoản đóng góp dùng để trao giày chạy và học bổng thể thao cho học sinh vùng ven TP.HCM.</p>
                </fieldset>
              </div>
            )}

            {step === 2 && (
              <div className="mt-5 space-y-4">
                <div className="rounded-[var(--radius-md)] bg-tint-2 px-4 py-3 text-[0.8rem] text-muted">
                  <strong className="text-ink">Cổng thanh toán mô phỏng (Concept Demo).</strong> Không trừ tiền thật và không lưu thẻ. Nhập <span className="font-mono text-ink">4242 4242 4242 4242</span> để duyệt thành công, hoặc <span className="font-mono text-ink">4000 0000 0000 0002</span> để xem thông báo lỗi thẻ.
                </div>
                <Input label="Tên in trên thẻ" autoComplete="cc-name" placeholder="NGUYEN MINH QUAN" value={pay.name} onChange={(e) => setPay((p) => ({ ...p, name: e.target.value }))} />
                <Input label="Số thẻ (Demo)" inputMode="numeric" autoComplete="cc-number" placeholder="4242 4242 4242 4242" value={pay.card} onChange={(e) => (setPay((p) => ({ ...p, card: e.target.value.replace(/[^\d ]/g, '').slice(0, 23) })), setErrors((x) => ({ ...x, card: '' })))} error={errors.card} />
                <div className="grid grid-cols-2 gap-4">
                  <Input label="Hết hạn" placeholder="12/29" autoComplete="cc-exp" value={pay.expiry} onChange={(e) => (setPay((p) => ({ ...p, expiry: e.target.value.slice(0, 7) })), setErrors((x) => ({ ...x, expiry: '' })))} error={errors.expiry} />
                  <Input label="Mã bảo mật (CVC)" inputMode="numeric" autoComplete="cc-csc" placeholder="123" value={pay.cvc} onChange={(e) => (setPay((p) => ({ ...p, cvc: e.target.value.replace(/\D/g, '').slice(0, 4) })), setErrors((x) => ({ ...x, cvc: '' })))} error={errors.cvc} />
                </div>
                <Checkbox checked={pay.terms} onChange={(e) => (setPay((p) => ({ ...p, terms: e.target.checked })), setErrors((x) => ({ ...x, terms: '' })))} error={errors.terms}>
                  Tôi đồng ý với Điều lệ giải và xác nhận đủ sức khỏe tham gia cự ly đã chọn.
                </Checkbox>
              </div>
            )}

            <div className="mt-8 flex flex-wrap items-center gap-3">
              {step > 0 && (
                <Button variant="outline" onClick={() => setStep(step - 1)}>
                  Quay lại
                </Button>
              )}
              <Button type="submit" size="lg" loading={busy} icon={step === 2 && !busy ? <Lock aria-hidden className="size-4" /> : undefined}>
                {step < 2 ? 'Tiếp tục' : busy ? 'Đang xử lý…' : `Thanh toán ${money(price.total)}`}
              </Button>
            </div>
          </form>

          <aside aria-labelledby="summary-h" className="lg:sticky lg:top-6 lg:self-start">
            <Card className="bg-tint-2">
              <h2 id="summary-h" className="font-semibold">Tóm tắt đơn BIB</h2>
              <p className="mt-1 text-[0.8rem] text-muted">
                {distance.name} · {wave.wave}, {wave.start}
              </p>
              <dl className="mt-4 space-y-2 text-[0.85rem]">
                {price.lines.map((l) => (
                  <div key={l.label} className="flex justify-between gap-4">
                    <dt className="text-muted">{l.label}</dt>
                    <dd className="tabular font-medium">{money(l.amount)}</dd>
                  </div>
                ))}
                <div className="flex justify-between gap-4 border-t border-line pt-3 text-[1rem]">
                  <dt className="font-semibold">Tổng cộng</dt>
                  <dd className="tabular font-semibold">{money(price.total)}</dd>
                </div>
              </dl>
            </Card>
          </aside>
        </div>
      </PageSheet>
    </>
  )
}

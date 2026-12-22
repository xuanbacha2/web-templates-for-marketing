import { CalendarCheck, PartyPopper } from 'lucide-react'
import { useState, type FormEvent } from 'react'

import { Button } from '../components/Button'
import { Disclosure, PackageCard } from '../components/Cards'
import { Img, Notice, PageHero, SectionHeading } from '../components/Display'
import { ChoiceGroup, SelectField, TextArea, TextField } from '../components/Form'
import { CATERING_FAQ, CATERING_PACKAGES, STORES } from '../data'
import { demoRef, postJson, useDocumentTitle } from '../lib/hooks'
import { useStore } from '../lib/store'
import { cateringEstimate, money, type Fulfilment } from '../shared/pricing'
import { earliestCateringDate, validateCatering, type FieldErrors } from '../shared/validation'

const CATERING_STORES = STORES.filter((s) => s.features.includes('catering'))

export function CateringPage() {
  useDocumentTitle('Tiệc công ty')
  const { store } = useStore()
  const [packageId, setPackageId] = useState(CATERING_PACKAGES[0].id)
  const [guests, setGuests] = useState(25)
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    date: '',
    storeId: store?.features.includes('catering') ? store.id : CATERING_STORES[0]?.id ?? '',
    fulfilment: 'delivery' as Fulfilment,
    notes: '',
  })
  const [errors, setErrors] = useState<FieldErrors>({})
  const [status, setStatus] = useState<'idle' | 'loading' | 'error'>('idle')
  const [message, setMessage] = useState('')
  const [done, setDone] = useState<{ reference: string; total: number } | null>(null)

  const pkg = CATERING_PACKAGES.find((p) => p.id === packageId)!
  const clamped = Math.min(pkg.maxGuests, Math.max(pkg.minGuests, guests))
  const estimate = cateringEstimate(pkg.perGuest, clamped)

  const choose = (id: string) => {
    setPackageId(id)
    const p = CATERING_PACKAGES.find((x) => x.id === id)!
    setGuests((g) => Math.min(p.maxGuests, Math.max(p.minGuests, g)))
    document.getElementById('quote')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    const payload = { ...form, guests: clamped, packageId }
    const local = validateCatering(payload)
    setErrors(local)
    if (Object.keys(local).length) {
      setStatus('error')
      setMessage('Vui lòng kiểm tra lại các mục được đánh dấu.')
      return
    }
    setStatus('loading')
    const res = await postJson<{ reference: string; estimate: { total: number } }>('/api/catering', payload)
    if (!res.ok && !res.unavailable) {
      setStatus('error')
      setErrors(res.fieldErrors ?? {})
      setMessage(res.error)
      return
    }
    setStatus('idle')
    if (res.ok) setDone({ reference: res.data.reference, total: res.data.estimate.total })
    else setDone({ reference: demoRef('TIEC'), total: estimate.total })
  }

  return (
    <>
      <PageHero
        kicker="Đặt tiệc từ 10 đến 500 khách"
        title="Tiệc công ty"
        body="Tiệc mini burger gọn nhẹ cho team, quầy tự phối giữ nóng ngay tại sảnh văn phòng hoặc hộp trưa dán tên từng nhân sự. Chọn ngày, bếp lo trọn khâu chuẩn bị."
      />
      <div className="container-page mt-20">
        <div className="overflow-hidden rounded-[var(--radius-xl)] border-2 border-ink">
          <Img src="catering" alt="Bàn tiệc gồm mini burger, khoai tây lắc trứng muối, gà miếng giòn và đồ uống" className="aspect-[21/9] w-full object-cover max-sm:aspect-[4/3]" />
        </div>

        <section className="mt-20" aria-labelledby="packages">
          <SectionHeading align="left" kicker="Chọn gói phù hợp" title={<span id="packages">Ba gói tiệc văn phòng</span>} />
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {CATERING_PACKAGES.map((p) => (
              <PackageCard key={p.id} pkg={p} selected={p.id === packageId} onSelect={() => choose(p.id)} />
            ))}
          </div>
        </section>

        <section id="quote" className="mt-20 grid scroll-mt-28 gap-8 lg:grid-cols-[1fr_1.3fr] lg:items-start">
          <div className="on-ink flex flex-col gap-5 rounded-[var(--radius-xl)] bg-ink p-6 text-cream sm:p-8 lg:sticky lg:top-[120px]">
            <h2 className="display text-[42px]">Chi phí dự kiến</h2>
            <div className="flex flex-col gap-3">
              <label htmlFor="guests" className="flex items-baseline justify-between text-[15px] font-semibold">
                Số lượng khách
                <span className="condensed text-[36px] tabular-nums">{clamped}</span>
              </label>
              <input id="guests" type="range" min={pkg.minGuests} max={pkg.maxGuests} step={1} value={clamped} onChange={(e) => setGuests(Number(e.target.value))} className="h-10 w-full accent-[var(--color-ketchup)]" />
              <div className="flex justify-between text-[13px] text-on-ink-muted">
                <span>{pkg.minGuests} khách</span>
                <span>{pkg.maxGuests} khách</span>
              </div>
            </div>
            <dl className="flex flex-col gap-2 border-t border-white/15 pt-4 text-[15px]">
              <div className="flex justify-between gap-4">
                <dt className="text-on-ink-muted">{pkg.name}</dt>
                <dd className="shrink-0 tabular-nums">
                  {clamped} × {money(pkg.perGuest)}
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-on-ink-muted">Giao hàng &amp; bày tiệc</dt>
                <dd>{estimate.delivery ? money(estimate.delivery) : 'Miễn phí'}</dd>
              </div>
              <div className="flex items-baseline justify-between border-t border-white/15 pt-3">
                <dt className="font-semibold">Tổng tạm tính</dt>
                <dd className="condensed text-[36px] tabular-nums" aria-live="polite">
                  {money(estimate.total)}
                </dd>
              </div>
            </dl>
            <p className="text-[13px] text-on-ink-muted">Không cần cọc trước với đơn dưới 5.000.000đ. Hỗ trợ xuất hóa đơn VAT trong ngày.</p>
          </div>

          {done ? (
            <div role="status" className="flex flex-col items-start gap-4 rounded-[var(--radius-xl)] border-2 border-ink bg-bun p-8 shadow-[var(--shadow-hard)]">
              <PartyPopper className="size-12 text-ketchup-ink" aria-hidden />
              <h2 className="display text-[42px]">Đã tiếp nhận yêu cầu</h2>
              <p className="text-[16px]">
                Mã yêu cầu <strong className="font-mono">{done.reference}</strong>. Phụ trách tiệc của Bếp Nướng Sài Gòn sẽ gọi số {form.phone} trong 1 ngày làm việc để chốt gói {pkg.name} cho {clamped} khách, tổng tạm tính {money(done.total)}.
              </p>
              <Button
                variant="outline"
                onClick={() => {
                  setDone(null)
                  setForm({ ...form, date: '', notes: '' })
                }}
              >
                Lên kế hoạch tiệc khác
              </Button>
            </div>
          ) : (
            <form onSubmit={submit} noValidate className="flex flex-col gap-5 rounded-[var(--radius-xl)] border-2 border-ink bg-cream p-6 sm:p-8">
              <div>
                <h2 className="display text-[42px]">Nhận báo giá nhanh</h2>
                <p className="mt-1 text-[15px] text-muted">
                  {pkg.name} · {clamped} khách. Kéo thanh trượt bên trái để đổi số lượng.
                </p>
              </div>
              {status === 'error' && message && <Notice tone="error">{message}</Notice>}
              <div className="grid gap-4 sm:grid-cols-2">
                <TextField label="Người liên hệ" autoComplete="name" placeholder="Trần Hoàng Nam" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} error={errors.name} />
                <TextField label="Tên công ty / nhóm" optional autoComplete="organization" placeholder="Công ty TNHH ABC" value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} error={errors.company} />
                <TextField label="Email" type="email" autoComplete="email" placeholder="nam@congty.vn" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} error={errors.email} />
                <TextField label="Số điện thoại" type="tel" autoComplete="tel" placeholder="0901 234 567" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} error={errors.phone} />
                <TextField label="Ngày tổ chức" type="date" min={earliestCateringDate()} value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} error={errors.date ?? errors.guests} hint="Cách hôm nay tối thiểu 2 ngày" />
                <SelectField label="Chi nhánh phụ trách" value={form.storeId} onChange={(e) => setForm({ ...form, storeId: e.target.value })} error={errors.storeId}>
                  <option value="">Chọn chi nhánh</option>
                  {CATERING_STORES.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name}
                    </option>
                  ))}
                </SelectField>
              </div>
              <ChoiceGroup
                label="Hình thức nhận tiệc"
                value={form.fulfilment}
                onChange={(v) => setForm({ ...form, fulfilment: v })}
                error={errors.fulfilment}
                options={[
                  { value: 'delivery', label: 'Bếp giao & bày tiệc tận nơi', note: 'Miễn phí từ 3.000.000đ' },
                  { value: 'pickup', label: 'Tự ghé chi nhánh nhận', note: 'Đóng hộp sẵn trước 15 phút' },
                ]}
              />
              <TextArea label="Yêu cầu thêm" optional maxLength={500} placeholder="Số suất chay, giờ giao chính xác, thông tin xuất hóa đơn VAT…" value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} error={errors.notes} />
              <Button type="submit" size="lg" loading={status === 'loading'} icon={<CalendarCheck aria-hidden />}>
                Gửi yêu cầu báo giá
              </Button>
            </form>
          )}
        </section>

        <section className="mt-20 max-w-[860px]" aria-labelledby="faq">
          <h2 id="faq" className="display mb-4 text-[clamp(38px,4.8vw,60px)]">
            Câu hỏi thường gặp
          </h2>
          {CATERING_FAQ.map((f) => (
            <Disclosure key={f.q} q={f.q} a={f.a} />
          ))}
        </section>
      </div>
    </>
  )
}

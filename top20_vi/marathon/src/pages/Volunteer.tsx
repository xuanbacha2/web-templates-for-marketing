import { Check, HandHeart } from 'lucide-react'
import { useState, type FormEvent } from 'react'

import { Button } from '../components/Button'
import { Card } from '../components/Cards'
import { Tag } from '../components/Chip'
import { Checkbox, FormError, Input, RadioCard, Select } from '../components/Field'
import { PageHeader, Progress, SectionTitle } from '../components/Layout'
import { useToast } from '../components/Toast'
import { PageSheet, TopSheet } from '../components/TopSheet'
import { IMAGES, VOLUNTEER_PERKS, VOLUNTEER_ROLE_INFO, VOLUNTEER_SHIFT_INFO } from '../content'
import { postJson } from '../lib/api'
import { num } from '../lib/format'
import { useStore } from '../lib/store'
import { useDocumentTitle } from '../lib/useDocumentTitle'
import { SIZES, validateVolunteer, type Fields } from '../shared/race'

const EMPTY = { name: '', email: '', phone: '', role: '', shift: '', size: '', group: '1', adult: false }

export function Volunteer() {
  useDocumentTitle('Tình nguyện viên')
  const { volunteers, addVolunteer, removeVolunteer } = useStore()
  const toast = useToast()
  const [form, setForm] = useState(EMPTY)
  const [errors, setErrors] = useState<Fields>({})
  const [formError, setFormError] = useState<string>()
  const [busy, setBusy] = useState(false)
  const set = <K extends keyof typeof EMPTY>(k: K, v: (typeof EMPTY)[K]) => (setForm((f) => ({ ...f, [k]: v })), setErrors((e) => ({ ...e, [k]: '' })))
  const expoRole = form.role === 'expo'
  const shifts = VOLUNTEER_SHIFT_INFO.filter((s) => (expoRole ? s.id.startsWith('expo') : !s.id.startsWith('expo')))

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    const body = { ...form, group: Number(form.group) }
    const f = validateVolunteer(body)
    setErrors(f)
    if (Object.keys(f).length) {
      setFormError('Vui lòng kiểm tra lại các mục được đánh dấu đỏ.')
      return
    }
    setBusy(true)
    setFormError(undefined)
    const res = await postJson<{ ref: string }>('/api/volunteers', body)
    setBusy(false)
    if (!res.ok) return (setFormError(res.error), res.fields && setErrors(res.fields))
    addVolunteer({ ref: res.data.ref, name: form.name, role: form.role, shift: form.shift, group: Number(form.group), createdAt: new Date().toISOString() })
    toast('Đã ghi nhận đăng ký Tình nguyện viên. Lịch tập huấn sẽ gửi qua email.')
    setForm(EMPTY)
  }

  return (
    <>
      <TopSheet>
        <PageHeader
          eyebrow="Tình nguyện viên"
          title="Gia nhập đội ngũ 2.400 tình nguyện viên"
          image={IMAGES.volunteer}
          alt="Tình nguyện viên trao nước mát cho vận động viên trên đường chạy"
          body="Hơn 15.000 VĐV chạy suốt cung đường Lê Duẩn – Thủ Thiêm nhờ sự tiếp sức từng ly nước mát, từng tấm huy chương của bạn. Đăng ký cá nhân hoặc theo nhóm CLB / doanh nghiệp."
        >
          <ul className="grid grid-cols-1 gap-x-6 gap-y-2 text-[0.85rem] sm:grid-cols-2">
            {VOLUNTEER_PERKS.map((p) => (
              <li key={p} className="flex items-center gap-2">
                <Check aria-hidden className="size-4 shrink-0" strokeWidth={3} /> {p}
              </li>
            ))}
          </ul>
        </PageHeader>
      </TopSheet>

      <PageSheet labelledBy="vol-h" className="p-5 sm:p-8">
        <form onSubmit={submit} noValidate className="grid gap-8 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <SectionTitle id="vol-h" align="left">1. Chọn vị trí hỗ trợ</SectionTitle>
            <fieldset className="mt-5">
              <legend className="sr-only">Vị trí tình nguyện</legend>
              <div className="grid gap-3 sm:grid-cols-2">
                {VOLUNTEER_ROLE_INFO.map((r) => {
                  const left = r.needed - r.filled
                  return (
                    <RadioCard key={r.id} name="role" value={r.id} checked={form.role === r.id} onChange={(v) => (set('role', v), set('shift', ''))} title={r.name} meta={r.body}>
                      <span className="mt-2 flex items-center gap-2">
                        <Progress value={(r.filled / r.needed) * 100} label={`${r.name}: đã đủ ${r.filled} / ${r.needed} người`} className="flex-1" tone={left < 20 ? 'amber' : 'iris'} />
                        <span className="tabular text-[0.75rem] text-muted">Còn thiếu {num(left)}</span>
                      </span>
                    </RadioCard>
                  )
                })}
              </div>
              {errors.role && <p className="mt-2 text-[0.78rem] font-medium text-danger">{errors.role}</p>}
            </fieldset>
          </div>
          <div>
            <h2 className="text-[1.75rem] leading-[1.15] font-semibold sm:text-[2.2rem]">2. Thông tin đăng ký</h2>
            <div className="mt-5 space-y-4">
              <FormError>{formError}</FormError>
              <fieldset>
                <legend className="mb-2 text-[0.8125rem] font-medium">Chọn ca trực</legend>
                <div className="grid gap-2">
                  {shifts.map((s) => (
                    <RadioCard key={s.id} name="shift" value={s.id} checked={form.shift === s.id} onChange={(v) => set('shift', v)} title={s.label} meta={s.time} className="py-3" />
                  ))}
                </div>
                {errors.shift && <p className="mt-2 text-[0.78rem] font-medium text-danger">{errors.shift}</p>}
              </fieldset>
              <Input label="Họ và tên" autoComplete="name" placeholder="VD: Lê Hoàng Nam" value={form.name} onChange={(e) => set('name', e.target.value)} error={errors.name} />
              <Input label="Email" type="email" autoComplete="email" placeholder="ban@email.vn" value={form.email} onChange={(e) => set('email', e.target.value)} error={errors.email} />
              <div className="grid grid-cols-2 gap-3">
                <Input label="Số điện thoại" optional type="tel" autoComplete="tel" placeholder="09xx xxx xxx" value={form.phone} onChange={(e) => set('phone', e.target.value)} error={errors.phone} />
                <Select label="Size áo TNV" value={form.size} onChange={(e) => set('size', e.target.value)} error={errors.size}>
                  <option value="">Chọn size…</option>
                  {SIZES.map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </Select>
              </div>
              <Input label="Số lượng thành viên" type="number" min={1} max={12} value={form.group} onChange={(e) => set('group', e.target.value)} error={errors.group} hint="Đăng ký theo nhóm sinh viên, CLB hoặc công ty? Tối đa 12 người/lần." />
              <Checkbox checked={form.adult} onChange={(e) => set('adult', e.target.checked)} error={errors.adult}>
                Tôi xác nhận từ 16 tuổi trở lên (dưới 18 tuổi có người giám hộ đồng ý)
              </Checkbox>
              <Button type="submit" size="lg" loading={busy} className="w-full" icon={!busy ? <HandHeart aria-hidden className="size-4" /> : undefined}>
                Đăng ký làm Tình nguyện viên
              </Button>
            </div>
          </div>
        </form>
      </PageSheet>

      <PageSheet labelledBy="shifts-h" className="p-5 sm:p-8">
        <h2 id="shifts-h" className="text-[1.4rem] font-semibold">Ca trực bạn đã đăng ký</h2>
        {volunteers.length === 0 ? (
          <p className="mt-2 text-sm text-muted">Các ca trực bạn đăng ký trên trình duyệt này sẽ hiển thị tại đây.</p>
        ) : (
          <ul className="mt-4 grid gap-3 md:grid-cols-2">
            {volunteers.map((v) => {
              const role = VOLUNTEER_ROLE_INFO.find((r) => r.id === v.role)
              const shift = VOLUNTEER_SHIFT_INFO.find((s) => s.id === v.shift)
              return (
                <li key={v.ref}>
                  <Card className="flex items-center justify-between gap-3">
                    <div>
                      <p className="font-semibold">{role?.name}</p>
                      <p className="text-[0.8rem] text-muted">
                        {shift?.label} · {shift?.time} · {v.group > 1 ? `nhóm ${v.group} người` : v.name}
                      </p>
                      <Tag tone="mint" className="mt-2">Đã xác nhận · {v.ref}</Tag>
                    </div>
                    <Button variant="danger" size="sm" onClick={() => (removeVolunteer(v.ref), toast('Đã hủy ca trực.'))} aria-label={`Hủy ca trực ${role?.name}`}>
                      Hủy ca
                    </Button>
                  </Card>
                </li>
              )
            })}
          </ul>
        )}
      </PageSheet>
    </>
  )
}

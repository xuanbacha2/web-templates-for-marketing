import { HeartHandshake, SearchX } from 'lucide-react'
import { useState, type FormEvent } from 'react'

import { Button } from '../components/Button'
import { Card } from '../components/Cards'
import { Tag } from '../components/Chip'
import { FormError, Input, RadioCard, Textarea } from '../components/Field'
import { EmptyState, PageHeader, Progress, SectionTitle, Stat } from '../components/Layout'
import { Modal } from '../components/Overlay'
import { Segmented } from '../components/Segmented'
import { useToast } from '../components/Toast'
import { PageSheet, TopSheet } from '../components/TopSheet'
import { IMAGES } from '../content'
import { postJson } from '../lib/api'
import { formatDate, money, moneyCompact, num } from '../lib/format'
import { useStore } from '../lib/store'
import { useDocumentTitle } from '../lib/useDocumentTitle'
import { CAUSES, CHARITIES, type Cause, type Charity as CharityT } from '../shared/charities'
import { validateCharity, type Fields } from '../shared/race'

export function Charity() {
  useDocumentTitle('Chạy thiện nguyện')
  const [cause, setCause] = useState<Cause | 'all'>('all')
  const [q, setQ] = useState('')
  const [applying, setApplying] = useState<CharityT | null>(null)
  const { charityApps } = useStore()
  const list = CHARITIES.filter((c) => (cause === 'all' || c.cause === cause) && (!q.trim() || `${c.name} ${c.blurb}`.toLowerCase().includes(q.trim().toLowerCase())))
  const raised = CHARITIES.reduce((s, c) => s + c.raised, 0)
  return (
    <>
      <TopSheet>
        <PageHeader
          eyebrow="Chạy thiện nguyện"
          title="Chạy vì cộng đồng Sài Gòn"
          image={IMAGES.charity}
          alt="Nhóm vận động viên thiện nguyện mặc áo đồng phục đập tay cổ vũ nhau"
          body="8 quỹ thiện nguyện đồng hành đang nắm giữ suất BIB đảm bảo cho cự ly Marathon 42,2 km và Bán Marathon 21,1 km. Bạn cam kết gây quỹ — tổ chức sẽ đài thọ toàn bộ lệ phí BIB và bố trí đội cổ vũ riêng dọc đường."
        >
          <div className="grid grid-cols-2 gap-6 rounded-[var(--radius-md)] bg-iris-deep px-5 py-4">
            <div>
              <p className="tabular text-[1.5rem] font-semibold">{moneyCompact(raised)}</p>
              <p className="text-[0.75rem] text-on-iris-muted">đã gây quỹ mùa 2026</p>
            </div>
            <div>
              <p className="tabular text-[1.5rem] font-semibold">{num(CHARITIES.reduce((s, c) => s + c.left, 0))}</p>
              <p className="text-[0.75rem] text-on-iris-muted">suất BIB thiện nguyện 2027 còn lại</p>
            </div>
          </div>
        </PageHeader>
      </TopSheet>

      <PageSheet labelledBy="charities-h" className="p-5 sm:p-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionTitle id="charities-h" align="left">Các quỹ đồng hành</SectionTitle>
          <Input label="Tìm theo tên quỹ hoặc hoạt động" className="w-full sm:w-72" value={q} onChange={(e) => setQ(e.target.value)} placeholder="VD: tim bẩm sinh, rừng ngập mặn" />
        </div>
        <Segmented className="mt-4" size="sm" label="Lĩnh vực" options={CAUSES} value={cause} onChange={setCause} />
        {list.length === 0 ? (
          <EmptyState className="mt-6" icon={<SearchX className="size-5" />} title="Không có quỹ nào khớp tìm kiếm" body="Thử chọn lĩnh vực khác hoặc xóa từ khóa." action={<Button variant="soft" onClick={() => (setQ(''), setCause('all'))}>Xem tất cả các quỹ</Button>} />
        ) : (
          <ul className="mt-6 grid gap-3 md:grid-cols-2 xl:grid-cols-4">
            {list.map((c) => {
              const applied = charityApps.some((a) => a.charity === c.id)
              return (
                <li key={c.id}>
                  <Card as="article" className="flex h-full flex-col">
                    <div className="flex items-center justify-between gap-2">
                      <Tag tone="tint">{CAUSES.find((x) => x.id === c.cause)!.label}</Tag>
                      {c.left === 0 ? <Tag tone="danger">Hết suất</Tag> : c.left < 15 ? <Tag tone="amber">Còn {c.left} suất</Tag> : <Tag tone="mint">Còn {c.left} suất</Tag>}
                    </div>
                    <h3 className="mt-4 text-[1.05rem] font-semibold">{c.name}</h3>
                    <p className="mt-1.5 text-[0.85rem] text-muted">{c.blurb}</p>
                    <div className="mt-4 grid grid-cols-2 gap-3">
                      <Stat value={moneyCompact(c.minPledge)} label="gây quỹ tối thiểu" />
                      <Stat value={moneyCompact(c.raised)} label="đã huy động 2026" />
                    </div>
                    <Progress className="mt-4" value={((c.places - c.left) / c.places) * 100} label={`${c.name}: đã có ${c.places - c.left} / ${c.places} VĐV đăng ký`} tone={c.left === 0 ? 'danger' : 'iris'} />
                    <div className="mt-auto pt-5">
                      <Button className="w-full" variant={applied ? 'soft' : 'primary'} disabled={c.left === 0} onClick={() => setApplying(c)}>
                        {c.left === 0 ? 'Đã hết suất BIB' : applied ? 'Đã nộp · nộp thêm đơn' : 'Đăng ký suất BIB này'}
                        <span className="sr-only"> cùng {c.name}</span>
                      </Button>
                    </div>
                  </Card>
                </li>
              )
            })}
          </ul>
        )}
      </PageSheet>

      <PageSheet labelledBy="apps-h" className="p-5 sm:p-8">
        <h2 id="apps-h" className="text-[1.4rem] font-semibold">Đơn đăng ký của bạn</h2>
        {charityApps.length === 0 ? (
          <p className="mt-2 text-sm text-muted">Các đơn xin suất BIB thiện nguyện gửi từ trình duyệt này sẽ hiện tại đây. Đại diện quỹ phản hồi trong 5 ngày làm việc.</p>
        ) : (
          <ul className="mt-4 grid gap-2 md:grid-cols-2">
            {charityApps.map((a) => (
              <li key={a.ref} className="flex items-center justify-between gap-3 rounded-[var(--radius-md)] border border-line p-4">
                <span>
                  <span className="block font-medium">{CHARITIES.find((c) => c.id === a.charity)?.name}</span>
                  <span className="block text-[0.8rem] text-muted">
                    {a.distance === 'half' ? 'Bán Marathon 21,1 km' : 'Marathon 42,2 km'} · cam kết {money(a.pledge)} · gửi ngày {formatDate(a.createdAt)}
                  </span>
                </span>
                <Tag tone="amber">Đang xét duyệt</Tag>
              </li>
            ))}
          </ul>
        )}
      </PageSheet>

      <Modal open={!!applying} onClose={() => setApplying(null)} title={applying ? `Đồng hành cùng ${applying.name}` : ''} description={applying ? `Mức cam kết tối thiểu ${money(applying.minPledge)}. Quỹ đài thọ lệ phí BIB chính thức.` : undefined}>
        {applying && <ApplyForm charity={applying} onDone={() => setApplying(null)} />}
      </Modal>
    </>
  )
}

function ApplyForm({ charity, onDone }: { charity: CharityT; onDone: () => void }) {
  const { addCharityApp } = useStore()
  const toast = useToast()
  const [form, setForm] = useState({ name: '', email: '', distance: 'marathon', pledge: String(charity.minPledge), story: '' })
  const [errors, setErrors] = useState<Fields>({})
  const [formError, setFormError] = useState<string>()
  const [busy, setBusy] = useState(false)
  const set = (k: keyof typeof form, v: string) => (setForm((f) => ({ ...f, [k]: v })), setErrors((e) => ({ ...e, [k]: '' })))
  const submit = async (e: FormEvent) => {
    e.preventDefault()
    const body = { ...form, charity: charity.id, pledge: Number(form.pledge) }
    const f = validateCharity(body, charity.minPledge)
    setErrors(f)
    if (Object.keys(f).length) return setFormError('Vui lòng kiểm tra lại các mục được đánh dấu đỏ.')
    setBusy(true)
    setFormError(undefined)
    const res = await postJson<{ ref: string }>('/api/charity-applications', body)
    setBusy(false)
    if (!res.ok) return (setFormError(res.error), res.fields && setErrors(res.fields))
    addCharityApp({ ref: res.data.ref, charity: charity.id, distance: form.distance as 'marathon' | 'half', pledge: Number(form.pledge), name: form.name, createdAt: new Date().toISOString() })
    toast(`Đã gửi đơn đăng ký tới ${charity.name}.`)
    onDone()
  }
  return (
    <form onSubmit={submit} noValidate className="space-y-4">
      <FormError>{formError}</FormError>
      <div className="grid gap-4 sm:grid-cols-2">
        <Input label="Họ và tên" autoComplete="name" placeholder="VD: Trần Thị Thu Hà" value={form.name} onChange={(e) => set('name', e.target.value)} error={errors.name} data-autofocus />
        <Input label="Email liên hệ" type="email" autoComplete="email" placeholder="ban@email.vn" value={form.email} onChange={(e) => set('email', e.target.value)} error={errors.email} />
      </div>
      <fieldset>
        <legend className="mb-2 text-[0.8125rem] font-medium">Cự ly đăng ký</legend>
        <div className="grid grid-cols-2 gap-2">
          <RadioCard name="cd" value="marathon" checked={form.distance === 'marathon'} onChange={(v) => set('distance', v)} title="Marathon 42,2 km" />
          <RadioCard name="cd" value="half" checked={form.distance === 'half'} onChange={(v) => set('distance', v)} title="Bán Marathon 21,1 km" />
        </div>
      </fieldset>
      <Input label="Mức cam kết gây quỹ (VNĐ)" type="number" min={charity.minPledge} step={500000} value={form.pledge} onChange={(e) => set('pledge', e.target.value)} error={errors.pledge} />
      <Textarea label="Lý do bạn muốn chạy gây quỹ cho tổ chức này?" value={form.story} onChange={(e) => set('story', e.target.value)} error={errors.story} hint="Chia sẻ ngắn gọn kế hoạch lan tỏa và gây quỹ của bạn (tối thiểu 20 ký tự)." />
      <div className="flex justify-end gap-2 pt-2">
        <Button variant="outline" onClick={onDone}>
          Hủy
        </Button>
        <Button type="submit" loading={busy} icon={!busy ? <HeartHandshake aria-hidden className="size-4" /> : undefined}>
          Gửi đơn đăng ký
        </Button>
      </div>
    </form>
  )
}

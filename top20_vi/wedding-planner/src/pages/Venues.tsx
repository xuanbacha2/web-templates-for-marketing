import { Heart, MapPin, Users } from 'lucide-react'
import { useState, type FormEvent } from 'react'

import { Badge } from '../components/Badge'
import { Button, IconButton } from '../components/Button'
import { Chip } from '../components/Chip'
import { EmptyState } from '../components/EmptyState'
import { Field, Input, Select } from '../components/Field'
import { Modal } from '../components/Modal'
import { PageHero } from '../components/PageHero'
import { Photo } from '../components/Photo'
import { useToast } from '../components/Toast'
import { CAPACITY_OPTIONS, VENUE_REGIONS, VENUES, WEDDING_STYLES, type Venue } from '../data'
import { postJson } from '../lib/api'
import { cx } from '../lib/cx'
import { useLocalState } from '../lib/store'
import { useDocumentTitle } from '../lib/useDocumentTitle'
import { validateViewing, type FieldErrors } from '../shared/validation'

const PRICE = ['', '₫', '₫₫', '₫₫₫']

const matchesCapacity = (v: Venue, cap: number) => v.capacity >= cap

function ViewingForm({ venue, onDone }: { venue: Venue; onDone: (ref: string) => void }) {
  const [form, setForm] = useState({ name: '', email: '', guests: '' })
  const [errors, setErrors] = useState<FieldErrors>({})
  const [busy, setBusy] = useState(false)
  const [formError, setFormError] = useState<string>()
  const submit = async (e: FormEvent) => {
    e.preventDefault()
    const body = { venue: venue.id, ...form, guests: Number(form.guests) }
    const errs = validateViewing(body)
    setErrors(errs)
    if (Object.keys(errs).length) return
    setBusy(true)
    const res = await postJson<{ reference: string }>('/api/viewings', body)
    setBusy(false)
    if (!res.ok) {
      setErrors(res.fieldErrors ?? {})
      return setFormError(res.error)
    }
    onDone(res.data.reference)
  }
  return (
    <form onSubmit={submit} noValidate className="grid gap-4 sm:grid-cols-2">
      <Field label="Tên của bạn" error={errors.name}>
        <Input autoComplete="name" placeholder="Minh Anh & Quốc Bảo" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
      </Field>
      <Field label="Email liên hệ" error={errors.email}>
        <Input type="email" autoComplete="email" placeholder="ban@example.com" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
      </Field>
      <Field label="Số khách dự kiến" error={errors.guests}>
        <Input inputMode="numeric" placeholder="130" value={form.guests} onChange={(e) => setForm({ ...form, guests: e.target.value.replace(/\D/g, '') })} />
      </Field>
      <div className="flex items-end">
        <Button type="submit" loading={busy} className="w-full">
          Đăng ký đi xem địa điểm
        </Button>
      </div>
      {formError && (
        <p role="alert" className="text-[13px] text-danger sm:col-span-2">
          {formError}
        </p>
      )}
    </form>
  )
}

export function Venues() {
  useDocumentTitle('Tìm địa điểm cưới')
  const toast = useToast()
  const [region, setRegion] = useState<Venue['region'] | null>(null)
  const [style, setStyle] = useState('')
  const [cap, setCap] = useState(0)
  const [onlyShortlist, setOnlyShortlist] = useState(false)
  const [shortlist, setShortlist] = useLocalState<string[]>('shortlist', [])
  const [open, setOpen] = useState<Venue | null>(null)
  const toggle = (id: string) => {
    const on = shortlist.includes(id)
    setShortlist(on ? shortlist.filter((x) => x !== id) : [...shortlist, id])
    toast(on ? 'Đã bỏ khỏi danh sách yêu thích' : 'Đã lưu vào danh sách yêu thích')
  }
  const list = VENUES.filter((v) => (!region || v.region === region) && (!style || v.style === style) && matchesCapacity(v, cap) && (!onlyShortlist || shortlist.includes(v.id)))
  const clear = () => {
    setRegion(null)
    setStyle('')
    setCap(0)
    setOnlyShortlist(false)
  }
  return (
    <>
      <PageHero
        eyebrow="Địa điểm cưới"
        title="Những không gian chúng tôi nắm rõ từng góc"
        body="Tám địa điểm đã trực tiếp khảo sát nguồn điện, bãi đỗ xe và phương án tránh mưa tại TP.HCM, Đà Lạt, Phú Quốc và Hội An. Lưu lại những nơi bạn ưng để chúng tôi hẹn lịch đi xem."
      />
      <section aria-label="Bộ lọc địa điểm" className="sticky top-[76px] z-30 border-b border-line bg-canvas/95 backdrop-blur lg:top-[88px]">
        <div className="frame flex flex-wrap items-center gap-3 px-5 py-4 sm:px-10 lg:px-20">
          <div className="scrollbar-none -mx-1 flex gap-2 overflow-x-auto px-1" role="group" aria-label="Khu vực">
            <Chip active={!region} onClick={() => setRegion(null)}>
              Tất cả khu vực
            </Chip>
            {VENUE_REGIONS.map((r) => (
              <Chip key={r} active={region === r} onClick={() => setRegion(region === r ? null : r)}>
                {r}
              </Chip>
            ))}
          </div>
          <div className="flex flex-wrap gap-3 lg:ml-auto">
            <label className="sr-only" htmlFor="v-style">
              Phong cách
            </label>
            <Select id="v-style" value={style} onChange={(e) => setStyle(e.target.value)} className="h-10 w-44 rounded-full text-[14px]">
              <option value="">Mọi phong cách</option>
              {WEDDING_STYLES.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </Select>
            <label className="sr-only" htmlFor="v-cap">
              Sức chứa
            </label>
            <Select id="v-cap" value={cap} onChange={(e) => setCap(Number(e.target.value))} className="h-10 w-52 rounded-full text-[14px]">
              {CAPACITY_OPTIONS.map((c) => (
                <option key={c.value} value={c.value}>
                  {c.label}
                </option>
              ))}
            </Select>
            <Chip active={onlyShortlist} onClick={() => setOnlyShortlist(!onlyShortlist)}>
              <Heart className={cx('size-4', onlyShortlist && 'fill-current')} aria-hidden /> Yêu thích ({shortlist.length})
            </Chip>
          </div>
        </div>
      </section>
      <section aria-label="Kết quả địa điểm" className="frame px-5 py-12 sm:px-10 lg:px-20 lg:py-16">
        <p className="mb-6 text-[14px] text-muted" aria-live="polite">
          Hiển thị {list.length} trên {VENUES.length} địa điểm
        </p>
        {list.length === 0 ? (
          <EmptyState
            title={onlyShortlist && shortlist.length === 0 ? 'Chưa có địa điểm nào được lưu' : 'Không có địa điểm khớp bộ lọc'}
            body={onlyShortlist && shortlist.length === 0 ? 'Bấm biểu tượng trái tim trên bất kỳ địa điểm nào để gom lại so sánh.' : 'Thử mở rộng khu vực hoặc thay đổi mức sức chứa.'}
            action={
              <Button variant="outline" onClick={clear}>
                Xóa bộ lọc
              </Button>
            }
          />
        ) : (
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {list.map((v) => {
              const on = shortlist.includes(v.id)
              return (
                <li key={v.id} className="group relative flex flex-col overflow-hidden rounded-[var(--radius-md)] border border-line bg-paper">
                  <Photo name={v.image} alt={`${v.name}, ${v.place}`} className="aspect-[3/2]" imgClassName="transition-transform duration-700 group-hover:scale-[1.03]" />
                  <IconButton tone="light" aria-label={on ? `Bỏ lưu ${v.name}` : `Lưu ${v.name} vào yêu thích`} pressed={on} onClick={() => toggle(v.id)} className="absolute top-3 right-3">
                    <Heart className={cx('size-4', on && 'fill-rose text-rose')} aria-hidden />
                  </IconButton>
                  <div className="flex flex-1 flex-col gap-3 p-5">
                    <div className="flex items-start justify-between gap-3">
                      <h2 className="display text-[30px]">{v.name}</h2>
                      <span className="pt-2 text-[14px] text-ink" aria-label={`Mức chi phí ${v.priceBand} trên 3`}>
                        {PRICE[v.priceBand]}
                      </span>
                    </div>
                    <p className="flex flex-wrap gap-x-4 gap-y-1 text-[13px] text-muted">
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="size-3.5" aria-hidden /> {v.place}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Users className="size-3.5" aria-hidden /> Tối đa {v.capacity} khách
                      </span>
                    </p>
                    <p className="text-[14px] leading-relaxed text-body">{v.blurb}</p>
                    <div className="mt-auto flex items-center justify-between gap-3 pt-2">
                      <Badge>{v.style}</Badge>
                      <Button variant="outline" size="sm" onClick={() => setOpen(v)} aria-label={`Xem chi tiết và hẹn khảo sát ${v.name}`}>
                        Xem chi tiết
                      </Button>
                    </div>
                  </div>
                </li>
              )
            })}
          </ul>
        )}
      </section>
      <Modal open={!!open} onClose={() => setOpen(null)} title={open?.name ?? ''} description={open ? `${open.place} · tối đa ${open.capacity} khách` : undefined} size="lg">
        {open && (
          <div className="grid gap-6 md:grid-cols-2">
            <Photo name={open.image} alt={`${open.name}, ${open.place}`} className="aspect-[4/3] rounded-[var(--radius-sm)]" />
            <div className="flex flex-col gap-4">
              <p className="text-[15px] leading-relaxed text-body">{open.blurb}</p>
              <ul className="flex flex-wrap gap-2">
                {open.features.map((f) => (
                  <li key={f}>
                    <Badge tone="mustard">{f}</Badge>
                  </li>
                ))}
              </ul>
              <Button variant={shortlist.includes(open.id) ? 'ink' : 'outline'} size="sm" icon={<Heart className={cx('size-4', shortlist.includes(open.id) && 'fill-current')} aria-hidden />} onClick={() => toggle(open.id)} className="w-fit">
                {shortlist.includes(open.id) ? 'Đã lưu trong danh sách' : 'Lưu vào yêu thích'}
              </Button>
            </div>
            <div className="border-t border-line pt-5 md:col-span-2">
              <h3 className="mb-4 text-[15px] font-medium text-ink">Hẹn đi khảo sát thực tế cùng Mùa Yêu</h3>
              <ViewingForm
                venue={open}
                onDone={(ref) => {
                  toast(`Đã ghi nhận yêu cầu khảo sát ${open.name}. Mã ${ref}`)
                  setOpen(null)
                }}
              />
            </div>
          </div>
        )}
      </Modal>
    </>
  )
}

import { Search, SlidersHorizontal, X } from 'lucide-react'
import { useMemo } from 'react'
import { useSearchParams } from 'react-router'

import { Button } from '../components/Button'
import { Chip } from '../components/Badge'
import { EmptyState } from '../components/EmptyState'
import { Input, Select } from '../components/Field'
import { PageHero } from '../components/PageHero'
import { Reveal } from '../components/Reveal'
import { TourCard } from '../components/TourCard'
import { DESTINATIONS, TOUR_STYLES, TOURS } from '../data'
import { useDocumentTitle } from '../lib/useDocumentTitle'

const DURATIONS = [
  { value: '', label: 'Mọi thời lượng' },
  { value: 'short', label: '3 ngày' },
  { value: 'mid', label: '4 ngày' },
  { value: 'long', label: 'Từ 5 ngày trở lên' },
]
const SORTS = [
  { value: 'recommended', label: 'Đề xuất' },
  { value: 'price-asc', label: 'Giá: thấp đến cao' },
  { value: 'price-desc', label: 'Giá: cao đến thấp' },
  { value: 'rating', label: 'Đánh giá cao nhất' },
  { value: 'days', label: 'Ngắn ngày nhất' },
]

export function Tours() {
  useDocumentTitle('Cung đường trekking & khám phá')
  const [params, setParams] = useSearchParams()
  const q = params.get('q') ?? ''
  const style = params.get('style') ?? ''
  const duration = params.get('duration') ?? ''
  const dest = params.get('destination') ?? ''
  const sort = params.get('sort') ?? 'recommended'

  const set = (key: string, value: string) => {
    const next = new URLSearchParams(params)
    if (value) next.set(key, value)
    else next.delete(key)
    setParams(next, { replace: true, preventScrollReset: true })
  }
  const clear = () => setParams(new URLSearchParams(), { replace: true, preventScrollReset: true })
  const filtered = !!(q || style || duration || dest)

  const list = useMemo(() => {
    const needle = q.trim().toLowerCase()
    const out = TOURS.filter((t) => {
      if (needle && !`${t.title} ${t.summary} ${t.route}`.toLowerCase().includes(needle)) return false
      if (style && t.style !== style) return false
      if (dest && !t.destinations.includes(dest)) return false
      if (duration === 'short' && t.days > 3) return false
      if (duration === 'mid' && t.days !== 4) return false
      if (duration === 'long' && t.days < 5) return false
      return true
    })
    const by = {
      recommended: () => 0,
      'price-asc': (a: (typeof TOURS)[0], b: (typeof TOURS)[0]) => a.price - b.price,
      'price-desc': (a: (typeof TOURS)[0], b: (typeof TOURS)[0]) => b.price - a.price,
      rating: (a: (typeof TOURS)[0], b: (typeof TOURS)[0]) => b.rating - a.rating || b.reviews - a.reviews,
      days: (a: (typeof TOURS)[0], b: (typeof TOURS)[0]) => a.days - b.days,
    }[sort as 'recommended']
    return by ? [...out].sort(by) : out
  }, [q, style, dest, duration, sort])

  return (
    <>
      <PageHero
        photo="felucca"
        eyebrow="Tất cả cung đường"
        title="Cung đường khắp Việt Nam"
        lead="Tám hành trình từ 3 đến 5 ngày: săn mây Tà Xùa, rừng rêu Măng Đen, hang động Phong Nha, du thuyền vịnh Lan Hạ đến đảo Hòn Móng Tay. Mở đoàn nhóm nhỏ hoặc chạy riêng theo yêu cầu."
        crumbs={[{ label: 'Trang chủ', to: '/' }, { label: 'Cung đường' }]}
      />
      <section className="mx-auto mt-12 max-w-[1600px] px-5 sm:px-8 lg:px-12" aria-labelledby="tour-filters">
        <h2 id="tour-filters" className="sr-only">Lọc cung đường</h2>
        <div className="flex flex-col gap-5 rounded-[var(--radius-md)] bg-surface p-5 shadow-card sm:p-6">
          <div className="grid gap-3 md:grid-cols-[1.6fr_1fr_1fr_1fr]">
            <div className="relative">
              <label htmlFor="tour-q" className="sr-only">Tìm cung đường</label>
              <Search className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-body" aria-hidden />
              <Input id="tour-q" type="search" placeholder="Tìm Tà Xùa, Măng Đen, Phong Nha, Phú Quốc…" value={q} onChange={(e) => set('q', e.target.value)} className="pl-11" />
            </div>
            <div>
              <label htmlFor="tour-dest" className="sr-only">Điểm đến</label>
              <Select id="tour-dest" value={dest} onChange={(e) => set('destination', e.target.value)}>
                <option value="">Tất cả điểm đến</option>
                {DESTINATIONS.map((d) => <option key={d.slug} value={d.slug}>{d.name}</option>)}
              </Select>
            </div>
            <div>
              <label htmlFor="tour-len" className="sr-only">Thời lượng</label>
              <Select id="tour-len" value={duration} onChange={(e) => set('duration', e.target.value)}>
                {DURATIONS.map((d) => <option key={d.value} value={d.value}>{d.label}</option>)}
              </Select>
            </div>
            <div>
              <label htmlFor="tour-sort" className="sr-only">Sắp xếp</label>
              <Select id="tour-sort" value={sort} onChange={(e) => set('sort', e.target.value === 'recommended' ? '' : e.target.value)}>
                {SORTS.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
              </Select>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Loại hình hành trình">
            <SlidersHorizontal className="mr-1 size-4 text-body" aria-hidden />
            <Chip active={!style} onClick={() => set('style', '')}>Tất cả loại hình</Chip>
            {TOUR_STYLES.map((s) => (
              <Chip key={s} active={style === s} onClick={() => set('style', style === s ? '' : s)}>{s}</Chip>
            ))}
          </div>
        </div>
        <div className="mt-8 flex items-center justify-between gap-4">
          <p className="text-[14px] text-body" aria-live="polite">
            <span className="font-semibold text-ink">{list.length}</span> cung đường
            {filtered && ' phù hợp bộ lọc'}
          </p>
          {filtered && (
            <Button variant="ghost" size="sm" onClick={clear} icon={<X className="size-4" aria-hidden />}>Xóa bộ lọc</Button>
          )}
        </div>
        {list.length ? (
          <div className="mt-6 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
            {list.map((t, i) => (
              <Reveal key={t.slug} delay={(i % 3) * 0.05}>
                <TourCard tour={t} priority={i < 3} />
              </Reveal>
            ))}
          </div>
        ) : (
          <EmptyState
            className="mt-6"
            icon={<Search className="size-6" aria-hidden />}
            title="Chưa có cung đường khớp bộ lọc này"
            body="Thử đổi vùng điểm đến hoặc thời lượng, hoặc nhắn điều hành viên mở đoàn riêng theo lịch của bạn."
            action={<Button variant="outline" onClick={clear}>Xóa toàn bộ bộ lọc</Button>}
          />
        )}
      </section>
    </>
  )
}

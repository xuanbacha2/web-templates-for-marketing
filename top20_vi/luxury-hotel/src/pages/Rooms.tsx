import { SearchX } from 'lucide-react'
import { useSearchParams } from 'react-router'

import { Button } from '../components/Button'
import { Chip } from '../components/Chip'
import { EmptyState } from '../components/EmptyState'
import { Field, Select } from '../components/Field'
import { PageHero } from '../components/PageHero'
import { Reveal } from '../components/Reveal'
import { RoomCard } from '../components/RoomCard'
import { Section } from '../components/Section'
import { ROOM_TYPES, ROOMS } from '../content'
import { useDocumentTitle } from '../lib/useDocumentTitle'

const SORTS = [
  { value: 'price-asc', label: 'Giá từ thấp đến cao' },
  { value: 'price-desc', label: 'Giá từ cao đến thấp' },
  { value: 'size', label: 'Diện tích rộng nhất' },
]

export function Rooms() {
  useDocumentTitle('Phòng & Bungalow')
  const [params, setParams] = useSearchParams()
  const type = params.get('type') ?? 'any'
  const guests = Number(params.get('guests') ?? 1)
  const sort = params.get('sort') ?? 'price-asc'
  const set = (k: string, v: string | null) =>
    setParams(
      () => {
        // Read the live URL: two quick changes in a row must not drop the first.
        const next = new URLSearchParams(window.location.search)
        if (v === null) next.delete(k)
        else next.set(k, v)
        return next
      },
      { replace: true, preventScrollReset: true },
    )
  const rooms = ROOMS.filter((r) => (type === 'any' || r.type === type) && r.maxGuests >= guests).sort((a, b) =>
    sort === 'price-desc' ? b.price - a.price : sort === 'size' ? b.size - a.size : a.price - b.price,
  )

  return (
    <>
      <PageHero image="panorama" eyebrow="Phòng & Bungalow" title={['Mở cửa ra', 'chạm biển mây']} intro="18 căn phòng, bungalow gỗ kính và villa trên đồi cao Đắk Som, căn nào cũng nhìn thẳng xuống hồ Tà Đùng." position="50% 60%" />
      <Section labelledBy="rooms-list">
        <h2 id="rooms-list" className="sr-only">
          Danh sách hạng phòng
        </h2>
        <div className="flex flex-col gap-6 border-b border-line pb-8 lg:flex-row lg:items-end lg:justify-between">
          <div role="group" aria-label="Loại phòng" className="flex flex-wrap gap-2">
            {ROOM_TYPES.map((t) => (
              <Chip key={t.value} pressed={type === t.value} onClick={() => set('type', t.value === 'any' ? null : t.value)}>
                {t.value === 'any' ? 'Tất cả' : t.label}
              </Chip>
            ))}
          </div>
          <div className="grid grid-cols-2 gap-6 sm:w-[440px]">
            <Field label="Số khách">
              <Select value={String(guests)} onChange={(e) => set('guests', e.target.value === '1' ? null : e.target.value)}>
                <option value="1">Tất cả</option>
                {[2, 3, 4, 6].map((n) => (
                  <option key={n} value={n}>
                    Từ {n} khách
                  </option>
                ))}
              </Select>
            </Field>
            <Field label="Sắp xếp theo">
              <Select value={sort} onChange={(e) => set('sort', e.target.value === 'price-asc' ? null : e.target.value)}>
                {SORTS.map((s) => (
                  <option key={s.value} value={s.value}>
                    {s.label}
                  </option>
                ))}
              </Select>
            </Field>
          </div>
        </div>
        <p className="mt-6 text-sm text-muted" aria-live="polite">
          {rooms.length} hạng phòng phù hợp
        </p>
        {rooms.length ? (
          <div className="mt-8 grid gap-x-8 gap-y-16 md:grid-cols-2">
            {rooms.map((room, i) => (
              <Reveal key={room.slug} delay={(i % 2) * 0.08}>
                <RoomCard room={room} ratio="3/2" />
              </Reveal>
            ))}
          </div>
        ) : (
          <EmptyState className="mt-8" icon={<SearchX className="size-6" strokeWidth={1.5} />} title="Chưa có phòng phù hợp" action={<Button variant="outline" onClick={() => setParams({}, { replace: true })}>Xóa bộ lọc</Button>}>
            Không có căn thuộc loại này đủ chỗ cho {guests} khách. Bạn thử chọn loại phòng khác hoặc gọi lễ tân để ghép căn liền kề.
          </EmptyState>
        )}
      </Section>
    </>
  )
}

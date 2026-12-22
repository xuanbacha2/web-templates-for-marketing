import { LayoutGrid, List, SearchX, SlidersHorizontal, X } from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'
import { useSearchParams } from 'react-router'

import { Button } from '../components/Button'
import { Checkbox, SelectField } from '../components/Field'
import { Counter } from '../components/Counter'
import { Drawer } from '../components/Drawer'
import { EmptyState } from '../components/EmptyState'
import { PageHero } from '../components/PageHero'
import { SearchBar } from '../components/SearchBar'
import { Segmented } from '../components/Segmented'
import { YachtCardSkeleton } from '../components/Skeleton'
import { YachtCard } from '../components/YachtCard'
import { bookedNights, features, findDestination, lengthRanges, priceRanges, sorts, yachts } from '../content'
import { cx } from '../lib/cx'
import { dotted } from '../lib/format'
import { readFilters, toQuery, type Filters } from '../lib/search'
import { update } from '../lib/store'
import { useTitle } from '../lib/useTitle'
import { nights } from '../shared/dates'

function matches(f: Filters) {
  const price = priceRanges.find((p) => p.id === f.price)!
  const len = lengthRanges.find((l) => l.id === f.length)!
  return yachts.filter(
    (y) =>
      (f.location === 'any' || y.destination === f.location) &&
      (f.type === 'any' || y.type === f.type) &&
      y.daily >= price.min &&
      y.daily < price.max &&
      y.length >= len.min &&
      y.length < len.max &&
      y.guests >= f.guests &&
      f.features.every((x) => (y.features as string[]).includes(x)),
  )
}

function available(slug: string, f: Filters) {
  if (!f.from || !f.to) return true
  const y = yachts.find((x) => x.slug === slug)!
  const booked = bookedNights(y)
  return !nights(f.from, f.to).some((d) => booked.has(d))
}

function sortBy(list: typeof yachts, sort: string) {
  const l = [...list]
  if (sort === 'price-asc') l.sort((a, b) => a.daily - b.daily)
  if (sort === 'price-desc') l.sort((a, b) => b.daily - a.daily)
  if (sort === 'length') l.sort((a, b) => b.length - a.length)
  if (sort === 'newest') l.sort((a, b) => (b.refit ?? b.year) - (a.refit ?? a.year))
  return l
}

function FilterPanel({ f, set }: { f: Filters; set: (p: Partial<Filters>) => void }) {
  return (
    <div className="flex flex-col gap-8">
      <Counter label="Số khách" hint="Ngủ đêm trên tàu" value={f.guests} max={12} onChange={(n) => set({ guests: n })} />
      <fieldset>
        <legend className="text-[15px] font-medium text-ink">Chiều dài tàu</legend>
        <div className="mt-3 flex flex-col gap-1">
          {lengthRanges.map((l) => (
            <label key={l.id} className="flex min-h-10 cursor-pointer items-center gap-3 text-[15px] text-ink-2">
              <input type="radio" name="length" checked={f.length === l.id} onChange={() => set({ length: l.id })} className="size-[18px] accent-ink" />
              {l.label}
            </label>
          ))}
        </div>
      </fieldset>
      <fieldset>
        <legend className="text-[15px] font-medium text-ink">Tiện ích trên boong</legend>
        <div className="mt-2 flex flex-col">
          {features.map((x) => (
            <Checkbox key={x} label={x} checked={f.features.includes(x)} onChange={(e) => set({ features: e.target.checked ? [...f.features, x] : f.features.filter((y) => y !== x) })} />
          ))}
        </div>
      </fieldset>
    </div>
  )
}

export function Collection() {
  useTitle('Đội tàu')
  const [params, setParams] = useSearchParams()
  const f = useMemo(() => readFilters(params), [params])
  const [draft, setDraft] = useState(f)
  const [view, setView] = useState<'grid' | 'list'>('grid')
  const [drawer, setDrawer] = useState(false)
  const [loading, setLoading] = useState(true)
  const first = useRef(true)

  useEffect(() => setDraft(f), [f])
  useEffect(() => {
    setLoading(true)
    const t = window.setTimeout(() => setLoading(false), first.current ? 450 : 260)
    first.current = false
    return () => window.clearTimeout(t)
  }, [params])

  const set = (patch: Partial<Filters>) => setParams(new URLSearchParams(toQuery({ ...f, ...patch }).slice(1)), { replace: true })
  const reset = () => setParams(new URLSearchParams(), { replace: true })

  const found = matches(f)
  const free = sortBy(found.filter((y) => available(y.slug, f)), f.sort)
  const unavailable = found.length - free.length
  const tripQuery = toQuery({ from: f.from, to: f.to, guests: f.guests })

  const chips: { label: string; clear: Partial<Filters> }[] = []
  if (f.location !== 'any') chips.push({ label: findDestination(f.location)?.name ?? f.location, clear: { location: 'any' } })
  if (f.from && f.to) chips.push({ label: `${dotted(f.from)} – ${dotted(f.to)}`, clear: { from: '', to: '' } })
  if (f.type !== 'any') chips.push({ label: f.type, clear: { type: 'any' } })
  if (f.price !== 'any') chips.push({ label: priceRanges.find((p) => p.id === f.price)!.label, clear: { price: 'any' } })
  if (f.guests > 1) chips.push({ label: `Từ ${f.guests} khách`, clear: { guests: 1 } })
  if (f.length !== 'any') chips.push({ label: lengthRanges.find((l) => l.id === f.length)!.label, clear: { length: 'any' } })
  f.features.forEach((x) => chips.push({ label: x, clear: { features: f.features.filter((y) => y !== x) } }))

  return (
    <>
      <PageHero compact eyebrow="Đội tàu" title="Tám du thuyền đã kiểm định tại bến" lede="Giá niêm yết theo ngày bằng VNĐ. Lọc theo vịnh biển, ngày đi, sức chứa và tiện ích trên boong." />
      <div className="relative z-20 mx-auto w-full px-4 sm:px-6 lg:-mt-[1px] lg:w-[calc(100%-260px)] lg:max-w-[1180px] lg:px-0">
        <SearchBar
          value={draft}
          onChange={(s) => setDraft({ ...draft, ...s })}
          submitLabel="Cập nhật"
          onSubmit={(s) => {
            update((st) => ({ ...st, search: s }))
            set(s)
          }}
        />
      </div>

      <div className="mx-auto mt-12 grid w-full max-w-[1180px] gap-10 px-4 pb-28 sm:px-6 lg:grid-cols-[250px_1fr] xl:px-0">
        <aside aria-label="Bộ lọc bổ sung" className="hidden lg:block">
          <div className="sticky top-6">
            <FilterPanel f={f} set={set} />
            <Button variant="outline" size="sm" className="mt-8 w-full" onClick={reset} disabled={!chips.length}>
              Xóa toàn bộ bộ lọc
            </Button>
          </div>
        </aside>

        <div>
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line pb-5">
            <p aria-live="polite" className="text-[15px] text-ink-2">
              {loading ? 'Đang lọc đội tàu…' : `${free.length} du thuyền${f.from && f.to ? ' còn lịch trong ngày bạn chọn' : ''}`}
            </p>
            <div className="flex items-center gap-3">
              <Button variant="outline" size="sm" className="lg:hidden!" icon={<SlidersHorizontal aria-hidden className="size-4" />} onClick={() => setDrawer(true)}>
                Bộ lọc
              </Button>
              <SelectField label="Sắp xếp" className="w-[196px] [&>label]:sr-only [&_select]:h-10 [&_select]:text-[15px]" value={f.sort} onChange={(e) => set({ sort: e.target.value })} options={sorts.map((s) => ({ value: s.id, label: s.label }))} />
              <div className="max-sm:hidden">
              <Segmented
                label="Chế độ hiển thị"
                value={view}
                onChange={setView}
                options={[
                  { value: 'grid', label: 'Lưới', icon: <LayoutGrid aria-hidden className="size-4" /> },
                  { value: 'list', label: 'Danh sách', icon: <List aria-hidden className="size-4" /> },
                ]}
              />
              </div>
            </div>
          </div>

          {chips.length > 0 && (
            <ul aria-label="Bộ lọc đang bật" className="mt-5 flex flex-wrap gap-2">
              {chips.map((c) => (
                <li key={c.label}>
                  <button type="button" onClick={() => set(c.clear)} className="inline-flex h-10 items-center gap-2 border border-line bg-shell px-3 text-[14px] text-ink transition-colors hov:border-ink" aria-label={`Bỏ lọc: ${c.label}`}>
                    {c.label}
                    <X aria-hidden className="size-3.5" />
                  </button>
                </li>
              ))}
            </ul>
          )}

          <div className={cx('mt-8', view === 'grid' ? 'grid gap-x-8 gap-y-14 sm:grid-cols-2' : 'flex flex-col gap-8')}>
            {loading ? (
              Array.from({ length: 4 }, (_, i) => <YachtCardSkeleton key={i} />)
            ) : free.length ? (
              free.map((y) => <YachtCard key={y.slug} yacht={y} layout={view} query={tripQuery} />)
            ) : (
              <EmptyState
                className="sm:col-span-2"
                icon={<SearchX strokeWidth={1.5} />}
                title="Không có du thuyền phù hợp"
                text={unavailable ? `Có ${unavailable} du thuyền khớp tiêu chí nhưng đã kín lịch vào ngày bạn chọn. Thử đổi ngày hoặc mở rộng bộ lọc.` : 'Thử chọn vịnh biển khác, nới rộng mức giá hoặc bỏ bớt tiện ích bắt buộc.'}
                action={
                  <Button variant="solid" onClick={reset}>
                    Xóa toàn bộ bộ lọc
                  </Button>
                }
              />
            )}
          </div>
          {!loading && free.length > 0 && unavailable > 0 && (
            <p className="mt-10 text-[15px] text-muted">
              Còn {unavailable} du thuyền khác khớp tiêu chí nhưng đã có lịch vào ngày bạn chọn.{' '}
              <button type="button" className="inline-flex min-h-10 items-center text-ink underline underline-offset-4" onClick={() => set({ from: '', to: '' })}>
                Xem cả tàu không lọc ngày
              </button>
            </p>
          )}
        </div>
      </div>

      <Drawer
        open={drawer}
        onClose={() => setDrawer(false)}
        title="Bộ lọc"
        footer={
          <div className="flex gap-3">
            <Button variant="outline" className="flex-1" onClick={reset}>
              Xóa hết
            </Button>
            <Button className="flex-1" onClick={() => setDrawer(false)}>
              Xem {free.length} du thuyền
            </Button>
          </div>
        }
      >
        <FilterPanel f={f} set={set} />
      </Drawer>
    </>
  )
}

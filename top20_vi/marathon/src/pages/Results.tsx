import { ChevronLeft, ChevronRight, Search, SearchX, Star } from 'lucide-react'
import { useEffect, useState, type FormEvent } from 'react'
import { Link, useParams, useSearchParams } from 'react-router'

import { Button, ButtonLink, IconButton } from '../components/Button'
import { Card } from '../components/Cards'
import { Tag } from '../components/Chip'
import { FormError, Input, Select } from '../components/Field'
import { EmptyState, PageHeader, Skeleton, Stat } from '../components/Layout'
import { Segmented } from '../components/Segmented'
import { useToast } from '../components/Toast'
import { PageSheet, TopSheet } from '../components/TopSheet'
import { IMAGES } from '../content'
import { useGet } from '../lib/api'
import { cx } from '../lib/cx'
import { num, ordinal, shortRunnerName } from '../lib/format'
import { useStore } from '../lib/store'
import { useDocumentTitle } from '../lib/useDocumentTitle'
import { findDistance, formatDuration } from '../shared/race'
import type { Result, ResultDistance, ResultRow } from '../shared/results'

type Page = { year: number; total: number; page: number; pages: number; rows: ResultRow[]; categories: string[] }
const DIST_OPTIONS: { id: ResultDistance; label: string }[] = [
  { id: 'marathon', label: 'Marathon 42,2 km' },
  { id: 'half', label: 'Bán Marathon' },
  { id: '10k', label: '10 km' },
]
const GENDER_LABEL = { F: 'Nữ', M: 'Nam', X: 'Khác' } as const

export function TrackButton({ bib, name, className }: { bib: number; name: string; className?: string }) {
  const { tracked, toggleTracked } = useStore()
  const toast = useToast()
  const on = tracked.includes(bib)
  return (
    <IconButton
      aria-label={on ? `Bỏ theo dõi ${name}` : `Theo dõi ${name}`}
      aria-pressed={on}
      tone="ghost"
      className={cx(on && 'text-amber-ink', className)}
      onClick={() => {
        toggleTracked(bib)
        toast(on ? `Đã bỏ theo dõi ${name}.` : `Đang theo dõi ${name}. Xem vị trí tại mục Theo dõi VĐV.`)
      }}
    >
      <Star aria-hidden className={cx('size-4.5', on && 'fill-amber')} />
    </IconButton>
  )
}

export function Results() {
  useDocumentTitle('Tra cứu kết quả 2026')
  const [params, setParams] = useSearchParams()
  const distance = (DIST_OPTIONS.some((d) => d.id === params.get('distance')) ? params.get('distance') : 'marathon') as ResultDistance
  const [q, setQ] = useState(params.get('q') ?? '')
  useEffect(() => setQ(params.get('q') ?? ''), [params])
  const qs = new URLSearchParams(params)
  qs.set('distance', distance)
  const { loading, data, error } = useGet<Page>(`/api/results?${qs.toString()}`)

  const update = (patch: Record<string, string>) => {
    const next = new URLSearchParams(params)
    for (const [k, v] of Object.entries(patch)) v ? next.set(k, v) : next.delete(k)
    if (!('page' in patch)) next.delete('page')
    setParams(next, { replace: true })
  }
  const submit = (e: FormEvent) => {
    e.preventDefault()
    update({ q: q.trim() })
  }

  return (
    <>
      <TopSheet>
        <PageHeader
          eyebrow="Bảng thành tích"
          title="Tra cứu kết quả mùa giải 2026"
          image={IMAGES.hero4}
          alt="Vận động viên giơ tay ăn mừng khi về đích"
          body="Tra cứu 2.266 VĐV hoàn thành theo tên (có dấu hoặc không dấu), số BIB hoặc tên CLB như Saigon Runners, VietRunners, Danang Runners. Đánh dấu sao để xem lại lộ trình trên bản đồ."
        />
      </TopSheet>
      <PageSheet className="p-4 sm:p-8">
        <form onSubmit={submit} role="search" className="grid gap-3 md:grid-cols-[1fr_auto] md:items-end">
          <div className="flex gap-2">
            <Input label="Tìm theo họ tên, số BIB hoặc CLB" className="flex-1" value={q} onChange={(e) => setQ(e.target.value)} placeholder="VD: Nguyễn Hoàng Lâm, 1204 hoặc Saigon Runners" />
            <Button type="submit" className="mt-auto" icon={<Search aria-hidden className="size-4" />}>
              Tìm kiếm
            </Button>
          </div>
          <Segmented label="Cự ly" options={DIST_OPTIONS} value={distance} onChange={(v) => update({ distance: v, category: '' })} />
        </form>
        <div className="mt-4 flex flex-wrap items-end gap-3">
          <Select label="Giới tính" className="w-40" value={params.get('gender') ?? ''} onChange={(e) => update({ gender: e.target.value })}>
            <option value="">Tất cả</option>
            <option value="F">Nữ</option>
            <option value="M">Nam</option>
            <option value="X">Khác</option>
          </Select>
          <Select label="Nhóm tuổi" className="w-44" value={params.get('category') ?? ''} onChange={(e) => update({ category: e.target.value })}>
            <option value="">Tất cả nhóm tuổi</option>
            {data?.categories.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </Select>
          <Select label="Sắp xếp" className="w-40" value={params.get('sort') ?? 'position'} onChange={(e) => update({ sort: e.target.value === 'position' ? '' : e.target.value })}>
            <option value="position">Thứ hạng</option>
            <option value="name">Tên VĐV (A–Z)</option>
          </Select>
          {(params.get('q') || params.get('gender') || params.get('category')) && (
            <Button variant="ghost" onClick={() => setParams(distance === 'marathon' ? {} : { distance }, { replace: true })}>
              Xóa bộ lọc
            </Button>
          )}
          <p className="ml-auto text-sm text-muted" aria-live="polite">
            {data && !loading ? `${num(data.total)} VĐV hoàn thành` : loading ? 'Đang tải…' : ''}
          </p>
        </div>

        <div className="mt-5">
          {error ? (
            <FormError>{error}</FormError>
          ) : loading && !data ? (
            <div className="space-y-2" aria-busy="true" aria-label="Đang tải kết quả">
              {Array.from({ length: 8 }, (_, i) => (
                <Skeleton key={i} className="h-14" />
              ))}
            </div>
          ) : data && data.rows.length === 0 ? (
            <EmptyState icon={<SearchX className="size-5" />} title="Không có VĐV nào khớp bộ lọc" body={`Không tìm thấy “${params.get('q') ?? ''}” ở cự ly ${findDistance(distance)!.short}. Hãy thử kiểm tra số BIB hoặc chuyển sang cự ly khác.`} action={<Button variant="soft" onClick={() => setParams({}, { replace: true })}>Xóa tìm kiếm</Button>} />
          ) : data ? (
            <div className={cx('transition-opacity', loading && 'opacity-60')}>
              <div className="relative overflow-x-auto rounded-[var(--radius-md)] border border-line">
                <table className="w-full min-w-[660px] text-left text-[0.85rem]">
                  <caption className="sr-only">Kết quả {findDistance(distance)!.short}, trang {data.page} trên {data.pages}</caption>
                  <thead className="bg-tint-2 text-[0.75rem] text-muted">
                    <tr>
                      <th scope="col" className="px-4 py-3 font-medium">Hạng</th>
                      <th scope="col" className="px-4 py-3 font-medium">Vận động viên</th>
                      <th scope="col" className="px-4 py-3 font-medium">BIB</th>
                      <th scope="col" className="hidden px-4 py-3 font-medium md:table-cell">Nhóm tuổi</th>
                      <th scope="col" className="hidden px-4 py-3 font-medium lg:table-cell">CLB chạy bộ</th>
                      <th scope="col" className="px-4 py-3 text-right font-medium">Chip time</th>
                      <th scope="col" className="w-12 px-2 py-3"><span className="sr-only">Theo dõi</span></th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-line">
                    {data.rows.map((r) => (
                      <tr key={r.bib} className="hover:bg-tint-2">
                        <td className="tabular px-4 py-2.5 font-semibold">{r.position <= 3 ? <Tag tone={r.position === 1 ? 'iris' : 'tint'}>{ordinal(r.position)}</Tag> : r.position}</td>
                        <td className="px-4 py-2.5">
                          <Link to={`/results/${r.bib}`} className="inline-flex min-h-10 items-center font-medium text-ink hover:text-iris-ink hover:underline">
                            {r.name}
                          </Link>
                          <span className="ml-2 text-[0.75rem] text-muted">{r.country}</span>
                        </td>
                        <td className="tabular px-4 py-2.5 text-muted">{r.bib}</td>
                        <td className="hidden px-4 py-2.5 md:table-cell">
                          {r.category} <span className="text-muted">· {ordinal(r.categoryPosition)}</span>
                        </td>
                        <td className="hidden px-4 py-2.5 text-muted lg:table-cell">{r.club}</td>
                        <td className="tabular px-4 py-2.5 text-right font-semibold">{formatDuration(r.chip, { hours: 'always' })}</td>
                        <td className="px-2 py-1">
                          <TrackButton bib={r.bib} name={r.name} />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <nav aria-label="Phân trang kết quả" className="mt-4 flex items-center justify-between gap-3">
                <Button variant="outline" size="sm" disabled={data.page <= 1} onClick={() => update({ page: String(data.page - 1) })} icon={<ChevronLeft aria-hidden className="size-4" />}>
                  Trang trước
                </Button>
                <span className="text-sm text-muted">
                  Trang {data.page} / {data.pages}
                </span>
                <Button variant="outline" size="sm" disabled={data.page >= data.pages} onClick={() => update({ page: String(data.page + 1) })}>
                  Trang sau <ChevronRight aria-hidden className="size-4" />
                </Button>
              </nav>
            </div>
          ) : null}
        </div>
      </PageSheet>
    </>
  )
}

export function ResultPage() {
  const { bib } = useParams()
  const { loading, data, error, status } = useGet<{ year: number; result: Result; field: number }>(`/api/results/${encodeURIComponent(bib ?? '')}`)
  useDocumentTitle(data ? data.result.name : 'Chi tiết thành tích')
  if (loading)
    return (
      <TopSheet>
        <div className="grid gap-3 lg:grid-cols-2" aria-busy="true" aria-label="Đang tải thành tích">
          <Skeleton className="h-72" />
          <Skeleton className="h-72" />
        </div>
      </TopSheet>
    )
  if (!data)
    return (
      <TopSheet>
        <EmptyState className="my-6" icon={<SearchX className="size-5" />} title={status === 404 ? 'Không tìm thấy số BIB này' : 'Không tải được dữ liệu thành tích'} body={error} action={<ButtonLink to="/results">Quay lại tra cứu</ButtonLink>} />
      </TopSheet>
    )
  const r = data.result
  const segs = r.splits.map((s, i) => {
    const prev = r.splits[i - 1] ?? { km: 0, time: 0 }
    return { from: prev.km, to: s.km, pace: (s.time - prev.time) / (s.km - prev.km), time: s.time }
  })
  const fastest = Math.min(...segs.map((s) => s.pace))
  const slowest = Math.max(...segs.map((s) => s.pace))
  return (
    <>
      <TopSheet>
        <div className="grid gap-3 lg:grid-cols-[1.1fr_1fr]">
          <div className="on-iris rounded-[var(--radius-lg)] bg-iris p-7 text-white sm:p-10">
            <Link to={`/results?distance=${r.distance}`} className="inline-flex min-h-10 items-center gap-1 text-sm text-on-iris-muted hover:text-white">
              <ChevronLeft aria-hidden className="size-4" /> Kết quả {findDistance(r.distance)!.short} {data.year}
            </Link>
            <h1 className="mt-2 text-[2.1rem] leading-[1.12] font-semibold sm:text-[2.8rem]">{r.name}</h1>
            <p className="mt-2 text-on-iris-muted">
              BIB {r.bib} · {r.club} · {r.country}
            </p>
            <p className="tabular mt-6 text-[3.4rem] leading-none font-semibold">{formatDuration(r.chip, { hours: 'always' })}</p>
            <p className="mt-2 text-sm text-on-iris-muted">Chip time · Gun time {formatDuration(r.gun, { hours: 'always' })}</p>
          </div>
          <Card className="grid grid-cols-2 content-center gap-6 bg-tint-2 sm:p-8">
            <Stat value={ordinal(r.position)} label={`chung cuộc / ${num(data.field)} VĐV`} />
            <Stat value={ordinal(r.genderPosition)} label={`nhóm ${GENDER_LABEL[r.gender]}`} />
            <Stat value={ordinal(r.categoryPosition)} label={r.category} />
            <Stat value={`${formatDuration(r.chip / findDistance(r.distance)!.km)}`} label="pace trung bình (phút/km)" />
            <div className="col-span-2">
              <TrackButtonWide bib={r.bib} name={r.name} />
            </div>
          </Card>
        </div>
      </TopSheet>
      <PageSheet className="p-5 sm:p-8">
        <h2 className="text-[1.4rem] font-semibold">Thông số từng chặng (Splits)</h2>
        <p className="text-sm text-muted">Pace trung bình theo từng mốc km. Thanh xanh lá là chặng chạy nhanh nhất; thanh dài hơn tương ứng pace chậm hơn.</p>
        <ol className="mt-5 space-y-2">
          {segs.map((s) => (
            <li key={s.to} className="grid grid-cols-[96px_1fr_80px] items-center gap-3 text-[0.85rem] sm:grid-cols-[128px_1fr_100px_90px]">
              <span className="tabular text-muted">
                {s.from.toFixed(s.from % 1 ? 1 : 0)}–{s.to.toFixed(s.to % 1 ? 1 : 0)} km
              </span>
              <span className="h-3 overflow-hidden rounded-full bg-tint">
                <span className={cx('block h-full rounded-full', s.pace === fastest ? 'bg-mint' : 'bg-iris')} style={{ width: `${40 + ((s.pace - fastest) / Math.max(1, slowest - fastest)) * 60}%` }} />
              </span>
              <span className="tabular text-right font-medium">{formatDuration(s.pace)}/km</span>
              <span className="tabular hidden text-right text-muted sm:block">{formatDuration(s.time, { hours: 'always' })}</span>
            </li>
          ))}
        </ol>
      </PageSheet>
    </>
  )
}

function TrackButtonWide({ bib, name }: { bib: number; name: string }) {
  const { tracked, toggleTracked } = useStore()
  const on = tracked.includes(bib)
  return (
    <div className="flex flex-wrap gap-2">
      <Button variant={on ? 'soft' : 'primary'} aria-pressed={on} onClick={() => toggleTracked(bib)} icon={<Star aria-hidden className={cx('size-4', on && 'fill-current')} />}>
        {on ? 'Đang theo dõi' : `Theo dõi ${shortRunnerName(name)}`}
      </Button>
      {on && (
        <ButtonLink to="/track" variant="ghost">
          Mở bản đồ theo dõi
        </ButtonLink>
      )}
    </div>
  )
}

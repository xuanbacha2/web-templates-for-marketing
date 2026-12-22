import { Pause, Play, Plus, RotateCcw, Trash2, UserSearch } from 'lucide-react'
import { useReducedMotion } from 'motion/react'
import { useEffect, useMemo, useState, type FormEvent } from 'react'
import { Link } from 'react-router'

import { Button, ButtonLink, IconButton } from '../components/Button'
import { Card } from '../components/Cards'
import { Tag } from '../components/Chip'
import { CourseMap } from '../components/CourseMap'
import { EmptyState, Progress, Skeleton } from '../components/Layout'
import { Segmented } from '../components/Segmented'
import { useToast } from '../components/Toast'
import { PageSheet, TopSheet } from '../components/TopSheet'
import { getJson, useGet } from '../lib/api'
import { getCourse } from '../lib/course'
import { shortRunnerName } from '../lib/format'
import { useStore } from '../lib/store'
import { useDocumentTitle } from '../lib/useDocumentTitle'
import { findDistance, formatDuration } from '../shared/race'
import type { Result, ResultDistance, ResultRow } from '../shared/results'

const COLORS = ['#e8505b', '#2f9e74', '#e8a33a', '#2f7fd8', '#a34fc4', '#1c1c2b']
const START_SECONDS = 3 * 3600 + 30 * 60

/** Số giây sau phát súng 03:30 mà cự ly của VĐV bắt đầu (Bán Marathon 04:30, 10 km 05:30). */
const offsetFor = (r: Result) => {
  const [h, m] = findDistance(r.distance)!.start.split(':').map(Number)
  return h * 3600 + m * 60 - START_SECONDS
}

/** Quãng đường đã chạy tại thời điểm clockT (giây kể từ 03:30), nội suy từ bảng splits. */
function kmAt(r: Result, clockT: number) {
  const t = clockT - offsetFor(r)
  if (t <= 0) return 0
  let prev = { km: 0, time: 0 }
  for (const s of r.splits) {
    if (t <= s.time) return prev.km + ((t - prev.time) / (s.time - prev.time)) * (s.km - prev.km)
    prev = s
  }
  return prev.km
}

const clock = (t: number) => {
  const s = START_SECONDS + t
  return `${String(Math.floor(s / 3600) % 24).padStart(2, '0')}:${String(Math.floor((s % 3600) / 60)).padStart(2, '0')}`
}

export function Track() {
  useDocumentTitle('Theo dõi VĐV')
  const { tracked, toggleTracked, entries } = useStore()
  const toast = useToast()
  const reduce = useReducedMotion()
  const [runners, setRunners] = useState<Record<number, Result | 'missing'>>({})
  const [bib, setBib] = useState('')
  const [addError, setAddError] = useState<string>()
  const [adding, setAdding] = useState(false)
  const [t, setT] = useState(2 * 3600)
  const [playing, setPlaying] = useState(false)
  const suggestions = useGet<{ rows: ResultRow[] }>(tracked.length ? null : '/api/results?distance=marathon&page=12')

  useEffect(() => {
    const missing = tracked.filter((b) => !(b in runners))
    if (!missing.length) return
    let cancelled = false
    Promise.all(missing.map((b) => getJson<{ result: Result }>(`/api/results/${b}`).then((r) => [b, r.ok ? r.data.result : 'missing'] as const))).then((pairs) => {
      if (!cancelled) setRunners((m) => ({ ...m, ...Object.fromEntries(pairs) }))
    })
    return () => {
      cancelled = true
    }
  }, [tracked, runners])

  const list = tracked.map((b) => runners[b]).filter((r): r is Result => !!r && r !== 'missing')
  const loadingRunners = tracked.some((b) => !(b in runners))
  const distances = [...new Set(list.map((r) => r.distance))] as ResultDistance[]
  const [view, setView] = useState<ResultDistance>('marathon')
  const shown = distances.includes(view) ? view : (distances[0] ?? 'marathon')
  const course = getCourse(shown)
  const maxT = Math.max(3600, ...list.map((r) => offsetFor(r) + r.chip + 300))

  useEffect(() => {
    if (!playing) return
    const id = window.setInterval(() => setT((x) => (x + (reduce ? 900 : 45) >= maxT ? (setPlaying(false), maxT) : x + (reduce ? 900 : 45))), reduce ? 700 : 50)
    return () => window.clearInterval(id)
  }, [playing, maxT, reduce])

  const mapRunners = useMemo(
    () =>
      list
        .filter((r) => r.distance === shown)
        .map((r) => {
          const km = Math.min(course.km, kmAt(r, t))
          return { id: String(r.bib), km, label: shortRunnerName(r.name), color: COLORS[tracked.indexOf(r.bib) % COLORS.length], finished: t >= offsetFor(r) + r.chip }
        }),
    [list, shown, t, course.km, tracked],
  )

  const add = async (e: FormEvent) => {
    e.preventDefault()
    setAddError(undefined)
    const b = bib.trim().replace(/^#/, '')
    if (!/^\d{1,6}$/.test(b)) return setAddError('Nhập số BIB hợp lệ, ví dụ 1204.')
    if (tracked.includes(Number(b))) return setAddError('Bạn đang theo dõi VĐV này rồi.')
    setAdding(true)
    const res = await getJson<{ result: Result }>(`/api/results/${b}`)
    setAdding(false)
    if (!res.ok) return setAddError(res.error)
    setRunners((m) => ({ ...m, [res.data.result.bib]: res.data.result }))
    toggleTracked(res.data.result.bib)
    setView(res.data.result.distance)
    setBib('')
    toast(`Đã thêm ${res.data.result.name} vào bản đồ theo dõi.`)
  }

  return (
    <>
      <TopSheet>
        <div className="grid gap-3 lg:grid-cols-[360px_1fr]">
          <div className="on-iris flex flex-col rounded-[var(--radius-lg)] bg-iris p-6 text-white sm:p-7">
            <p className="text-[0.75rem] font-semibold tracking-[0.18em] text-on-iris-muted uppercase">Theo dõi VĐV</p>
            <h1 className="mt-2 text-[1.95rem] leading-[1.12] font-semibold sm:text-[2.2rem]">Bám sát từng mốc km qua Sài Gòn</h1>
            <p className="mt-3 text-[0.875rem] leading-relaxed text-on-iris-muted">Theo dõi trực tiếp mở lúc 03:30 ngày thi đấu. Hiện tại bạn có thể tua lại diễn biến mùa giải 2026 bằng cách nhập số BIB và kéo đồng hồ bên dưới.</p>
            <form onSubmit={add} noValidate className="mt-5">
              <label htmlFor="track-bib" className="text-[0.8125rem] font-medium">
                Số BIB VĐV
              </label>
              <div className="mt-1.5 flex gap-2">
                <input id="track-bib" inputMode="numeric" value={bib} onChange={(e) => setBib(e.target.value)} placeholder="VD: 1204" aria-invalid={!!addError || undefined} aria-describedby={addError ? 'track-bib-e' : undefined} className="h-11 min-w-0 flex-1 rounded-full border border-white/35 bg-white/12 px-4 text-sm text-white placeholder:text-white/75 focus:border-white focus:outline-none" />
                <Button type="submit" variant="light" loading={adding} icon={!adding ? <Plus aria-hidden className="size-4" /> : undefined}>
                  Thêm
                </Button>
              </div>
              {addError && (
                <p id="track-bib-e" role="alert" className="mt-2 rounded-[8px] bg-white px-3 py-2 text-[0.8rem] font-medium text-danger">
                  {addError}
                </p>
              )}
            </form>
            {entries.length > 0 && (
              <p className="mt-4 rounded-[var(--radius-sm)] bg-white/12 px-3 py-2 text-[0.8rem]">
                Số BIB 2027 của bạn ({entries.map((e) => `#${e.bib}`).join(', ')}) sẽ tự động kích hoạt tại đây vào sáng ngày thi đấu.
              </p>
            )}
            <div className="mt-auto pt-6">
              <p className="text-[0.75rem] text-on-iris-muted">Đồng hồ đường chạy</p>
              <p className="tabular text-[2.2rem] leading-none font-semibold">{clock(t)}</p>
              <p className="tabular text-[0.8rem] text-on-iris-muted">+{formatDuration(t, { hours: 'always' })} sau phát súng 03:30</p>
            </div>
          </div>
          <div className="relative overflow-hidden rounded-[var(--radius-lg)] bg-[#f3f4fd]">
            <CourseMap course={course} layers={[]} runners={mapRunners} label={`Bản đồ ${course.name} kèm vị trí VĐV đang theo dõi`} />
            {distances.length > 1 && (
              <div className="absolute top-3 left-3">
                <Segmented label="Cự ly hiển thị trên bản đồ" size="sm" className="bg-white/90 backdrop-blur" options={distances.map((d) => ({ id: d, label: findDistance(d)!.short }))} value={shown} onChange={setView} />
              </div>
            )}
          </div>
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-3 rounded-[var(--radius-lg)] bg-tint-2 p-4 sm:p-5">
          <Button onClick={() => (t >= maxT ? (setT(0), setPlaying(true)) : setPlaying((p) => !p))} icon={playing ? <Pause aria-hidden className="size-4" /> : <Play aria-hidden className="size-4" />} disabled={!list.length}>
            {playing ? 'Tạm dừng' : t >= maxT ? 'Phát lại từ đầu' : 'Phát mô phỏng'}
          </Button>
          <IconButton aria-label="Quay về giờ xuất phát 03:30" onClick={() => (setT(0), setPlaying(false))}>
            <RotateCcw className="size-4" />
          </IconButton>
          <label htmlFor="race-clock" className="sr-only">
            Đồng hồ đường chạy
          </label>
          <input id="race-clock" type="range" min={0} max={maxT} step={30} value={Math.min(t, maxT)} onChange={(e) => (setT(Number(e.target.value)), setPlaying(false))} aria-valuetext={`${clock(t)}, đã chạy ${formatDuration(t, { hours: 'always' })}`} className="h-10 min-w-40 flex-1 cursor-pointer accent-[var(--color-iris)]" />
        </div>
      </TopSheet>

      <PageSheet labelledBy="tracked-h" className="p-5 sm:p-8">
        <h2 id="tracked-h" className="text-[1.4rem] font-semibold">
          Danh sách VĐV đang theo dõi
        </h2>
        {tracked.length === 0 ? (
          <EmptyState
            className="mt-5"
            icon={<UserSearch className="size-5" />}
            title="Chưa có VĐV nào trong danh sách"
            body={
              <>
                Nhập số BIB ở khung bên trên, gắn sao ở trang <Link to="/results" className="font-medium text-iris-ink underline">Tra cứu kết quả</Link>, hoặc chọn nhanh một VĐV mùa 2026 bên dưới.
              </>
            }
            action={
              suggestions.loading ? (
                <Skeleton className="h-10 w-72" />
              ) : (
                <div className="flex flex-wrap justify-center gap-2">
                  {suggestions.data?.rows.slice(0, 3).map((r) => (
                    <Button key={r.bib} variant="outline" size="sm" onClick={() => (toggleTracked(r.bib), toast(`Đang theo dõi ${r.name}.`))}>
                      {r.name} · #{r.bib}
                    </Button>
                  ))}
                </div>
              )
            }
          />
        ) : (
          <ul className="mt-5 grid gap-3 md:grid-cols-2">
            {tracked.map((b, i) => {
              const r = runners[b]
              if (!r) return <li key={b}><Skeleton className="h-32" /></li>
              if (r === 'missing')
                return (
                  <li key={b}>
                    <Card className="flex items-center justify-between gap-3">
                      <p className="text-sm text-muted">Không tìm thấy BIB {b} trong dữ liệu mùa giải 2026.</p>
                      <IconButton aria-label={`Xóa BIB ${b}`} onClick={() => toggleTracked(b)}>
                        <Trash2 className="size-4" />
                      </IconButton>
                    </Card>
                  </li>
                )
              const d = findDistance(r.distance)!
              const km = Math.min(d.km, kmAt(r, t))
              const off = offsetFor(r)
              const done = t >= off + r.chip
              const nextSplit = r.splits.find((s) => off + s.time > t)
              return (
                <li key={b}>
                  <Card>
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <span aria-hidden className="size-3.5 rounded-full ring-3 ring-white" style={{ background: COLORS[i % COLORS.length] }} />
                        <div>
                          <Link to={`/results/${r.bib}`} className="inline-flex min-h-10 items-center font-semibold hover:text-iris-ink hover:underline">
                            {r.name}
                          </Link>
                          <p className="text-[0.78rem] text-muted">
                            #{r.bib} · {d.short} · {r.category}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-1">
                        {done ? <Tag tone="mint">Đã về đích</Tag> : t <= off ? <Tag tone="tint">Chờ xuất phát</Tag> : <Tag tone="iris">Đang chạy</Tag>}
                        <IconButton aria-label={`Bỏ theo dõi ${r.name}`} tone="ghost" onClick={() => toggleTracked(b)}>
                          <Trash2 className="size-4" />
                        </IconButton>
                      </div>
                    </div>
                    <Progress value={(km / d.km) * 100} label={`${r.name}: ${km.toFixed(1)} trên ${d.km.toFixed(1)} km`} className="mt-4" tone={done ? 'mint' : 'iris'} />
                    <dl className="mt-3 grid grid-cols-3 gap-2 text-[0.8rem]">
                      <div>
                        <dt className="text-muted">Đã chạy</dt>
                        <dd className="tabular font-semibold">{km.toFixed(1)} km</dd>
                      </div>
                      <div>
                        <dt className="text-muted">{done ? 'Thành tích' : 'Mốc tiếp theo'}</dt>
                        <dd className="tabular font-semibold">{done ? formatDuration(r.chip, { hours: 'always' }) : nextSplit ? `${nextSplit.km === d.km ? 'Đích' : `km ${nextSplit.km}`} lúc ${clock(off + nextSplit.time)}` : '—'}</dd>
                      </div>
                      <div>
                        <dt className="text-muted">Dự kiến về đích</dt>
                        <dd className="tabular font-semibold">{clock(off + r.chip)}</dd>
                      </div>
                    </dl>
                  </Card>
                </li>
              )
            })}
          </ul>
        )}
        {loadingRunners && <p className="mt-3 text-sm text-muted" aria-live="polite">Đang tải dữ liệu VĐV…</p>}
        {tracked.length > 0 && (
          <div className="mt-6">
            <ButtonLink to="/results" variant="soft">
              Tìm thêm VĐV khác
            </ButtonLink>
          </div>
        )}
      </PageSheet>
    </>
  )
}

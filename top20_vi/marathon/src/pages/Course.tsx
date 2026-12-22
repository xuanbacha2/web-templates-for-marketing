import { Mountain, Pause, Play, Ruler, Timer, TrendingUp } from 'lucide-react'
import { useReducedMotion } from 'motion/react'
import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router'

import { Button } from '../components/Button'
import { Card } from '../components/Cards'
import { Chip, Tag } from '../components/Chip'
import { CourseMap, ElevationProfile, STATION_COLORS } from '../components/CourseMap'
import { SectionTitle } from '../components/Layout'
import { Segmented } from '../components/Segmented'
import { PageSheet, TopSheet } from '../components/TopSheet'
import { COURSES, STATION_KINDS, type CourseId, type Station, type StationKind } from '../content'
import { elevationAt, getCourse, gradeAt, nextStation, profile, stats } from '../lib/course'
import { cx } from '../lib/cx'
import { useDocumentTitle } from '../lib/useDocumentTitle'
import { findDistance } from '../shared/race'

const COURSE_OPTIONS = COURSES.map((c) => ({ id: c.id, label: c.id === 'marathon' ? '42,2 km' : c.id === 'half' ? '21,1 km' : '10 km' }))

export function CoursePage() {
  useDocumentTitle('Bản đồ cung đường')
  const [params, setParams] = useSearchParams()
  const courseId = (COURSES.some((c) => c.id === params.get('course')) ? params.get('course') : 'marathon') as CourseId
  const course = getCourse(courseId)
  const initialKm = Math.min(course.km, Math.max(0, Number(params.get('km')) || 0))
  const [km, setKm] = useState(initialKm)
  const [layers, setLayers] = useState<StationKind[]>(['water', 'energy', 'medical', 'cheer'])
  const [selected, setSelected] = useState<Station | null>(null)
  const [playing, setPlaying] = useState(false)
  const reduce = useReducedMotion()

  useEffect(() => {
    setKm(Math.min(course.km, Math.max(0, Number(params.get('km')) || 0)))
    setSelected(null)
    setPlaying(false)
  }, [courseId])

  useEffect(() => {
    if (!playing) return
    const step = reduce ? course.km / 8 : course.km / 240
    const id = window.setInterval(
      () =>
        setKm((k) => {
          const n = Math.round((k + step) * 100) / 100
          if (n >= course.km) {
            setPlaying(false)
            return course.km
          }
          return n
        }),
      reduce ? 600 : 40,
    )
    return () => window.clearInterval(id)
  }, [playing, course.km, reduce])

  const data = useMemo(() => profile(course), [course])
  const s = useMemo(() => stats(course), [course])
  const distance = findDistance(course.id)!
  const elev = Math.round(elevationAt(course, km))
  const grade = gradeAt(course, km)
  const next = nextStation(course, km)
  const highlight = [...course.highlights].reverse().find((h) => h.km <= km + 0.3)
  const visibleStations = course.stations.filter((x) => layers.includes(x.kind)).sort((a, b) => a.km - b.km)

  const toggleLayer = (k: StationKind) => setLayers((l) => (l.includes(k) ? l.filter((x) => x !== k) : [...l, k]))
  const pick = (st: Station) => {
    setSelected(st)
    setKm(st.km)
    setPlaying(false)
  }

  return (
    <>
      <TopSheet>
        <div className="grid gap-3 lg:grid-cols-[340px_1fr]">
          <div className="on-iris flex flex-col rounded-[var(--radius-lg)] bg-iris p-6 text-white sm:p-7">
            <p className="text-[0.75rem] font-semibold tracking-[0.18em] text-on-iris-muted uppercase">Bản đồ cung đường</p>
            <h1 className="mt-2 text-[1.95rem] leading-[1.12] font-semibold sm:text-[2.25rem]">{course.name}</h1>
            <p className="mt-3 text-[0.875rem] leading-relaxed text-on-iris-muted">Kéo thanh độ cao hoặc bấm vào từng trạm nước để soi địa hình từ Dinh Độc Lập qua Cầu Ba Son tới Empire City Thủ Thiêm.</p>
            <Segmented
              label="Chọn cự ly"
              size="sm"
              tone="iris"
              className="mt-5 self-start"
              options={COURSE_OPTIONS}
              value={courseId}
              onChange={(v) => setParams(v === 'marathon' ? {} : { course: v }, { replace: true })}
            />
            <dl className="mt-6 grid grid-cols-2 gap-3">
              {[
                { icon: Ruler, label: 'Cự ly', value: `${course.km.toLocaleString('vi-VN', { maximumFractionDigits: 3 })} km` },
                { icon: TrendingUp, label: 'Tổng độ cao', value: `${s.gain} m` },
                { icon: Mountain, label: 'Đỉnh cầu cao nhất', value: `${s.max} m` },
                { icon: Timer, label: 'Cut-off time', value: distance.cutoff },
              ].map((x) => (
                <div key={x.label} className="rounded-[var(--radius-md)] bg-iris-deep p-3">
                  <dt className="flex items-center gap-1.5 text-[0.72rem] text-on-iris-muted">
                    <x.icon aria-hidden className="size-3.5" /> {x.label}
                  </dt>
                  <dd className="tabular mt-1 text-[1.05rem] font-semibold">{x.value}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-auto pt-6">
              <Button variant="light" onClick={() => (km >= course.km ? (setKm(0), setPlaying(true)) : setPlaying((p) => !p))} icon={playing ? <Pause aria-hidden className="size-4" /> : <Play aria-hidden className="size-4" />}>
                {playing ? 'Tạm dừng mô phỏng' : km >= course.km ? 'Chạy lại lộ trình' : 'Mô phỏng đường chạy'}
              </Button>
            </div>
          </div>
          <div className="relative overflow-hidden rounded-[var(--radius-lg)] bg-[#f3f4fd]">
            <CourseMap course={course} km={km} layers={layers} selected={selected} onSelect={pick} />
            <div className="absolute top-3 left-3 flex flex-wrap gap-1.5 sm:top-4 sm:left-4">
              <Tag tone="ink" className="tabular">
                {km.toFixed(1)} km
              </Tag>
              <Tag tone="tint" className="tabular">
                Cao độ {elev} m
              </Tag>
            </div>
          </div>
        </div>

        <div className="mt-3 rounded-[var(--radius-lg)] bg-tint-2 p-4 sm:p-6">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 className="text-[1.05rem] font-semibold">Biểu đồ độ cao &amp; Dốc cầu</h2>
              <p className="text-[0.8rem] text-muted">
                Tổng leo {s.gain} m · đổ dốc {s.loss} m · thấp nhất {s.min} m
              </p>
            </div>
            <div className="flex flex-wrap gap-2" role="group" aria-label="Lớp hiển thị trên bản đồ">
              {STATION_KINDS.map((k) => (
                <Chip key={k.id} pressed={layers.includes(k.id)} swatch={STATION_COLORS[k.id]} onClick={() => toggleLayer(k.id)}>
                  {k.label}
                </Chip>
              ))}
            </div>
          </div>
          <ElevationProfile course={course} data={data} km={km} onScrub={(k) => (setKm(k), setPlaying(false), setSelected(null))} stations={visibleStations} className="mt-4" />
          <label htmlFor="km-range" className="sr-only">
            Vị trí trên cung đường (km)
          </label>
          <input
            id="km-range"
            type="range"
            min={0}
            max={course.km}
            step={0.1}
            value={km}
            onChange={(e) => (setKm(Number(e.target.value)), setPlaying(false), setSelected(null))}
            aria-valuetext={`${km.toFixed(1)} kilômét, độ cao ${elev} mét`}
            className="mt-5 h-10 w-full cursor-pointer accent-[var(--color-iris)]"
          />
          <div className="mt-3 grid gap-3 sm:grid-cols-4" aria-live="polite">
            <Readout label="Vị trí hiện tại" value={`${km.toFixed(1)} km`} />
            <Readout label="Cao độ" value={`${elev} m`} />
            <Readout label="Độ dốc" value={`${grade > 0 ? '+' : ''}${grade.toFixed(1)}%`} tone={grade > 1.5 ? 'up' : grade < -1.5 ? 'down' : undefined} />
            <Readout label="Trạm tiếp sức kế tiếp" value={next ? `${next.name.split(' · ')[0]} (km ${next.km})` : 'Về đích Empire City'} />
          </div>
        </div>
      </TopSheet>

      <PageSheet labelledBy="stations-h" className="p-5 sm:p-8">
        <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <SectionTitle id="stations-h" align="left">
              Các trạm tiếp sức &amp; y tế
            </SectionTitle>
            <p className="mt-2 text-sm text-muted">Chọn bất kỳ trạm nào để định vị ngay trên bản đồ TP.HCM.</p>
            {visibleStations.length === 0 ? (
              <p className="mt-6 rounded-[var(--radius-md)] bg-tint-2 p-5 text-sm text-muted">Bạn đang ẩn toàn bộ lớp trạm. Hãy bật lại ít nhất một loại trạm ở phía trên biểu đồ độ cao.</p>
            ) : (
              <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                {visibleStations.map((st, i) => {
                  const isSel = selected?.km === st.km && selected.kind === st.kind
                  return (
                    <li key={`${st.kind}-${st.km}-${i}`}>
                      <button type="button" aria-pressed={isSel} onClick={() => pick(st)} className={cx('flex min-h-14 w-full items-center gap-3 rounded-[var(--radius-md)] border px-3.5 py-2.5 text-left transition-colors', isSel ? 'border-iris bg-tint-2' : 'border-line bg-white hover:border-iris-soft')}>
                        <span aria-hidden className="size-3 shrink-0 rounded-full" style={{ background: STATION_COLORS[st.kind] }} />
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-[0.85rem] font-medium">{st.name}</span>
                          <span className="block text-[0.75rem] text-muted">{STATION_KINDS.find((k) => k.id === st.kind)!.detail}</span>
                        </span>
                        <span className="tabular text-[0.8rem] font-semibold text-iris-ink">{st.km} km</span>
                      </button>
                    </li>
                  )
                })}
              </ul>
            )}
          </div>
          <div>
            <h2 className="text-[1.4rem] font-semibold">Điểm nhấn cung đường TP.HCM</h2>
            <ol className="mt-5 space-y-3">
              {course.highlights.map((h) => (
                <li key={h.title}>
                  <Card className={cx('flex gap-4 p-4 sm:p-5', highlight?.title === h.title && 'border-iris shadow-[0_0_0_1px_var(--color-iris)]')}>
                    <button type="button" onClick={() => (setKm(h.km), setSelected(null), setPlaying(false))} className="tabular grid size-12 shrink-0 place-items-center rounded-full bg-tint text-[0.8rem] font-semibold text-iris-ink hover:bg-iris hover:text-white" aria-label={`Đi tới mốc ${h.title}, km ${h.km}`}>
                      {h.km}
                    </button>
                    <div>
                      <h3 className="font-semibold">{h.title}</h3>
                      <p className="mt-1 text-[0.85rem] text-muted">{h.body}</p>
                    </div>
                  </Card>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </PageSheet>
    </>
  )
}

function Readout({ label, value, tone }: { label: string; value: string; tone?: 'up' | 'down' }) {
  return (
    <div className="rounded-[var(--radius-md)] bg-white px-4 py-3 shadow-[var(--shadow-card)]">
      <div className="text-[0.72rem] text-muted">{label}</div>
      <div className={cx('tabular mt-0.5 truncate text-[0.95rem] font-semibold', tone === 'up' && 'text-danger', tone === 'down' && 'text-mint-ink')}>{value}</div>
    </div>
  )
}

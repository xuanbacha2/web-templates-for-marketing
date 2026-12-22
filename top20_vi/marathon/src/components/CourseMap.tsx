import { useLayoutEffect, useMemo, useRef, useState, type KeyboardEvent } from 'react'

import { MAP_LABELS, type Course, type Station, type StationKind } from '../content'
import { smoothPath } from '../lib/course'
import { cx } from '../lib/cx'

export const STATION_COLORS: Record<StationKind, string> = { water: '#2f7fd8', energy: '#e8a33a', medical: '#c42a3c', cheer: '#2f9e74' }

type Pt = { x: number; y: number }
export type MapRunner = { id: string; km: number; label: string; color: string; finished?: boolean }

/** Measures a hidden copy of the route so markers can be placed by distance. */
function useRouteGeometry(d: string, km: number) {
  const ref = useRef<SVGPathElement>(null)
  const [geo, setGeo] = useState<{ length: number; at: (k: number) => Pt } | null>(null)
  useLayoutEffect(() => {
    const el = ref.current
    if (!el || typeof el.getTotalLength !== 'function') return
    const length = el.getTotalLength()
    setGeo({
      length,
      at: (k: number) => {
        const p = el.getPointAtLength(Math.max(0, Math.min(1, k / km)) * length)
        return { x: p.x, y: p.y }
      },
    })
  }, [d, km])
  return [ref, geo] as const
}

function StationGlyph({ kind }: { kind: StationKind }) {
  switch (kind) {
    case 'water':
      return <path d="M0 -5.5c2.6 3.4 4 5.4 4 7.2a4 4 0 0 1-8 0c0-1.8 1.4-3.8 4-7.2z" fill="#fff" />
    case 'energy':
      return <path d="M1 -6L-3.5 1H0l-1 5 4.5-7H0z" fill="#fff" />
    case 'medical':
      return <path d="M-1.5 -5h3v3.5H5v3H1.5V5h-3V1.5H-5v-3h3.5z" fill="#fff" />
    case 'cheer':
      return <path d="M0 -5l1.5 3.2 3.5.4-2.6 2.4.7 3.5L0 2.8-3.1 4.5l.7-3.5L-5-1.4l3.5-.4z" fill="#fff" />
  }
}

export function CourseMap({
  course,
  km,
  layers,
  selected,
  onSelect,
  runners,
  className,
  label,
}: {
  course: Course
  km?: number
  layers: StationKind[]
  selected?: Station | null
  onSelect?: (s: Station) => void
  runners?: MapRunner[]
  className?: string
  label?: string
}) {
  const d = useMemo(() => smoothPath(course.points), [course])
  const [pathRef, geo] = useRouteGeometry(d, course.km)
  const stations = course.stations.filter((s) => layers.includes(s.kind))
  const kmMarks = useMemo(() => {
    const step = course.km > 30 ? 5 : course.km > 15 ? 5 : 2
    const out: number[] = []
    for (let k = step; k < course.km - 0.5; k += step) out.push(k)
    return out
  }, [course])
  const here = geo && km !== undefined ? geo.at(km) : null
  const progress = geo && km !== undefined ? (km / course.km) * geo.length : 0
  const start = course.points[0]
  const finish = course.points[course.points.length - 1]

  const onKey = (e: KeyboardEvent, s: Station) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      onSelect?.(s)
    }
  }

  return (
    <svg viewBox="0 0 1000 640" role="group" aria-label={label ?? `Bản đồ cung đường ${course.name}`} className={cx('block h-auto w-full select-none', className)}>
      <defs>
        <pattern id="hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="8" stroke="#c4d3f7" strokeWidth="2" />
        </pattern>
      </defs>
      {/* land */}
      <rect width="1000" height="640" fill="#f3f4fd" />
      {/* streets */}
      <g stroke="#ffffff" strokeWidth="7" strokeLinecap="round" fill="none" opacity="0.95">
        <path d="M40 300 L980 290" />
        <path d="M60 210 L960 180" />
        <path d="M120 40 L210 620" />
        <path d="M420 40 L440 320" />
        <path d="M700 40 L680 320" />
        <path d="M40 520 L560 500" />
        <path d="M520 80 L860 120" />
      </g>
      <g stroke="#ffffff" strokeWidth="3" fill="none" opacity="0.9">
        <path d="M40 250 L980 236" />
        <path d="M300 40 L330 300" />
        <path d="M560 40 L560 300" />
        <path d="M840 60 L820 300" />
        <path d="M40 580 L520 560" />
      </g>
      {/* parks */}
      <path d="M95 75 C140 40 300 45 345 85 C375 120 360 200 330 215 C260 235 170 225 125 190 C90 160 80 110 95 75 Z" fill="#d5ecd9" />
      <path d="M720 520 C760 500 800 505 820 530 C830 560 800 590 760 590 C730 585 710 550 720 520 Z" fill="#d5ecd9" />
      {/* nước: sông Sài Gòn */}
      <path d="M250 348 C330 340 470 344 600 344 L1000 336 L1000 640 L700 640 C700 600 690 560 650 520 C620 488 580 482 520 480 C430 478 330 478 270 470 C215 462 190 430 196 400 C200 372 220 352 250 348 Z" fill="#b9c8f6" />
      <path d="M250 348 C330 340 470 344 600 344 L1000 336 L1000 640 L700 640 C700 600 690 560 650 520 C620 488 580 482 520 480 C430 478 330 478 270 470 C215 462 190 430 196 400 C200 372 220 352 250 348 Z" fill="url(#hatch)" opacity="0.35" />
      {/* peninsula */}
      <path d="M640 470 C700 470 760 478 840 500 C900 516 950 530 970 556 C985 580 960 604 920 604 C860 600 800 580 740 556 C690 540 650 520 640 470 Z" fill="#f3f4fd" />
      {/* tháp Empire City */}
      <g transform="translate(952 566)">
        <circle r="10" fill="#fff" stroke="#5a53b4" strokeWidth="2" />
        <path d="M-3 5 L-2 -5 L2 -5 L3 5 Z" fill="#5a53b4" />
      </g>
      {/* bridge */}
      <g>
        <rect x="604" y="338" width="30" height="118" rx="6" fill="#e6e8f7" stroke="#a7acd7" strokeWidth="2" />
      </g>
      {/* labels */}
      {MAP_LABELS.map((l) => (
        <text
          key={l.text}
          x={l.x}
          y={l.y}
          textAnchor="middle"
          className={cx('font-sans', l.kind === 'water' ? 'fill-[#3e4f99] text-[17px] italic' : l.kind === 'park' ? 'fill-[#1d7352] text-[15px] font-semibold' : 'fill-[#4b4c63] text-[15px] font-semibold')}
          style={{ letterSpacing: l.kind === 'water' ? '0.12em' : undefined }}
        >
          {l.text}
        </text>
      ))}

      {/* route */}
      <path d={d} fill="none" stroke="#fff" strokeWidth="16" strokeLinecap="round" strokeLinejoin="round" />
      <path ref={pathRef} d={d} fill="none" stroke="#8c86d6" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
      {geo && km !== undefined && <path d={d} fill="none" stroke="#463f9c" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" strokeDasharray={`${progress} ${geo.length}`} />}

      {/* km marks */}
      {geo &&
        kmMarks.map((k) => {
          const p = geo.at(k)
          return (
            <g key={k} transform={`translate(${p.x} ${p.y})`} aria-hidden>
              <circle r="9" fill="#fff" stroke="#5a53b4" strokeWidth="2" />
              <text y="3.5" textAnchor="middle" className="fill-[#1c1c2b] font-sans text-[9px] font-semibold">
                {k}
              </text>
            </g>
          )
        })}

      {/* xuất phát / về đích */}
      <g transform={`translate(${start[0]} ${start[1]})`} aria-hidden>
        <rect x="-44" y="16" width="88" height="24" rx="12" fill="#1c1c2b" />
        <text y="32" textAnchor="middle" className="fill-white font-sans text-[11px] font-semibold">
          Xuất phát
        </text>
        <circle r="8" fill="#1c1c2b" stroke="#fff" strokeWidth="3" />
      </g>
      <g transform={`translate(${finish[0]} ${finish[1]})`} aria-hidden>
        <rect x="-40" y="-46" width="80" height="24" rx="12" fill="#5a53b4" />
        <text y="-30" textAnchor="middle" className="fill-white font-sans text-[11px] font-semibold">
          Về đích
        </text>
        <rect x="-7" y="-7" width="14" height="14" fill="#fff" stroke="#1c1c2b" strokeWidth="2" />
      </g>

      {/* stations */}
      {geo &&
        stations.map((s, i) => {
          const p = geo.at(s.km)
          const offset = s.kind === 'water' ? { x: 0, y: -22 } : s.kind === 'energy' ? { x: 22, y: -8 } : s.kind === 'medical' ? { x: -22, y: -8 } : { x: 0, y: 24 }
          const isSel = selected && selected.km === s.km && selected.kind === s.kind
          return (
            <g
              key={`${s.kind}-${s.km}-${i}`}
              transform={`translate(${p.x + offset.x} ${p.y + offset.y})`}
              role={onSelect ? 'button' : undefined}
              tabIndex={onSelect ? 0 : undefined}
              aria-label={onSelect ? `${s.name}, ${s.km} km` : undefined}
              aria-pressed={onSelect ? !!isSel : undefined}
              onClick={() => onSelect?.(s)}
              onKeyDown={(e) => onKey(e, s)}
              className={cx('map-marker', onSelect && 'cursor-pointer')}
            >
              <line x1="0" y1="0" x2={-offset.x * 0.55} y2={-offset.y * 0.55} stroke={STATION_COLORS[s.kind]} strokeWidth="2" />
              {isSel && <circle r="17" fill="none" stroke={STATION_COLORS[s.kind]} strokeWidth="3" opacity="0.5" />}
              <circle r="11" fill={STATION_COLORS[s.kind]} stroke="#fff" strokeWidth="2.5" />
              <StationGlyph kind={s.kind} />
            </g>
          )
        })}

      {/* current position */}
      {here && (
        <g transform={`translate(${here.x} ${here.y})`} aria-hidden>
          <circle r="16" fill="#5a53b4" opacity="0.18" />
          <circle r="8.5" fill="#463f9c" stroke="#fff" strokeWidth="3.5" />
        </g>
      )}

      {/* tracked runners */}
      {geo &&
        runners?.map((r) => {
          const p = geo.at(r.km)
          return (
            <g key={r.id} transform={`translate(${p.x} ${p.y})`} aria-hidden>
              {!r.finished && <circle r="14" fill={r.color} opacity="0.22" className="origin-center animate-[pulse-ring_1.8s_ease-out_infinite]" style={{ transformBox: 'fill-box' }} />}
              <circle r="9" fill={r.color} stroke="#fff" strokeWidth="3" />
              <rect x="12" y="-24" width={r.label.length * 7 + 14} height="20" rx="10" fill="#1c1c2b" />
              <text x="19" y="-10" className="fill-white font-sans text-[11px] font-semibold">
                {r.label}
              </text>
            </g>
          )
        })}
    </svg>
  )
}

/** Elevation profile with a scrubbable cursor. */
export function ElevationProfile({ course, data, km, onScrub, stations, className }: { course: Course; data: { km: number; m: number }[]; km: number; onScrub?: (km: number) => void; stations?: Station[]; className?: string }) {
  const W = 1000
  const H = 190
  const pad = { t: 14, b: 30 }
  const max = Math.max(60, ...data.map((p) => p.m))
  const x = (k: number) => (k / course.km) * W
  const y = (m: number) => pad.t + (1 - m / max) * (H - pad.t - pad.b)
  const line = data.map((p, i) => `${i ? 'L' : 'M'}${x(p.km).toFixed(1)} ${y(p.m).toFixed(1)}`).join(' ')
  const area = `${line} L${W} ${H - pad.b} L0 ${H - pad.b} Z`
  const done = data.filter((p) => p.km <= km)
  const doneArea = done.length > 1 ? `${done.map((p, i) => `${i ? 'L' : 'M'}${x(p.km).toFixed(1)} ${y(p.m).toFixed(1)}`).join(' ')} L${x(km)} ${H - pad.b} L0 ${H - pad.b} Z` : ''
  const ticks: number[] = []
  const step = course.km > 30 ? 5 : course.km > 15 ? 5 : 2
  for (let k = 0; k <= course.km; k += step) ticks.push(k)
  const cur = data.reduce((a, b) => (Math.abs(b.km - km) < Math.abs(a.km - km) ? b : a), data[0])
  const scrub = (clientX: number, el: SVGSVGElement) => {
    const r = el.getBoundingClientRect()
    const k = Math.max(0, Math.min(course.km, ((clientX - r.left) / r.width) * course.km))
    onScrub?.(Math.round(k * 10) / 10)
  }
  return (
    <div className={cx('relative', className)}>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        preserveAspectRatio="none"
        aria-hidden
        className={cx('block h-[170px] w-full touch-none', onScrub && 'cursor-crosshair')}
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId)
          scrub(e.clientX, e.currentTarget)
        }}
        onPointerMove={(e) => (e.buttons || e.pointerType === 'mouse') && scrub(e.clientX, e.currentTarget)}
      >
        <defs>
          <linearGradient id="elev" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#8c86d6" stopOpacity="0.55" />
            <stop offset="1" stopColor="#8c86d6" stopOpacity="0.05" />
          </linearGradient>
        </defs>
        {[0.25, 0.5, 0.75].map((f) => (
          <line key={f} x1="0" x2={W} y1={pad.t + f * (H - pad.t - pad.b)} y2={pad.t + f * (H - pad.t - pad.b)} stroke="#dcdff3" strokeDasharray="4 6" vectorEffect="non-scaling-stroke" />
        ))}
        <path d={area} fill="url(#elev)" />
        {doneArea && <path d={doneArea} fill="#5a53b4" opacity="0.35" />}
        <path d={line} fill="none" stroke="#5a53b4" strokeWidth="2.5" vectorEffect="non-scaling-stroke" />
        <line x1="0" x2={W} y1={H - pad.b} y2={H - pad.b} stroke="#b9bde3" vectorEffect="non-scaling-stroke" />
        <line x1={x(km)} x2={x(km)} y1={pad.t - 6} y2={H - pad.b} stroke="#1c1c2b" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
      </svg>
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <span className="absolute size-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white bg-iris-deep shadow" style={{ left: `${(x(km) / W) * 100}%`, top: `${(y(cur.m) / H) * 100}%` }} />
        {stations?.map((s, i) => (
          <span key={i} className="absolute size-1.5 -translate-x-1/2 rounded-full" style={{ left: `${(x(s.km) / W) * 100}%`, top: `${((H - pad.b + 5) / H) * 100}%`, background: STATION_COLORS[s.kind] }} />
        ))}
        {ticks.map((k) => (
          <span key={k} className="absolute bottom-0 text-[0.7rem] text-muted tabular" style={{ left: `${(x(k) / W) * 100}%`, transform: `translateX(${k === 0 ? 0 : k + step > course.km ? -100 : -50}%)` }}>
            {k}
          </span>
        ))}
      </div>
    </div>
  )
}

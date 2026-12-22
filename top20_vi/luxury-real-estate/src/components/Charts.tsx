import { useState } from 'react'

import { cx } from '../lib/cx'

/**
 * Price-index lines. The highlighted series is drawn in signal red, the rest in
 * light grey for context. Hovering or focusing the chart shows the month's value.
 */
export function LineChart({
  series,
  labels,
  highlight,
  height = 280,
  className,
  title,
}: {
  series: { id: string; name: string; values: number[] }[]
  labels: string[]
  highlight: string
  height?: number
  className?: string
  title: string
}) {
  const [hover, setHover] = useState<number | null>(null)
  const all = series.flatMap((s) => s.values)
  const min = Math.floor(Math.min(...all) - 0.5)
  const max = Math.ceil(Math.max(...all) + 0.5)
  const W = 600
  const H = height
  const pad = { l: 34, r: 12, t: 12, b: 26 }
  const x = (i: number) => pad.l + (i / (labels.length - 1)) * (W - pad.l - pad.r)
  const y = (v: number) => pad.t + (1 - (v - min) / (max - min)) * (H - pad.t - pad.b)
  const path = (vals: number[]) => vals.map((v, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)} ${y(v).toFixed(1)}`).join('')
  const ticks = Array.from({ length: 5 }, (_, i) => min + ((max - min) * i) / 4)
  const hi = series.find((s) => s.id === highlight) ?? series[0]
  const last = hi.values[hi.values.length - 1]
  const idx = hover ?? labels.length - 1
  return (
    <figure className={cx('relative', className)}>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="w-full overflow-visible"
        role="img"
        aria-label={`${title}. ${hi.name} ends at ${last.toFixed(1)}, ${(last - 100).toFixed(1)}% on a year ago.`}
        onPointerMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect()
          const px = ((e.clientX - r.left) / r.width) * W
          const i = Math.round(((px - pad.l) / (W - pad.l - pad.r)) * (labels.length - 1))
          setHover(Math.max(0, Math.min(labels.length - 1, i)))
        }}
        onPointerLeave={() => setHover(null)}
      >
        {ticks.map((t) => (
          <g key={t}>
            <line x1={pad.l} x2={W - pad.r} y1={y(t)} y2={y(t)} stroke="#d3d0ca" strokeWidth="1" />
            <text x={pad.l - 8} y={y(t) + 4} textAnchor="end" className="fill-[#5a5853] text-[11px] tabular">
              {t.toFixed(0)}
            </text>
          </g>
        ))}
        {labels.map((m, i) => (
          <text key={m} x={x(i)} y={H - 6} textAnchor="middle" className="fill-[#5a5853] text-[11px]">
            {m}
          </text>
        ))}
        {series
          .filter((s) => s.id !== hi.id)
          .map((s) => (
            <path key={s.id} d={path(s.values)} fill="none" stroke="#bdb9b2" strokeWidth="1.25" />
          ))}
        <path d={path(hi.values)} fill="none" stroke="#141414" strokeWidth="2.5" className="chart-line" />
        <line x1={x(idx)} x2={x(idx)} y1={pad.t} y2={H - pad.b} stroke="#141414" strokeDasharray="2 3" />
        <circle cx={x(idx)} cy={y(hi.values[idx])} r="5" fill="#e04a33" stroke="#141414" strokeWidth="1.5" />
      </svg>
      <figcaption className="mt-3 flex items-baseline justify-between gap-4 text-sm text-muted">
        <span>{title}</span>
        <span className="tabular text-ink" aria-live="polite">
          {labels[idx]}: <strong className="font-medium">{hi.values[idx].toFixed(1)}</strong>
        </span>
      </figcaption>
    </figure>
  )
}

/** Horizontal bars with the value at the end. */
export function BarList({ rows, format, className }: { rows: { id: string; label: string; value: number; active?: boolean }[]; format: (n: number) => string; className?: string }) {
  const max = Math.max(...rows.map((r) => Math.abs(r.value)))
  return (
    <ul className={cx('space-y-3', className)}>
      {rows.map((r) => (
        <li key={r.id} className="grid grid-cols-[9rem_1fr_auto] items-center gap-3 text-sm sm:grid-cols-[11rem_1fr_5rem]">
          <span className={cx('truncate', r.active && 'font-medium')}>{r.label}</span>
          <span className="h-3 bg-stone" aria-hidden>
            <span className={cx('block h-full transition-[width] duration-700', r.active ? 'bg-signal' : 'bg-ink')} style={{ width: `${(Math.abs(r.value) / max) * 100}%` }} />
          </span>
          <span className="text-right tabular">{format(r.value)}</span>
        </li>
      ))}
    </ul>
  )
}

/** A tiny line for table rows. */
export function Sparkline({ values, className }: { values: number[]; className?: string }) {
  const min = Math.min(...values)
  const max = Math.max(...values)
  const pts = values.map((v, i) => `${(i / (values.length - 1)) * 80},${22 - ((v - min) / (max - min || 1)) * 20}`).join(' ')
  const up = values[values.length - 1] >= values[0]
  return (
    <svg viewBox="0 0 80 24" className={cx('h-6 w-20', className)} aria-hidden>
      <polyline points={pts} fill="none" stroke={up ? '#141414' : '#b52b18'} strokeWidth="1.5" />
    </svg>
  )
}

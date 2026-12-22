import { useId } from 'react'
import { useNavigate } from 'react-router'

import { LOCATIONS, LOCATIONS_COPY, type Location } from '../content'
import { cx } from '../lib/cx'

// A dotted outline of the lower 48 states, drawn from a coarse lon/lat
// polygon. Simple equirectangular projection, scaled for latitude.
const OUTLINE: [number, number][] = [
  [-124.7, 48.4], [-122.8, 49], [-95.2, 49], [-94.8, 49.4], [-89.6, 48], [-84.6, 46.5], [-82.5, 43], [-79, 43.3], [-76.5, 44.2],
  [-74.7, 45], [-71.5, 45], [-69.2, 47.4], [-67.8, 47.1], [-67, 44.8], [-70.2, 43.6], [-70.6, 41.6], [-74, 40.6], [-74.9, 38.9],
  [-76, 37], [-75.5, 35.2], [-77.9, 33.9], [-81, 32], [-81.4, 30.4], [-80, 26.8], [-80.4, 25.2], [-81.8, 26.1], [-82.7, 28.2],
  [-84.3, 30], [-86, 30.4], [-89.6, 30.2], [-89.4, 29], [-91.5, 29.5], [-94, 29.6], [-97.2, 27.7], [-97.4, 25.9], [-99.5, 27.6],
  [-101.4, 29.8], [-103.3, 29], [-104.7, 30], [-106.5, 31.8], [-108.2, 31.3], [-111, 31.3], [-114.8, 32.5], [-117.1, 32.5],
  [-118.5, 34], [-120.6, 34.6], [-121.9, 36.6], [-122.5, 37.8], [-123.8, 39.8], [-124.2, 42], [-124.1, 46.2],
]
const K = Math.cos((38 * Math.PI) / 180)
const W = 58 * K * 10
const H = 25 * 10
const project = (lon: number, lat: number) => [(lon + 125) * K * 10, (49.6 - lat) * 10] as const
const PATH = `M${OUTLINE.map(([lo, la]) => project(lo, la).join(' ')).join('L')}Z`

// Label offsets so the two New York rooms don't collide.
const LABEL: Record<string, { dx: number; dy: number; anchor: 'start' | 'end' | 'middle' }> = {
  'east-village': { dx: -6, dy: -15, anchor: 'middle' },
  williamsburg: { dx: 8, dy: 16, anchor: 'start' },
  'west-loop': { dx: -12, dy: 4, anchor: 'end' },
  'east-austin': { dx: 10, dy: 4, anchor: 'start' },
  'silver-lake': { dx: 10, dy: 4, anchor: 'start' },
  'capitol-hill': { dx: 10, dy: 4, anchor: 'start' },
}

export function CityMap({
  locations = LOCATIONS,
  active,
  onHover,
  className,
  compact,
}: {
  locations?: Location[]
  active?: string | null
  onHover?: (slug: string | null) => void
  className?: string
  compact?: boolean
}) {
  const id = useId()
  const navigate = useNavigate()
  const shown = new Set(locations.map((l) => l.slug))
  return (
    <svg viewBox={`-20 -14 ${W + 60} ${H + 28}`} role="img" aria-labelledby={`${id}-t`} className={cx('h-auto w-full', className)}>
      <title id={`${id}-t`}>{LOCATIONS_COPY.mapLabel}</title>
      <defs>
        <pattern id={`${id}-dots`} width="7" height="7" patternUnits="userSpaceOnUse">
          <circle cx="3.5" cy="3.5" r="1.25" fill="var(--color-line-strong)" />
        </pattern>
        <clipPath id={`${id}-clip`}>
          <path d={PATH} />
        </clipPath>
      </defs>
      <rect x="-20" y="-14" width={W + 60} height={H + 28} fill={`url(#${id}-dots)`} clipPath={`url(#${id}-clip)`} />
      {LOCATIONS.map((l) => {
        const [x, y] = project(l.lon, l.lat)
        const on = shown.has(l.slug)
        const isActive = active === l.slug
        const lab = LABEL[l.slug]
        return (
          <g
            key={l.slug}
            className={cx('transition-opacity duration-[var(--duration-base)]', on ? 'cursor-pointer' : 'opacity-25')}
            onMouseEnter={() => onHover?.(l.slug)}
            onMouseLeave={() => onHover?.(null)}
            onClick={() => on && navigate(`/locations/${l.slug}`)}
            aria-hidden
          >
            <circle cx={x} cy={y} r={isActive ? 14 : 9} fill="var(--color-ember)" opacity={0.16} className="transition-all duration-[var(--duration-base)]" />
            <circle cx={x} cy={y} r={isActive ? 5.5 : 4} fill={isActive ? 'var(--color-ember)' : 'var(--color-ink)'} className="transition-all duration-[var(--duration-base)]" />
            {!compact && (
              <text
                x={x + lab.dx}
                y={y + lab.dy}
                textAnchor={lab.anchor}
                className="font-sans"
                fontSize="11"
                fontWeight={isActive ? 600 : 500}
                fill="var(--color-ink)"
              >
                {l.city === 'New York' || l.city === 'Brooklyn' ? l.name : l.city}
              </text>
            )}
          </g>
        )
      })}
    </svg>
  )
}

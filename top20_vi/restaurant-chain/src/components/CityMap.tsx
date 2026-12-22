import { useId } from 'react'
import { useNavigate } from 'react-router'

import { LOCATIONS, LOCATIONS_COPY, type Location } from '../content'
import { cx } from '../lib/cx'

// Đường viền lục địa Việt Nam lược hoá, chiếu đơn giản theo kinh/vĩ độ.
const OUTLINE: [number, number][] = [
  [102.1, 22.5], [103.0, 22.7], [104.0, 22.8], [105.3, 23.3], [106.7, 22.9], [107.4, 22.2], [108.3, 21.6],
  [108.0, 21.2], [107.1, 20.9], [106.5, 20.5], [106.2, 19.8], [105.8, 19.0], [106.5, 18.0], [107.2, 17.2],
  [108.1, 16.5], [108.8, 15.8], [109.3, 14.5], [109.2, 13.2], [109.4, 12.2], [109.1, 11.2], [108.5, 10.5],
  [107.5, 10.2], [106.8, 9.6], [106.2, 9.0], [105.2, 8.6], [104.8, 8.7], [104.5, 10.0], [104.8, 10.8],
  [105.5, 11.5], [105.0, 12.0], [105.5, 13.0], [106.0, 13.8], [105.5, 14.5], [105.0, 15.0], [105.6, 15.8],
  [106.3, 16.5], [106.6, 17.2], [106.2, 18.0], [105.5, 18.8], [105.0, 19.5], [104.5, 20.0], [103.8, 20.5],
  [103.0, 21.0], [102.5, 21.6],
]
const X0 = 102
const Y0 = 23.6
const S = 10
const project = (lon: number, lat: number) => [(lon - X0) * S + 10, (Y0 - lat) * S] as const
const pts = OUTLINE.map(([lo, la]) => project(lo, la))
const xs = pts.map((p) => p[0])
const ys = pts.map((p) => p[1])
const MINX = Math.min(...xs)
const MINY = Math.min(...ys)
const MAXX = Math.max(...xs)
const MAXY = Math.max(...ys)
const W = MAXX - MINX + 80
const H = MAXY - MINY + 70
const PATH = `M${pts.map(([x, y]) => `${(x - MINX + 30).toFixed(1)} ${(y - MINY + 24).toFixed(1)}`).join('L')}Z`

// Độ lệch nhãn để các chi nhánh gần nhau không đè chữ.
const LABEL: Record<string, { dx: number; dy: number; anchor: 'start' | 'end' | 'middle' }> = {
  'east-village': { dx: 10, dy: 4, anchor: 'start' },
  williamsburg: { dx: 10, dy: 16, anchor: 'start' },
  'west-loop': { dx: -10, dy: 4, anchor: 'end' },
  'east-austin': { dx: 10, dy: 4, anchor: 'start' },
  'silver-lake': { dx: 10, dy: -6, anchor: 'start' },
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
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-labelledby={`${id}-t`} className={cx('h-auto w-full', className)}>
      <title id={`${id}-t`}>{LOCATIONS_COPY.mapLabel}</title>
      <defs>
        <pattern id={`${id}-dots`} width="7" height="7" patternUnits="userSpaceOnUse">
          <circle cx="3.5" cy="3.5" r="1.25" fill="var(--color-line-strong)" />
        </pattern>
        <clipPath id={`${id}-clip`}>
          <path d={PATH} />
        </clipPath>
      </defs>
      <rect x="0" y="0" width={W} height={H} fill={`url(#${id}-dots)`} clipPath={`url(#${id}-clip)`} />
      {LOCATIONS.map((l) => {
        const [x, y] = project(l.lon, l.lat)
        const px = x - MINX + 30
        const py = y - MINY + 24
        const on = shown.has(l.slug)
        const isActive = active === l.slug
        const lab = LABEL[l.slug] ?? { dx: 10, dy: 4, anchor: 'start' as const }
        return (
          <g
            key={l.slug}
            className={cx('transition-opacity duration-[var(--duration-base)]', on ? 'cursor-pointer' : 'opacity-25')}
            onMouseEnter={() => onHover?.(l.slug)}
            onMouseLeave={() => onHover?.(null)}
            onClick={() => on && navigate(`/locations/${l.slug}`)}
            aria-hidden
          >
            <circle cx={px} cy={py} r={isActive ? 14 : 9} fill="var(--color-ember)" opacity={0.16} className="transition-all duration-[var(--duration-base)]" />
            <circle cx={px} cy={py} r={isActive ? 5.5 : 4} fill={isActive ? 'var(--color-ember)' : 'var(--color-ink)'} className="transition-all duration-[var(--duration-base)]" />
            {!compact && (
              <text
                x={px + lab.dx}
                y={py + lab.dy}
                textAnchor={lab.anchor}
                className="font-sans"
                fontSize="11"
                fontWeight={isActive ? 600 : 500}
                fill="var(--color-ink)"
              >
                {l.name}
              </text>
            )}
          </g>
        )
      })}
    </svg>
  )
}

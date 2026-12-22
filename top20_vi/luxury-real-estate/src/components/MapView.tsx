import { X } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { Link } from 'react-router'

import type { Listing } from '../content'
import { cx } from '../lib/cx'
import { listingPrice, pinPrice } from '../lib/format'
import { IconButton } from './Button'
import { Photo } from './Photo'

/**
 * A drawn, monochrome map of the region with a price pin per listing. Pins sit
 * at each listing's x/y (percent). It is an illustration, not a survey: swap in
 * a real map library when you have an API key.
 */
export function MapView({
  listings,
  activeId,
  onSelect,
  className,
  label = 'Map of listings',
}: {
  listings: Listing[]
  activeId: string | null
  onSelect: (id: string | null) => void
  className?: string
  label?: string
}) {
  const active = listings.find((l) => l.id === activeId) ?? null
  return (
    <div
      className={cx('relative isolate overflow-hidden bg-[#e9e7e2]', className)}
      role="region"
      aria-label={label}
      onKeyDown={(e) => {
        if (e.key === 'Escape' && activeId) {
          e.stopPropagation()
          onSelect(null)
        }
      }}
    >
      <MapArt />
      <ul className="absolute inset-0">
        {listings.map((l) => {
          const on = l.id === activeId
          return (
            <li key={l.id} className="absolute" style={{ left: `${l.x}%`, top: `${l.y}%`, zIndex: on ? 20 : 10 }}>
              <button
                type="button"
                onClick={() => onSelect(on ? null : l.id)}
                aria-pressed={on}
                aria-label={`${pinPrice(l)}, ${l.title}`}
                className={cx(
                  'relative inline-flex h-10 -translate-x-1/2 -translate-y-full items-center px-2.5 text-[0.8125rem] sm:h-8 font-semibold whitespace-nowrap shadow-[var(--shadow-pin)] transition-colors duration-150 tabular',
                  'after:absolute after:top-full after:left-1/2 after:-translate-x-1/2 after:border-x-[6px] after:border-t-[7px] after:border-x-transparent after:content-[""]',
                  on ? 'bg-signal text-ink after:border-t-signal' : 'bg-ink text-white after:border-t-ink hover:bg-signal-deep hover:after:border-t-signal-deep',
                )}
              >
                {pinPrice(l)}
              </button>
            </li>
          )
        })}
      </ul>
      <AnimatePresence>
        {active && (
          <motion.div
            key={active.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            className="absolute inset-x-3 bottom-3 z-30 flex gap-3 bg-surface p-2 pr-1 shadow-[var(--shadow-float)] sm:right-auto sm:w-[23rem]"
          >
            <Photo image={active.image} className="aspect-square w-24 shrink-0" />
            <div className="min-w-0 flex-1 py-1">
              <p className="truncate text-sm text-muted">{active.area}</p>
              <Link to={`/property/${active.id}`} className="-my-1.5 block truncate py-1.5 text-[1.0625rem] leading-7 font-medium hover:underline">
                {active.title}
              </Link>
              <p className="mt-1 font-medium tabular">{listingPrice(active)}</p>
            </div>
            <IconButton aria-label="Close preview" size="sm" onClick={() => onSelect(null)}>
              <X className="size-4" />
            </IconButton>
          </motion.div>
        )}
      </AnimatePresence>
      <p className="pointer-events-none absolute top-3 right-3 bg-paper/90 px-2 py-1 text-xs text-muted">Illustrative map</p>
    </div>
  )
}

function MapArt() {
  return (
    <>
    <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 size-full" aria-hidden>
      <defs>
        <pattern id="hatch" width="2.4" height="2.4" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
          <line x1="0" y1="0" x2="0" y2="2.4" stroke="#d5d2cb" strokeWidth="0.5" />
        </pattern>
      </defs>
      {/* Water */}
      <rect width="100" height="100" fill="#cfd3d4" />
      {/* North Shore */}
      <path d="M0 0H100V31C88 33 80 30 70 32C60 34 52 31 44 33C34 35 26 30 18 34C10 37 5 34 0 36Z" fill="#e9e7e2" />
      <path d="M0 0H100V18C86 20 76 15 64 18C52 21 40 14 28 19C18 22 8 18 0 20Z" fill="url(#hatch)" />
      {/* Downtown peninsula and Stanley Park */}
      <path d="M33 44C36 38 42 37 48 39C54 41 62 40 68 41L72 46L66 52C60 56 52 57 46 55C40 53 34 50 33 44Z" fill="#e9e7e2" />
      <path d="M33 44C35 39 40 38 45 40C46 43 44 47 40 48C37 48 34 47 33 44Z" fill="#d9d6ce" />
      {/* South: Kitsilano to East Van */}
      <path d="M0 62C10 58 22 59 32 60C40 58 46 60 56 59C62 58 70 54 78 50C86 46 94 46 100 44V100H0Z" fill="#e9e7e2" />
      {/* Island inset for Victoria */}
      <rect x="72" y="70" width="26" height="27" fill="#e2dfd9" stroke="#a9a59e" strokeWidth="0.3" vectorEffect="non-scaling-stroke" />
      {/* Roads */}
      <g stroke="#fbfaf8" strokeWidth="1.6" fill="none" vectorEffect="non-scaling-stroke" strokeLinecap="round">
        <path d="M0 27C14 26 26 28 40 25C52 23 66 26 100 24" vectorEffect="non-scaling-stroke" />
        <path d="M44 33L47 40" vectorEffect="non-scaling-stroke" />
        <path d="M48 46L56 49L64 46" vectorEffect="non-scaling-stroke" />
        <path d="M0 74C20 72 40 74 70 72" vectorEffect="non-scaling-stroke" />
        <path d="M46 55L44 100" vectorEffect="non-scaling-stroke" />
        <path d="M30 62L26 100" vectorEffect="non-scaling-stroke" />
        <path d="M62 58L66 100" vectorEffect="non-scaling-stroke" />
        <path d="M58 20L58 32" vectorEffect="non-scaling-stroke" />
      </g>
    </svg>
      {MAP_LABELS.map((m) => (
        <span key={m.text} className="pointer-events-none absolute text-[0.6875rem] font-medium whitespace-nowrap text-[#5f5c56] sm:text-xs" style={{ left: `${m.x}%`, top: `${m.y}%` }} aria-hidden>
          {m.text}
        </span>
      ))}
    </>
  )
}

const MAP_LABELS = [
  { text: 'West Vancouver', x: 4, y: 28 },
  { text: 'North Vancouver', x: 50, y: 27 },
  { text: 'Whistler, 120 km', x: 60, y: 10 },
  { text: 'Downtown', x: 49, y: 51 },
  { text: 'English Bay', x: 5, y: 46 },
  { text: 'Burrard Inlet', x: 76, y: 35 },
  { text: 'Kitsilano', x: 32, y: 66 },
  { text: 'Victoria', x: 74, y: 92 },
]

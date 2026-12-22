import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router'

import type { Speaker } from '../content'
import { cx } from '../lib/cx'
import { TrackTag } from './Tag'

/** Polaroid-style portrait card. Tilts and casts a hard shadow on hover. */
export function SpeakerCard({ speaker, index = 0, force }: { speaker: Speaker; index?: number; force?: 'hover' | 'focus' }) {
  const tilt = ['-rotate-1', 'rotate-1', 'rotate-0', '-rotate-[0.5deg]'][index % 4]
  return (
    <Link
      to={`/speakers/${speaker.slug}`}
      data-force={force}
      className={cx(
        'group block rounded-[var(--radius-sm)] bg-paper p-2.5 pb-4 ring-2 ring-ink transition-[transform,box-shadow] duration-[var(--duration-base)] ease-[var(--ease-spring)] hover:-translate-y-1 hover:rotate-0 hover:shadow-[var(--shadow-pop)] data-[force=hover]:-translate-y-1 data-[force=hover]:shadow-[var(--shadow-pop)] data-[force=focus]:outline-3 data-[force=focus]:outline-offset-3 data-[force=focus]:outline-cobalt',
        tilt,
      )}
    >
      <div className="relative overflow-hidden rounded-[var(--radius-xs)]">
        <img
          src={speaker.photo}
          alt=""
          loading="lazy"
          width={640}
          height={640}
          className="aspect-square w-full object-cover transition-transform duration-[var(--duration-slow)] group-hover:scale-[1.04]"
        />
        <span className="absolute top-2 right-2 grid size-9 place-items-center rounded-full bg-paper text-ink opacity-0 transition-opacity group-hover:opacity-100 group-data-[force=hover]:opacity-100">
          <ArrowUpRight aria-hidden className="size-4" />
        </span>
      </div>
      <div className="px-1 pt-3">
        <h3 className="display text-[1.55rem] leading-[0.95]">{speaker.name}</h3>
        <p className="mt-1.5 text-sm text-muted">
          {speaker.role}, {speaker.company}
        </p>
        <TrackTag track={speaker.track} className="mt-3" />
      </div>
    </Link>
  )
}

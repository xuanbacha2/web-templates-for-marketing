import { AlertTriangle, Coffee, MapPin, PartyPopper } from 'lucide-react'
import { Link } from 'react-router'

import type { Phiên } from '../content'
import { cx } from '../lib/cx'
import { speakerBySlug, time12 } from '../lib/format'
import { SaveButton } from './SaveButton'
import { Tag, TrackTag } from './Tag'

/** One row of the agenda. Breaks render as a quiet strip. */
export function SessionCard({ session, clash, force }: { session: Session; clash?: boolean; force?: 'hover' | 'focus' }) {
  if (session.kind === 'break')
    return (
      <div className="flex items-center gap-4 rounded-[var(--radius-md)] bg-cloud px-5 py-3.5 text-sm text-muted">
        <span className="w-28 shrink-0 font-mono text-xs font-bold text-ink sm:w-36">
          {time12(session.start)} – {time12(session.end)}
        </span>
        <Coffee aria-hidden className="size-4 shrink-0" />
        <span className="font-medium text-ink">{session.title}</span>
      </div>
    )
  const people = session.speakers.map(speakerBySlug).filter(Boolean)
  return (
    <article
      data-force={force}
      className={cx(
        'group relative grid gap-4 rounded-[var(--radius-md)] border-2 bg-paper p-5 transition-[box-shadow,transform] duration-[var(--duration-base)] hover:-translate-y-0.5 hover:shadow-[var(--shadow-pop-sm)] data-[force=hover]:-translate-y-0.5 data-[force=hover]:shadow-[var(--shadow-pop-sm)] sm:grid-cols-[9rem_1fr_auto] sm:gap-6',
        clash ? 'border-tangerine' : 'border-ink',
        session.kind === 'keynote' && 'bg-pink-soft',
      )}
    >
      <div className="flex items-center gap-3 sm:block">
        <p className="font-mono text-sm font-bold">{time12(session.start)}</p>
        <p className="font-mono text-xs text-muted sm:mt-1">to {time12(session.end)}</p>
      </div>
      <div className="min-w-0">
        <div className="mb-2.5 flex flex-wrap items-center gap-2">
          {session.kind === 'keynote' && <Tag tone="ink">Keynote</Tag>}
          {session.kind === 'workshop' && <Tag tone="tangerine">Workshop</Tag>}
          {session.kind === 'social' && (
            <Tag tone="lime">
              <PartyPopper aria-hidden className="size-3" /> Social
            </Tag>
          )}
          {session.track && <TrackTag track={session.track} />}
          {clash && (
            <Tag tone="paper" className="text-tangerine-ink ring-tangerine">
              <AlertTriangle aria-hidden className="size-3" /> Trùng giờ
            </Tag>
          )}
        </div>
        <h3 className="text-lg leading-snug font-bold sm:text-xl">
          <Link
            to={`/agenda/${session.id}`}
            className="stretched after:absolute after:inset-0 after:rounded-[var(--radius-md)] hover:underline focus-visible:outline-none focus-visible:after:outline-3 focus-visible:after:outline-offset-2 focus-visible:after:outline-cobalt"
          >
            {session.title}
          </Link>
        </h3>
        <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted">
          <span className="inline-flex items-center gap-1.5">
            <MapPin aria-hidden className="size-4" />
            {session.room}
          </span>
          {people.length > 0 && (
            <span className="inline-flex items-center gap-2">
              <span className="flex -space-x-2">
                {people.map((s) => (
                  <img
                    key={s!.slug}
                    src={s!.photo}
                    alt=""
                    width={28}
                    height={28}
                    loading="lazy"
                    className="size-7 rounded-full object-cover ring-2 ring-paper"
                  />
                ))}
              </span>
              <span className="text-ink">{people.map((s) => s!.name).join(', ')}</span>
            </span>
          )}
        </div>
      </div>
      <div className="relative z-10 flex items-start sm:justify-end">
        <SaveButton id={session.id} title={session.title} />
      </div>
    </article>
  )
}

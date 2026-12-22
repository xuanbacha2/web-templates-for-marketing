import { ArrowLeft, CalendarPlus, Clock, MapPin, Signal } from 'lucide-react'
import { Link, useParams } from 'react-router'

import { Button, ButtonLink } from '../components/Button'
import { Container } from '../components/Container'
import { PageHeader } from '../components/PageHeader'
import { SaveButton } from '../components/SaveButton'
import { SessionCard } from '../components/SessionCard'
import { SpeakerCard } from '../components/SpeakerCard'
import { Tag, TrackTag } from '../components/Tag'
import { useToast } from '../components/Toast'
import { DAYS, SESSIONS, SITE } from '../content'
import { downloadIcs } from '../lib/download'
import { icsFor, overlaps, sessionById, speakerBySlug, time12 } from '../lib/format'
import { useDocumentTitle } from '../lib/useDocumentTitle'
import { NotFound } from './NotFound'

export function SessionPage() {
  const { id = '' } = useParams()
  const s = sessionById(id)
  const toast = useToast()
  useDocumentTitle(s?.title ?? 'Session not found')
  if (!s || s.kind === 'break') return <NotFound what="session" back={{ to: '/agenda', label: 'Back to the agenda' }} />
  const day = DAYS[s.day - 1]
  const people = s.speakers.map(speakerBySlug).filter((x) => !!x)
  const parallel = SESSIONS.filter((o) => o.kind !== 'break' && overlaps(o, s))
  return (
    <>
      <PageHeader
        eyebrow={`${day.label} · ${day.date}`}
        title={s.kind === 'keynote' ? 'Keynote' : s.kind === 'workshop' ? 'Workshop' : s.kind === 'social' ? 'After hours' : 'Talk'}
      >
        <Link to="/agenda" className="inline-flex min-h-10 items-center gap-2 font-mono text-sm text-paper hover:text-pink">
          <ArrowLeft aria-hidden className="size-4" /> All sessions
        </Link>
      </PageHeader>
      <Container className="py-12 sm:py-16">
        <div className="grid gap-12 lg:grid-cols-[1fr_22rem]">
          <article>
            <div className="flex flex-wrap gap-2">
              {s.track && <TrackTag track={s.track} />}
              {s.level && <Tag>{s.level}</Tag>}
            </div>
            <h2 className="mt-4 text-[clamp(2rem,4vw,3.2rem)] leading-[1.05] font-bold tracking-tight">{s.title}</h2>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">{s.abstract}</p>
            {people.length > 0 && (
              <section aria-labelledby="who" className="mt-12">
                <h3 id="who" className="display text-[2rem]">
                  {people.length > 1 ? 'Speakers' : 'Speaker'}
                </h3>
                <ul className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3">
                  {people.map((p, i) => (
                    <li key={p.slug}>
                      <SpeakerCard speaker={p} index={i} />
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </article>
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-[var(--radius-md)] border-2 border-ink bg-lime p-6 shadow-[var(--shadow-pop)]">
              <dl className="grid gap-4">
                <div className="flex items-center gap-3">
                  <dt className="sr-only">Time</dt>
                  <dd className="flex items-center gap-3 font-semibold">
                    <Clock aria-hidden className="size-5 shrink-0" />
                    <span>
                      {day.date}, {time12(s.start)} – {time12(s.end)} {SITE.timezone}
                    </span>
                  </dd>
                </div>
                <div className="flex items-center gap-3">
                  <dt className="sr-only">Room</dt>
                  <dd className="flex items-center gap-3 font-semibold">
                    <MapPin aria-hidden className="size-5 shrink-0" />
                    <span>
                      {s.room}, {SITE.venue}
                    </span>
                  </dd>
                </div>
                {s.level && (
                  <div className="flex items-center gap-3">
                    <dt className="sr-only">Level</dt>
                    <dd className="flex items-center gap-3 font-semibold">
                      <Signal aria-hidden className="size-5 shrink-0" />
                      <span>{s.level}</span>
                    </dd>
                  </div>
                )}
              </dl>
              <div className="mt-6 grid gap-2">
                <SaveButton id={s.id} title={s.title} variant="full" />
                <Button
                  variant="outline"
                  icon={<CalendarPlus className="size-4" />}
                  onClick={() => {
                    downloadIcs(`assembly-${s.id}.ics`, icsFor(s, day.iso, SITE.address))
                    toast('Calendar file downloaded')
                  }}
                >
                  Add to calendar
                </Button>
              </div>
            </div>
            <ButtonLink to="/tickets" chevrons className="mt-4 w-full">
              Get a ticket
            </ButtonLink>
          </aside>
        </div>
        {parallel.length > 0 && (
          <section aria-labelledby="same-time" className="mt-16 border-t-2 border-ink pt-10">
            <h3 id="same-time" className="display text-[2.2rem]">
              Also at this time
            </h3>
            <div className="mt-5 grid gap-3">
              {parallel.map((o) => (
                <SessionCard key={o.id} session={o} />
              ))}
            </div>
          </section>
        )}
      </Container>
    </>
  )
}

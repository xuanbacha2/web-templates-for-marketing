import { ArrowLeft, ArrowRight, ExternalLink, Play } from 'lucide-react'
import { Link, useParams } from 'react-router'

import { ButtonLink } from '../components/Button'
import { Container } from '../components/Container'
import { SessionCard } from '../components/SessionCard'
import { Tag, TrackTag } from '../components/Tag'
import { RECORDINGS, SPEAKERS } from '../content'
import { sessionsFor, speakerBySlug } from '../lib/format'
import { useDocumentTitle } from '../lib/useDocumentTitle'
import { NotFound } from './NotFound'

export function SpeakerPage() {
  const { slug = '' } = useParams()
  const s = speakerBySlug(slug)
  useDocumentTitle(s?.name ?? 'Không tìm thấy diễn giả')
  if (!s) return <NotFound what="speaker" back={{ to: '/speakers', label: 'Xem tất cả diễn giả' }} />
  const idx = SPEAKERS.indexOf(s)
  const prev = SPEAKERS[(idx - 1 + SPEAKERS.length) % SPEAKERS.length]
  const next = SPEAKERS[(idx + 1) % SPEAKERS.length]
  const talks = sessionsFor(s.slug)
  const recs = RECORDINGS.filter((r) => r.speaker === s.slug)
  return (
    <>
      <section className="on-dark grid-paper text-paper">
        <Container className="grid gap-10 py-12 sm:py-16 lg:grid-cols-[minmax(0,26rem)_1fr] lg:items-end">
          <div className="w-full max-w-[26rem] -rotate-2 bg-paper p-3 shadow-[var(--shadow-float)]">
            <img src={s.photo} alt={`Portrait of ${s.name}`} width={640} height={640} className="aspect-square w-full object-cover" />
          </div>
          <div>
            <Link to="/speakers" className="inline-flex min-h-10 items-center gap-2 font-mono text-sm hover:text-pink">
              <ArrowLeft aria-hidden className="size-4" /> Tất cả diễn giả
            </Link>
            <h1 className="grain display mt-4 text-[clamp(3.4rem,9vw,8rem)]">{s.name}</h1>
            <p className="mt-5 inline-block -rotate-1 bg-pink px-4 py-2 text-lg font-semibold text-ink">
              {s.role}, {s.company}
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              <TrackTag track={s.track} />
              {s.pronouns && <Tag tone="paper">{s.pronouns}</Tag>}
            </div>
          </div>
        </Container>
      </section>
      <Container className="grid gap-12 py-12 sm:py-16 lg:grid-cols-[1fr_1.4fr]">
        <div>
          <h2 className="display text-[2.2rem]">About</h2>
          <p className="mt-4 text-lg leading-relaxed text-muted">{s.bio}</p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {s.links.map((l) => (
              <li key={l.label}>
                <ButtonLink to={l.href} variant="outline" size="sm" target="_blank" rel="noreferrer" icon={<ExternalLink className="size-4" />}>
                  {l.label}
                </ButtonLink>
              </li>
            ))}
          </ul>
          {recs.length > 0 && (
            <div className="mt-10">
              <h2 className="display text-[2.2rem]">Bản ghi các kỳ trước</h2>
              <ul className="mt-4 grid gap-2">
                {recs.map((r) => (
                  <li key={r.id}>
                    <Link
                      to={`/recordings?play=${r.id}`}
                      className="flex min-h-12 items-center gap-3 rounded-[var(--radius-sm)] bg-cloud px-4 py-3 font-semibold hover:bg-pink-soft"
                    >
                      <span className="grid size-8 shrink-0 place-items-center rounded-full bg-ink text-paper">
                        <Play aria-hidden className="size-3.5 fill-current" />
                      </span>
                      {r.title}
                      <span className="ml-auto font-mono text-xs text-muted">
                        {r.year} · {r.duration}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
        <div>
          <h2 className="display text-[2.2rem]">Tại VTAS 2026</h2>
          <div className="mt-4 grid gap-3">
            {talks.map((t) => (
              <SessionCard key={t.id} session={t} />
            ))}
          </div>
        </div>
      </Container>
      <Container className="pb-16">
        <nav aria-label="More speakers" className="grid gap-3 border-t-2 border-ink pt-8 sm:grid-cols-2">
          <Link to={`/speakers/${prev.slug}`} className="group flex min-h-12 items-center gap-3 font-semibold">
            <ArrowLeft aria-hidden className="size-5 transition-transform group-hover:-translate-x-1" />
            <img src={prev.photo} alt="" width={48} height={48} className="size-12 rounded-full object-cover" />
            {prev.name}
          </Link>
          <Link to={`/speakers/${next.slug}`} className="group flex min-h-12 items-center justify-end gap-3 font-semibold">
            {next.name}
            <img src={next.photo} alt="" width={48} height={48} className="size-12 rounded-full object-cover" />
            <ArrowRight aria-hidden className="size-5 transition-transform group-hover:translate-x-1" />
          </Link>
        </nav>
      </Container>
    </>
  )
}

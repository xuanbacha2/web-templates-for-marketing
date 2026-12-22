import { Pause, Play, Search, VideoOff } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router'

import { Button } from '../components/Button'
import { Container } from '../components/Container'
import { EmptyState } from '../components/EmptyState'
import { SearchInput } from '../components/Field'
import { Modal } from '../components/Overlay'
import { PageHeader } from '../components/PageHeader'
import { Reveal } from '../components/Reveal'
import { FilterChip, Segmented } from '../components/Segmented'
import { TrackTag } from '../components/Tag'
import { RECORDINGS, TRACKS, type Recording, type TrackId } from '../content'
import { speakerBySlug } from '../lib/format'
import { useDocumentTitle } from '../lib/useDocumentTitle'

const YEARS = ['all', '2026', '2025', '2024'] as const
const TRACK_IDS = Object.keys(TRACKS) as TrackId[]

const secs = (d: string) => d.split(':').reduce((a, n) => a * 60 + Number(n), 0)
const clock = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`

/**
 * Stand-in player: it buffers, plays and scrubs a timeline over the poster.
 * Point `src` at your video host (YouTube, Mux, Cloudflare Stream) to go live.
 */
function Player({ rec }: { rec: Recording }) {
  const [state, setState] = useState<'loading' | 'playing' | 'paused'>('loading')
  const [t, setT] = useState(0)
  const total = secs(rec.duration)
  useEffect(() => {
    const id = window.setTimeout(() => setState('playing'), 900)
    return () => window.clearTimeout(id)
  }, [])
  useEffect(() => {
    if (state !== 'playing') return
    const id = window.setInterval(() => setT((x) => Math.min(total, x + 1)), 1000)
    return () => window.clearInterval(id)
  }, [state, total])
  return (
    <div>
      <div className="relative overflow-hidden rounded-[var(--radius-sm)] bg-ink">
        <img src={rec.poster} alt="" className="aspect-video w-full object-cover opacity-70" />
        <div className="absolute inset-0 grid place-items-center">
          {state === 'loading' ? (
            <span role="status" className="flex items-center gap-3 rounded-full bg-midnight/80 px-4 py-2 font-mono text-sm text-paper">
              <span aria-hidden className="size-3 animate-ping rounded-full bg-lime" /> Buffering…
            </span>
          ) : (
            <span className="rounded-full bg-midnight/70 px-3 py-1 font-mono text-xs text-paper">Preview player · connect your video host</span>
          )}
        </div>
      </div>
      <div className="mt-4 flex items-center gap-3">
        <Button
          variant="pink"
          size="sm"
          disabled={state === 'loading'}
          icon={state === 'playing' ? <Pause className="size-4" /> : <Play className="size-4" />}
          onClick={() => setState((s) => (s === 'playing' ? 'paused' : 'playing'))}
        >
          {state === 'playing' ? 'Pause' : 'Play'}
        </Button>
        <input
          type="range"
          min={0}
          max={total}
          value={t}
          onChange={(e) => setT(Number(e.target.value))}
          aria-label="Seek"
          aria-valuetext={`${clock(t)} of ${rec.duration}`}
          className="h-10 flex-1 accent-lime"
        />
        <span className="font-mono text-xs text-on-dark-muted tabular-nums">
          {clock(t)} / {rec.duration}
        </span>
      </div>
    </div>
  )
}

export function Recordings() {
  useDocumentTitle('Recordings')
  const [params, setParams] = useSearchParams()
  const year = (YEARS as readonly string[]).includes(params.get('year') ?? '') ? (params.get('year') as (typeof YEARS)[number]) : 'all'
  const track = TRACK_IDS.find((t) => t === params.get('track'))
  const q = params.get('q') ?? ''
  const playing = RECORDINGS.find((r) => r.id === params.get('play'))
  const set = (patch: Record<string, string | null>) => {
    const next = new URLSearchParams(params)
    for (const [k, v] of Object.entries(patch)) v ? next.set(k, v) : next.delete(k)
    setParams(next, { replace: true })
  }
  const list = useMemo(() => {
    const n = q.trim().toLowerCase()
    return RECORDINGS.filter(
      (r) =>
        (year === 'all' || r.year === year) &&
        (!track || r.track === track) &&
        (!n || `${r.title} ${speakerBySlug(r.speaker)?.name}`.toLowerCase().includes(n)),
    )
  }, [year, track, q])
  return (
    <>
      <PageHeader eyebrow="Free with every ticket" title="Recordings" strap="Three years of talks. Watch the best of past editions before you go." />
      <Container className="py-10 sm:py-14">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
          <Segmented
            label="Year"
            value={year}
            onChange={(v) => set({ year: v === 'all' ? null : v })}
            options={YEARS.map((y) => ({ value: y, label: y === 'all' ? 'All years' : y }))}
          />
          <SearchInput
            label="Search recordings"
            icon={<Search className="size-4" />}
            placeholder="Search talks or speakers"
            value={q}
            onChange={(e) => set({ q: e.target.value })}
            className="lg:ml-auto lg:w-80"
          />
        </div>
        <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Filter by track">
          {TRACK_IDS.map((t) => (
            <FilterChip key={t} pressed={track === t} onClick={() => set({ track: track === t ? null : t })}>
              {TRACKS[t].label}
            </FilterChip>
          ))}
        </div>
        {list.length === 0 ? (
          <EmptyState
            className="mt-8"
            icon={<VideoOff className="size-7" />}
            title="No recordings match"
            action={
              <Button onClick={() => setParams({}, { replace: true })} chevrons>
                Show all recordings
              </Button>
            }
          >
            Try another year or track.
          </EmptyState>
        ) : (
          <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {list.map((r, i) => {
              const sp = speakerBySlug(r.speaker)
              return (
                <li key={r.id}>
                  <Reveal delay={(i % 3) * 0.05}>
                    <article className="group relative">
                      <div className="relative overflow-hidden rounded-[var(--radius-md)] border-2 border-ink bg-ink">
                        <img
                          src={r.poster}
                          alt=""
                          loading="lazy"
                          className="aspect-video w-full object-cover opacity-85 transition-transform duration-[var(--duration-slow)] group-hover:scale-105"
                        />
                        <span className="absolute inset-0 grid place-items-center">
                          <span className="grid size-16 place-items-center rounded-full bg-pink text-ink ring-2 ring-ink transition-transform duration-[var(--duration-base)] ease-[var(--ease-spring)] group-hover:scale-110">
                            <Play aria-hidden className="ml-1 size-6 fill-current" />
                          </span>
                        </span>
                        <span className="absolute right-3 bottom-3 rounded-full bg-midnight/85 px-2.5 py-1 font-mono text-xs text-paper">{r.duration}</span>
                      </div>
                      <div className="mt-4 flex items-center gap-2">
                        <TrackTag track={r.track} />
                        <span className="font-mono text-xs text-muted">
                          {r.year} · {r.views} views
                        </span>
                      </div>
                      <h2 className="mt-2 text-lg leading-snug font-bold">
                        <button
                          type="button"
                          onClick={() => set({ play: r.id })}
                          className="stretched text-left after:absolute after:inset-0 hover:underline focus-visible:outline-none focus-visible:after:rounded-[var(--radius-md)] focus-visible:after:outline-3 focus-visible:after:outline-offset-4 focus-visible:after:outline-cobalt"
                        >
                          {r.title}
                        </button>
                      </h2>
                      <p className="mt-1 text-sm text-muted">{sp?.name}</p>
                    </article>
                  </Reveal>
                </li>
              )
            })}
          </ul>
        )}
      </Container>
      <Modal
        open={!!playing}
        onClose={() => set({ play: null })}
        title={playing?.title ?? ''}
        description={playing ? `${speakerBySlug(playing.speaker)?.name} · Assembly ${playing.year}` : undefined}
        dark
        className="sm:max-w-3xl"
      >
        {playing && (
          <>
            <Player key={playing.id} rec={playing} />
            <p className="mt-5 text-sm text-on-dark-muted">
              More from{' '}
              <Link to={`/speakers/${playing.speaker}`} className="font-semibold text-pink underline underline-offset-2">
                {speakerBySlug(playing.speaker)?.name}
              </Link>
            </p>
          </>
        )}
      </Modal>
    </>
  )
}

import { Bookmark, Search, X } from 'lucide-react'
import { useMemo } from 'react'
import { useSearchParams } from 'react-router'

import { Button } from '../components/Button'
import { Container } from '../components/Container'
import { EmptyState } from '../components/EmptyState'
import { SearchInput } from '../components/Field'
import { PageHeader } from '../components/PageHeader'
import { FilterChip, Segmented } from '../components/Segmented'
import { SessionCard } from '../components/SessionCard'
import { DAYS, SESSIONS, SITE, TRACKS, type TrackId } from '../content'
import { clashes, speakerBySlug, time12 } from '../lib/format'
import { useStore } from '../lib/store'
import { useDocumentTitle } from '../lib/useDocumentTitle'

const TRACK_IDS = Object.keys(TRACKS) as TrackId[]

export function Agenda() {
  useDocumentTitle('Agenda')
  const [params, setParams] = useSearchParams()
  const { saved } = useStore()
  const day = params.get('day') === '2' ? '2' : '1'
  const tracks = (params.get('tracks') ?? '').split(',').filter((t): t is TrackId => TRACK_IDS.includes(t as TrackId))
  const q = params.get('q') ?? ''
  const savedOnly = params.get('saved') === '1'

  const update = (patch: Record<string, string | null>) => {
    const next = new URLSearchParams(params)
    for (const [k, v] of Object.entries(patch)) {
      if (v === null || v === '') next.delete(k)
      else next.set(k, v)
    }
    setParams(next, { replace: true })
  }
  const toggleTrack = (t: TrackId) => {
    const set = new Set(tracks)
    if (set.has(t)) set.delete(t)
    else set.add(t)
    update({ tracks: [...set].join(',') || null })
  }
  const filtering = tracks.length > 0 || q.trim() !== '' || savedOnly

  const list = useMemo(() => {
    const needle = q.trim().toLowerCase()
    return SESSIONS.filter((s) => {
      if (s.day !== Number(day)) return false
      if (filtering && s.kind === 'break') return false
      if (tracks.length && (!s.track || !tracks.includes(s.track))) return false
      if (savedOnly && !saved.includes(s.id)) return false
      if (needle) {
        const hay = [s.title, s.room, s.abstract ?? '', ...s.speakers.map((x) => speakerBySlug(x)?.name ?? '')].join(' ').toLowerCase()
        if (!hay.includes(needle)) return false
      }
      return true
    })
  }, [day, tracks, q, savedOnly, saved, filtering])

  const clashing = useMemo(() => clashes(SESSIONS.filter((s) => saved.includes(s.id))), [saved])

  // Group by start time so parallel sessions sit together.
  const groups = useMemo(() => {
    const map = new Map<string, typeof list>()
    for (const s of list) map.set(s.start, [...(map.get(s.start) ?? []), s])
    return [...map.entries()]
  }, [list])

  return (
    <>
      <PageHeader eyebrow={`${SITE.dates} · ${SITE.venue}`} title="Agenda" strap="Four stages, two days. Save sessions to build your own schedule." />
      <div className="sticky top-[68px] z-30 border-b-2 border-ink bg-paper/95 backdrop-blur lg:top-[72px]">
        <Container className="flex flex-col gap-3 py-4 lg:flex-row lg:items-center">
          <Segmented
            label="Day"
            value={day}
            onChange={(v) => update({ day: v === '1' ? null : v })}
            options={DAYS.map((d) => ({ value: String(d.day) as '1' | '2', label: d.label, sub: d.date }))}
          />
          <SearchInput
            label="Search sessions"
            icon={<Search className="size-4" />}
            placeholder="Search talks, speakers, rooms"
            value={q}
            onChange={(e) => update({ q: e.target.value })}
            className="lg:ml-auto lg:w-80"
          />
        </Container>
      </div>
      <Container className="py-10 sm:py-14">
        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter by track">
          {TRACK_IDS.map((t) => (
            <FilterChip key={t} pressed={tracks.includes(t)} onClick={() => toggleTrack(t)}>
              {TRACKS[t].label}
            </FilterChip>
          ))}
          <span aria-hidden className="mx-1 hidden h-6 w-px bg-ink/20 sm:block" />
          <FilterChip pressed={savedOnly} onClick={() => update({ saved: savedOnly ? null : '1' })}>
            <Bookmark aria-hidden className="size-4" /> Saved only ({saved.length})
          </FilterChip>
          {filtering && (
            <Button
              variant="outline"
              size="sm"
              icon={<X className="size-4" />}
              onClick={() => update({ tracks: null, q: null, saved: null })}
              className="border-transparent"
            >
              Clear filters
            </Button>
          )}
        </div>
        <p className="mt-6 font-mono text-sm text-muted" aria-live="polite">
          {list.filter((s) => s.kind !== 'break').length} sessions · {DAYS[Number(day) - 1].date} · all times {SITE.timezone}
        </p>
        {groups.length === 0 ? (
          <EmptyState
            className="mt-8"
            icon={<Search className="size-7" />}
            title={savedOnly && !saved.length ? 'Nothing saved yet' : 'No sessions match'}
            action={
              <Button variant="primary" onClick={() => update({ tracks: null, q: null, saved: null })}>
                Show every session
              </Button>
            }
          >
            {savedOnly && !saved.length ? 'Tap the bookmark on any session to add it to your schedule.' : 'Try another track or day, or clear the search.'}
          </EmptyState>
        ) : (
          <ol className="mt-6 grid gap-8">
            {groups.map(([start, items]) => (
              <li key={start} className="grid gap-3 lg:grid-cols-[7rem_1fr] lg:gap-6">
                <p className="display pt-1 text-[1.9rem] text-forest lg:sticky lg:top-44 lg:self-start">{time12(start)}</p>
                <div className="grid gap-3">
                  {items.map((s) => (
                    <SessionCard key={s.id} session={s} clash={clashing.has(s.id)} />
                  ))}
                </div>
              </li>
            ))}
          </ol>
        )}
      </Container>
    </>
  )
}

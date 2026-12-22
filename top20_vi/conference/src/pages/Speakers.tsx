import { Search, UserRoundSearch } from 'lucide-react'
import { useMemo } from 'react'
import { useSearchParams } from 'react-router'

import { Button } from '../components/Button'
import { Container } from '../components/Container'
import { EmptyState } from '../components/EmptyState'
import { SearchInput } from '../components/Field'
import { PageHeader } from '../components/PageHeader'
import { Reveal } from '../components/Reveal'
import { FilterChip } from '../components/Segmented'
import { SpeakerCard } from '../components/SpeakerCard'
import { SPEAKERS, TRACKS, type TrackId } from '../content'
import { useDocumentTitle } from '../lib/useDocumentTitle'

const TRACK_IDS = Object.keys(TRACKS) as TrackId[]

export function Speakers() {
  useDocumentTitle('Speakers')
  const [params, setParams] = useSearchParams()
  const q = params.get('q') ?? ''
  const track = TRACK_IDS.find((t) => t === params.get('track'))
  const set = (k: string, v: string | null) => {
    const next = new URLSearchParams(params)
    if (v) next.set(k, v)
    else next.delete(k)
    setParams(next, { replace: true })
  }
  const list = useMemo(() => {
    const n = q.trim().toLowerCase()
    return SPEAKERS.filter((s) => (!track || s.track === track) && (!n || `${s.name} ${s.role} ${s.company}`.toLowerCase().includes(n)))
  }, [q, track])
  return (
    <>
      <PageHeader eyebrow="42 speakers · 31 countries" title="Speakers" strap="People who ship for a living, not people who talk about it." />
      <Container className="py-10 sm:py-14">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by track">
            <FilterChip pressed={!track} onClick={() => set('track', null)}>
              Everyone
            </FilterChip>
            {TRACK_IDS.map((t) => (
              <FilterChip key={t} pressed={track === t} onClick={() => set('track', track === t ? null : t)}>
                {TRACKS[t].label}
              </FilterChip>
            ))}
          </div>
          <SearchInput
            label="Search speakers"
            icon={<Search className="size-4" />}
            placeholder="Name, role or company"
            value={q}
            onChange={(e) => set('q', e.target.value)}
            className="lg:w-80"
          />
        </div>
        <p className="mt-6 font-mono text-sm text-muted" aria-live="polite">
          Showing {list.length} of {SPEAKERS.length} announced speakers
        </p>
        {list.length === 0 ? (
          <EmptyState
            className="mt-8"
            icon={<UserRoundSearch className="size-7" />}
            title="No speakers found"
            action={
              <Button onClick={() => setParams({}, { replace: true })} chevrons>
                Show everyone
              </Button>
            }
          >
            More speakers are announced every month. Clear the filters or check back soon.
          </EmptyState>
        ) : (
          <ul className="mt-8 grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 lg:grid-cols-4">
            {list.map((s, i) => (
              <li key={s.slug}>
                <Reveal delay={(i % 4) * 0.05}>
                  <SpeakerCard speaker={s} index={i} />
                </Reveal>
              </li>
            ))}
          </ul>
        )}
      </Container>
    </>
  )
}

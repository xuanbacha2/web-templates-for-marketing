import { ArrowLeft, Mail, Phone, SearchX } from 'lucide-react'
import { useMemo } from 'react'
import { Link, useParams, useSearchParams } from 'react-router'

import { Button } from '../components/Button'
import { AgentCard, ListingCard } from '../components/Cards'
import { EnquiryForm } from '../components/EnquiryForm'
import { Input, Select } from '../components/Field'
import { Header } from '../components/Header'
import { Container, EmptyState, Section, Stat } from '../components/Layout'
import { PageHero } from '../components/PageHero'
import { Photo } from '../components/Photo'
import { Reveal } from '../components/Reveal'
import { Chip } from '../components/Segmented'
import { AGENTS, LISTINGS, OFFICES } from '../content'
import { plural } from '../lib/format'
import { useDocumentTitle } from '../lib/useDocumentTitle'
import { NotFound } from './NotFound'

const SPECIALTIES = Array.from(new Set(AGENTS.flatMap((a) => a.specialties))).sort()
const LANGUAGES = Array.from(new Set(AGENTS.flatMap((a) => a.languages))).sort()

export function Agents() {
  useDocumentTitle('Agents')
  const [params, setParams] = useSearchParams()
  const office = params.get('office') ?? 'all'
  const specialty = params.get('specialty') ?? ''
  const language = params.get('language') ?? 'any'
  const q = params.get('q') ?? ''
  const update = (patch: Record<string, string>) => {
    const next = new URLSearchParams(params)
    for (const [k, v] of Object.entries(patch)) {
      if (!v || v === 'all' || v === 'any') next.delete(k)
      else next.set(k, v)
    }
    setParams(next, { replace: true, preventScrollReset: true })
  }
  const list = useMemo(
    () =>
      AGENTS.filter(
        (a) =>
          (office === 'all' || a.office === office) &&
          (!specialty || a.specialties.includes(specialty)) &&
          (language === 'any' || a.languages.includes(language)) &&
          (!q || a.name.toLowerCase().includes(q.toLowerCase())),
      ),
    [office, specialty, language, q],
  )
  return (
    <>
      <PageHero title="Agents" lead="Agents in four offices, each working the neighbourhoods they live in. Find the right one by office, specialty or language." />
      <Section className="pt-10 sm:pt-14">
        <Container>
          <div className="grid gap-4 border-b border-line-strong pb-6 sm:grid-cols-3">
            <div>
              <label htmlFor="agent-q" className="label mb-1.5 block text-ink-2">
                Name
              </label>
              <Input id="agent-q" type="search" placeholder="Tìm theo tên" value={q} onChange={(e) => update({ q: e.target.value })} />
            </div>
            <div>
              <label htmlFor="agent-office" className="label mb-1.5 block text-ink-2">
                Văn phòng
              </label>
              <Select id="agent-office" value={office} onChange={(e) => update({ office: e.target.value })}>
                <option value="all">Tất cả văn phòng</option>
                {OFFICES.map((o) => (
                  <option key={o.id} value={o.id}>
                    {o.name}
                  </option>
                ))}
              </Select>
            </div>
            <div>
              <label htmlFor="agent-lang" className="label mb-1.5 block text-ink-2">
                Language
              </label>
              <Select id="agent-lang" value={language} onChange={(e) => update({ language: e.target.value })}>
                <option value="any">Mọi ngôn ngữ</option>
                {LANGUAGES.map((l) => (
                  <option key={l}>{l}</option>
                ))}
              </Select>
            </div>
          </div>
          <div role="group" aria-label="Chuyên môn" className="flex flex-wrap gap-2 py-5">
            <Chip active={!specialty} onClick={() => update({ specialty: '' })}>
              Mọi chuyên môn
            </Chip>
            {SPECIALTIES.map((s) => (
              <Chip key={s} active={specialty === s} onClick={() => update({ specialty: specialty === s ? '' : s })}>
                {s}
              </Chip>
            ))}
          </div>
          <p className="mb-8 text-sm text-muted" aria-live="polite">
            {plural(list.length, 'agent')}
          </p>
          {list.length ? (
            <ul className="grid grid-cols-2 gap-x-4 gap-y-12 sm:gap-x-6 lg:grid-cols-4">
              {list.map((a, i) => (
                <li key={a.id}>
                  <Reveal delay={(i % 4) * 0.05}>
                    <AgentCard a={a} />
                    <p className="mt-2 text-sm text-muted">{a.specialties.join(', ')}</p>
                  </Reveal>
                </li>
              ))}
            </ul>
          ) : (
            <EmptyState icon={<SearchX className="size-8" aria-hidden />} title="No agents match" body="Clear a filter or call the downtown office and we will introduce you." action={<Button onClick={() => setParams({})}>Xoá bộ lọc</Button>} />
          )}
        </Container>
      </Section>
      <section aria-label="Văn phòng" className="on-dark bg-night py-16 text-white sm:py-20">
        <Container>
          <h2 className="font-display text-title mb-10 tracking-[-0.05em]">Văn phòngs</h2>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {OFFICES.map((o) => (
              <div key={o.id} className="border-t border-night-line pt-4">
                <p className="text-xl font-medium tracking-[-0.02em]">{o.name}</p>
                <p className="mt-2 text-[0.9375rem] text-night-muted">{o.address}</p>
                <p className="mt-2 text-[0.9375rem] text-night-muted">{o.hours}</p>
                <a href={`tel:${o.phone.replace(/\s/g, '')}`} className="mt-1 inline-flex min-h-10 items-center text-[0.9375rem] tabular hover:underline">
                  {o.phone}
                </a>
              </div>
            ))}
          </div>
        </Container>
      </section>
    </>
  )
}

export function AgentProfile() {
  const { id } = useParams()
  const a = AGENTS.find((x) => x.id === id)
  useDocumentTitle(a?.name ?? 'Không tìm thấy')
  if (!a) return <NotFound />
  const office = OFFICES.find((o) => o.id === a.office)!
  const listings = LISTINGS.filter((l) => l.agent === a.id)
  return (
    <>
      <div className="bg-signal">
        <Header />
        <Container className="pt-8 pb-10 sm:pt-12">
          <Link to="/agents" className="link-line inline-flex min-h-10 items-center gap-1.5 text-[0.9375rem]">
            <ArrowLeft className="size-4" aria-hidden /> Tất cả chuyên viên
          </Link>
          <div className="mt-6 grid gap-8 md:grid-cols-[minmax(0,20rem)_1fr] md:items-end lg:gap-12">
            <Photo image={a.image} eager className="aspect-[4/5] w-full max-w-[20rem]" />
            <div>
              <p className="text-lead">
                {a.role}, {office.name}
              </p>
              <h1 className="font-display mt-2 animate-rise text-[clamp(3rem,1rem+7vw,8.5rem)] leading-[0.88] tracking-[-0.055em]">{a.name}</h1>
              <p className="mt-6 max-w-xl text-[clamp(1.25rem,1.05rem+0.6vw,1.625rem)] leading-tight tracking-[-0.02em]">“{a.quote}”</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href={`tel:${a.phone.replace(/\s/g, '')}`} className="btn btn-solid btn-md">
                  <Phone className="size-4" aria-hidden /> {a.phone}
                </a>
                <a href={`mailto:${a.email}`} className="btn btn-outline btn-md">
                  <Mail className="size-4" aria-hidden /> Email
                </a>
              </div>
            </div>
          </div>
        </Container>
      </div>
      <Section className="pt-12 sm:pt-16">
        <Container className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_25rem] lg:gap-16">
          <div className="min-w-0 space-y-12">
            <div className="grid grid-cols-3 gap-6">
              <Stat value={String(a.years)} label="Years with us" />
              <Stat value={String(a.sold)} label="Homes sold" />
              <Stat value={a.volume} label="Sales volume" />
            </div>
            <div className="max-w-[62ch] space-y-4">
              <p className="text-lg text-ink-2">{a.bio}</p>
              <dl className="grid gap-4 pt-4 sm:grid-cols-2">
                <div>
                  <dt className="text-sm text-muted">Chuyên môn</dt>
                  <dd className="mt-1">{a.specialties.join(', ')}</dd>
                </div>
                <div>
                  <dt className="text-sm text-muted">Ngôn ngữ</dt>
                  <dd className="mt-1">{a.languages.join(', ')}</dd>
                </div>
              </dl>
            </div>
            <div>
              <h2 className="mb-6 text-2xl font-medium tracking-[-0.03em]">Tin đang đăng</h2>
              {listings.length ? (
                <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2">
                  {listings.map((l) => (
                    <ListingCard key={l.id} l={l} />
                  ))}
                </div>
              ) : (
                <EmptyState title={`${a.name.split(' ')[0]} has no public listings this week`} body="Many sales happen off-market. Ask about homes not yet listed." />
              )}
            </div>
          </div>
          <aside aria-label={`Message ${a.name}`} className="lg:sticky lg:top-6 lg:self-start">
            <div className="border border-ink bg-surface p-5 sm:p-6">
              <h2 className="mb-5 text-2xl font-medium tracking-[-0.03em]">Message {a.name.split(' ')[0]}</h2>
              <EnquiryForm kind="agent" subject={`Message to ${a.name}`} to={a.name} agentId={a.id} submitLabel="Send message" />
            </div>
          </aside>
        </Container>
      </Section>
    </>
  )
}

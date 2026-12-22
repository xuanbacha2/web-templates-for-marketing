import { ArrowRight } from 'lucide-react'
import { useState } from 'react'
import { Link, useNavigate } from 'react-router'

import { ArrowLink, ButtonLink } from '../components/Button'
import { AgentCard, DevelopmentCard, ListingCard } from '../components/Cards'
import { Sparkline } from '../components/Charts'
import { Header } from '../components/Header'
import { BigWord, Container, Section, SectionHeader, Stat } from '../components/Layout'
import { Photo } from '../components/Photo'
import { Reveal } from '../components/Reveal'
import { SearchBar } from '../components/SearchBar'
import { Segmented } from '../components/Segmented'
import { AGENTS, AREA_INSIGHTS, DEVELOPMENTS, HERO, HOME, IMAGES, LISTINGS, MODES, type Mode } from '../content'
import { shortMoney } from '../lib/format'
import { DEFAULT_SEARCH, searchHref, type Search } from '../lib/search'
import { useDocumentTitle } from '../lib/useDocumentTitle'

function Hero() {
  const navigate = useNavigate()
  const [search, setSearch] = useState<Search>({ ...DEFAULT_SEARCH, location: 'vancouver', price: 'b2', type: 'townhouse', rooms: '3-5' })
  const setMode = (mode: Mode) => setSearch((s) => ({ ...s, mode, price: 'any', type: 'any', rooms: mode === 'commercial' ? 'any' : s.rooms }))
  return (
    <div className="relative">
      <section aria-label="Introduction" className="relative isolate overflow-hidden bg-signal lg:h-[min(54vw,calc(100svh-7rem))] lg:min-h-[36rem]">
        <Header inset />
        {/* The headline sits behind the photograph so the towers cut into it, as in print. */}
        <h1 className="font-display text-mega relative z-0 mt-[24vw] px-4 sm:px-8 lg:absolute lg:top-[11.5%] lg:left-[35.2%] lg:mt-0 lg:px-0">
          <span className="block animate-rise">{HERO.headline}</span>
        </h1>
        <img
          src={IMAGES.heroTowers.src}
          alt={IMAGES.heroTowers.alt}
          fetchPriority="high"
          className="pointer-events-none relative z-10 -mt-[14vw] block aspect-[3/2] w-full animate-slide-in object-cover object-left-bottom lg:absolute lg:inset-0 lg:mt-0 lg:aspect-auto lg:size-full"
        />
        <div className="relative z-20 hidden space-y-5 text-[1.0625rem] leading-[1.28] lg:absolute lg:top-[59%] lg:right-[4%] lg:block lg:w-[25.5%]">
          {HERO.paragraphs.map((p, i) => (
            <p key={i} className="animate-fade-up" style={{ animationDelay: `${500 + i * 120}ms` }}>
              {p}
            </p>
          ))}
        </div>
        <div className="relative z-20 flex lg:absolute lg:bottom-0 lg:left-[4.2%]">
          <Segmented label="Search for" tone="night" size="sm" options={MODES} value={search.mode} onChange={setMode} />
        </div>
      </section>
      <SearchBar value={search} onChange={setSearch} onSubmit={() => navigate(searchHref(search))} />
      <div className="bg-signal px-4 py-8 text-[1.0625rem] leading-snug sm:px-8 lg:hidden">
        {HERO.paragraphs.map((p, i) => (
          <p key={i} className={i ? 'mt-4' : ''}>
            {p}
          </p>
        ))}
      </div>
    </div>
  )
}

function About() {
  return (
    <Section label="About us" className="pt-16 sm:pt-24 lg:pt-[6.2rem]">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_39.6%] lg:gap-[4%]">
          <div className="flex flex-col">
            <Reveal>
              <BigWord size="mega">{HOME.aboutWord}</BigWord>
            </Reveal>
            <Reveal delay={0.1} className="mt-10 max-w-[38rem] space-y-5 lg:mt-auto">
              <p className="text-[clamp(1.375rem,1.1rem+0.8vw,2rem)] leading-[1.15] tracking-[-0.025em]">{HOME.aboutLead}</p>
              <p className="text-ink-2">{HOME.aboutBody}</p>
              <ArrowLink to="/about">More about how we work</ArrowLink>
            </Reveal>
          </div>
          <Reveal delay={0.05}>
            <Photo image="aboutFacade" className="aspect-[1/1.05]" sizes="40vw" />
          </Reveal>
        </div>
        <Reveal className="mt-14 grid grid-cols-2 gap-x-6 gap-y-10 lg:mt-20 lg:grid-cols-4">
          {HOME.stats.map((s) => (
            <Stat key={s.label} {...s} />
          ))}
        </Reveal>
      </Container>
    </Section>
  )
}

function Featured() {
  const featured = LISTINGS.filter((l) => l.mode === 'buy').slice(0, 6)
  return (
    <Section label="Featured listings" className="border-t border-line">
      <Container>
        <SectionHeader word={HOME.featuredWord} lead={HOME.featuredLead} action={<ArrowLink to="/search">All {LISTINGS.length} listings</ArrowLink>} />
        <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((l, i) => (
            <Reveal key={l.id} delay={(i % 3) * 0.06}>
              <ListingCard l={l} />
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  )
}

function Services() {
  return (
    <section aria-label="Services" className="on-dark bg-night py-16 text-white sm:py-24">
      <Container>
        <Reveal className="mb-12 grid gap-6 lg:grid-cols-[1fr_minmax(0,26rem)] lg:items-end">
          <BigWord className="text-white">{HOME.servicesWord}</BigWord>
        </Reveal>
        <ul className="grid border-t border-night-line sm:grid-cols-2 lg:grid-cols-4">
          {HOME.services.map((s, i) => (
            <li key={s.title} className="border-b border-night-line sm:border-r sm:[&:nth-child(2n)]:border-r-0 lg:border-b-0 lg:[&:nth-child(2n)]:border-r lg:last:border-r-0">
              <Link to={s.to} className="group flex h-full flex-col gap-6 p-6 transition-colors hover:bg-night-2 sm:p-8">
                <span className="text-sm text-night-muted tabular">0{i + 1}</span>
                <span className="text-[2rem] leading-none tracking-[-0.04em]">{s.title}</span>
                <span className="text-[0.9375rem] text-night-muted">{s.body}</span>
                <ArrowRight className="mt-auto size-5 transition-transform group-hover:translate-x-1.5" aria-hidden />
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}

function Developments() {
  return (
    <Section label="New developments">
      <Container>
        <SectionHeader word={HOME.developmentsWord} lead={HOME.developmentsLead} action={<ArrowLink to="/developments">All developments</ArrowLink>} />
        <div className="grid gap-x-6 gap-y-12 md:grid-cols-3">
          {DEVELOPMENTS.map((d, i) => (
            <Reveal key={d.id} delay={i * 0.06}>
              <DevelopmentCard d={d} />
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  )
}

function Team() {
  return (
    <Section label="Our agents" className="border-t border-line">
      <Container>
        <SectionHeader word={HOME.teamWord} lead={HOME.teamLead} action={<ArrowLink to="/agents">Find an agent</ArrowLink>} />
        <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4">
          {AGENTS.slice(0, 4).map((a, i) => (
            <Reveal key={a.id} delay={i * 0.05}>
              <AgentCard a={a} />
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  )
}

function Market() {
  const rows = AREA_INSIGHTS.slice(0, 5)
  return (
    <Section label="Market insights" className="border-t border-line">
      <Container>
        <SectionHeader word={HOME.insightsWord} lead={HOME.insightsLead} action={<ArrowLink to="/insights">Market insights</ArrowLink>} />
        <Reveal>
          <div className="relative overflow-x-auto">
            <table className="w-full min-w-[36rem] text-left">
              <thead>
                <tr className="border-b border-ink text-sm text-muted">
                  <th scope="col" className="py-3 font-normal">Neighbourhood</th>
                  <th scope="col" className="py-3 text-right font-normal">Median price</th>
                  <th scope="col" className="py-3 text-right font-normal">12 months</th>
                  <th scope="col" className="hidden py-3 text-right font-normal sm:table-cell">Days on market</th>
                  <th scope="col" className="py-3 pl-6 font-normal">
                    <span className="sr-only">Trend</span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.id} className="border-b border-line-strong">
                    <th scope="row" className="py-4 text-[1.1875rem] font-medium tracking-[-0.02em]">
                      <Link to={`/insights?area=${r.id}`} className="link-line inline-flex min-h-10 items-center">
                        {r.name}
                      </Link>
                    </th>
                    <td className="py-4 text-right tabular">{shortMoney(r.median)}</td>
                    <td className={`py-4 text-right tabular ${r.change < 0 ? 'text-danger' : ''}`}>
                      {r.change > 0 ? '+' : ''}
                      {r.change.toFixed(1)}%
                    </td>
                    <td className="hidden py-4 text-right tabular sm:table-cell">{r.days}</td>
                    <td className="py-4 pl-6">
                      <Sparkline values={r.index} className="ml-auto" />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>
      </Container>
    </Section>
  )
}

function ValuationCta() {
  return (
    <section aria-label="Valuation" className="bg-signal">
      <Container className="grid gap-8 py-16 sm:py-20 lg:grid-cols-[1fr_auto] lg:items-end">
        <div>
          <h2 className="font-display text-title max-w-[14ch] tracking-[-0.05em]">{HOME.valuationTitle}</h2>
          <p className="mt-4 max-w-xl text-lead">{HOME.valuationBody}</p>
        </div>
        <ButtonLink to="/valuation" size="lg" variant="solid">
          Value my home
          <ArrowRight className="size-5" aria-hidden />
        </ButtonLink>
      </Container>
    </section>
  )
}

export function Home() {
  useDocumentTitle()
  return (
    <>
      <Hero />
      <About />
      <Featured />
      <Services />
      <Developments />
      <Team />
      <Market />
      <ValuationCta />
    </>
  )
}

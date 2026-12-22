import { ArrowRight, Check } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router'

import { DAYS, HOME, SESSIONS, SITE, SPEAKERS, TIERS } from '../content'
import { ButtonLink } from '../components/Button'
import { Container } from '../components/Container'
import { Countdown } from '../components/Countdown'
import { FitText } from '../components/FitText'
import { Marquee } from '../components/Marquee'
import { SectionTitle } from '../components/PageHeader'
import { PastCarousel } from '../components/PastCarousel'
import { Photo } from '../components/Photo'
import { Reveal } from '../components/Reveal'
import { ScallopBadge } from '../components/ScallopBadge'
import { Segmented } from '../components/Segmented'
import { SessionCard } from '../components/SessionCard'
import { SpeakerCard } from '../components/SpeakerCard'
import { Tag } from '../components/Tag'
import { StampCard, TicketCard } from '../components/TicketCard'
import { Testimonials } from '../components/Testimonials'
import { money } from '../lib/format'
import { useDocumentTitle } from '../lib/useDocumentTitle'

export function Home() {
  useDocumentTitle()
  return (
    <>
      <Hero />
      <Summit />
      <Marquee items={HOME.marquee} />
      <Speakers />
      <AgendaPreview />
      <Testimonials />
      <PastCarousel />
      <TicketsPreview />
      <EarlyBird />
    </>
  )
}

function Hero() {
  return (
    <section aria-labelledby="hero-title" className="on-dark grid-paper overflow-x-clip px-4 pt-10 pb-20 sm:px-8 sm:pt-14 sm:pb-16 lg:px-10">
      <div className="mx-auto max-w-[1360px]">
        <div className="grain bg-forest px-4 pt-6 sm:px-8 sm:pt-10">
          <h1 id="hero-title" className="sr-only">
            {SITE.edition}: {HOME.heroLine.join(' ')}. {SITE.dates}, {SITE.venue}, {SITE.venueArea}.
          </h1>
          <div aria-hidden className="animate-fade-up">
            <FitText className="display pb-[0.02em] leading-[0.84] text-paper">{SITE.name}</FitText>
          </div>
        </div>
        <div className="relative">
          <div className="bg-pink px-4 pt-8 pb-14 text-center sm:py-14" aria-hidden>
            <p className="display text-[clamp(3rem,10.4vw,10rem)] leading-[0.9] text-ink">
              {HOME.heroLine[0]}
              <br />
              {HOME.heroLine[1]}
            </p>
          </div>
          <div
            className="absolute right-[2%] -bottom-14 w-[7.5rem] sm:bottom-auto sm:-top-[clamp(3.2rem,9vw,8rem)] sm:w-[clamp(7.5rem,17vw,15.5rem)] animate-pop-in [--rot:-8deg]"
            style={{ animationDelay: '300ms' }}
          >
            <ScallopBadge big={SITE.dayShort} small={SITE.monthYear} />
          </div>
        </div>
      </div>
    </section>
  )
}

function Summit() {
  return (
    <section aria-labelledby="summit-title" className="bg-tangerine px-4 py-14 sm:px-8 sm:py-20 lg:px-10">
      <div className="mx-auto max-w-[1240px]">
        <Reveal>
          <TicketCard
            main={
              <div>
                <h2 id="summit-title" className="display text-[clamp(2.6rem,5.6vw,5rem)] text-lime">
                  {HOME.summitTitle}
                </h2>
                <p className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-lg text-paper sm:text-xl">
                  <span>{SITE.dates}</span>
                  <span aria-hidden className="hidden h-5 w-px bg-paper/70 sm:block" />
                  <span>
                    {SITE.venue}, {SITE.venueArea}
                  </span>
                </p>
                <p className="mt-6 max-w-2xl leading-relaxed text-on-dark-muted">{HOME.summitIntro}</p>
                <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-4">
                  {HOME.stats.map((s) => (
                    <div key={s.label} className="flex flex-col-reverse border-l-2 border-lime pl-3">
                      <dt className="text-sm text-on-dark-muted">{s.label}</dt>
                      <dd className="display text-[2.4rem] text-paper">{s.value}</dd>
                    </div>
                  ))}
                </dl>
                <div className="mt-9 flex flex-wrap gap-3">
                  <ButtonLink to="/tickets" variant="lime" size="lg" chevrons>
                    Mua vé ngay
                  </ButtonLink>
                  <ButtonLink to="/agenda" variant="light" size="lg">
                    Xem lịch trình
                  </ButtonLink>
                </div>
              </div>
            }
            stub={
              <div className="flex h-full flex-col">
                <div className="bg-paper p-2 shadow-[var(--shadow-card)]">
                  <Photo name="summit" className="aspect-[4/5] w-full" />
                </div>
                <p className="mt-4 font-mono text-xs leading-relaxed text-on-dark-muted">
                  ADMIT ONE · {SITE.edition.toUpperCase()} · DOORS 08:00 {SITE.timezone}
                </p>
              </div>
            }
          />
        </Reveal>
      </div>
    </section>
  )
}

function Speakers() {
  const featured = SPEAKERS.filter((s) => s.featured).slice(0, 8)
  return (
    <section aria-labelledby="sp-title" className="bg-paper py-16 sm:py-24">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <SectionTitle>
              <span id="sp-title">{HOME.speakersTitle}</span>
            </SectionTitle>
            <p className="mt-3 max-w-md text-lg text-muted">{HOME.speakersIntro}</p>
          </div>
          <ButtonLink to="/speakers" variant="outline" chevrons>
            Tất cả diễn giả
          </ButtonLink>
        </div>
        <ul className="mt-12 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {featured.map((s, i) => (
            <li key={s.slug}>
              <Reveal delay={(i % 4) * 0.06}>
                <SpeakerCard speaker={s} index={i} />
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}

function AgendaPreview() {
  const [day, setDay] = useState<'1' | '2'>('1')
  const list = SESSIONS.filter((s) => s.day === Number(day) && s.room === 'Sân khấu chính' && s.kind !== 'social').slice(0, 6)
  return (
    <section aria-labelledby="ag-title" className="border-t-2 border-ink bg-cloud py-16 sm:py-24">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[minmax(0,22rem)_1fr]">
          <div>
            <Tag tone="ink">Main stage</Tag>
            <SectionTitle className="mt-4">
              <span id="ag-title">{HOME.agendaTitle}</span>
            </SectionTitle>
            <p className="mt-4 text-muted">Lưu các phiên bạn muốn, chúng tôi xếp ngày giúp bạn, có cảnh báo trùng giờ.</p>
            <Segmented
              label="Agenda day"
              className="mt-6"
              value={day}
              onChange={setDay}
              options={DAYS.map((d) => ({ value: String(d.day) as '1' | '2', label: d.label, sub: d.date }))}
            />
            <div className="mt-6">
              <ButtonLink to={`/agenda?day=${day}`} chevrons>
                Toàn bộ lịch trình
              </ButtonLink>
            </div>
          </div>
          <div className="grid gap-3">
            {list.map((s) => (
              <SessionCard key={s.id} session={s} />
            ))}
          </div>
        </div>
      </Container>
    </section>
  )
}

function TicketsPreview() {
  const shown = TIERS.filter((t) => t.id !== 'team')
  return (
    <section aria-labelledby="tk-title" className="border-t-2 border-ink bg-paper py-16 sm:py-24">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionTitle>
            <span id="tk-title">Chọn loại vé</span>
          </SectionTitle>
          <Link to="/tickets" className="inline-flex min-h-10 items-center gap-2 font-semibold underline decoration-2 underline-offset-4 hover:text-cobalt">
            So sánh mọi loại vé <ArrowRight aria-hidden className="size-4" />
          </Link>
        </div>
        <ul className="mt-10 grid gap-5 md:grid-cols-3">
          {shown.map((t) => (
            <li
              key={t.id}
              className={`flex flex-col rounded-[var(--radius-md)] border-2 border-ink p-6 ${t.featured ? 'bg-lime shadow-[var(--shadow-pop)]' : 'bg-paper'}`}
            >
              <div className="flex items-center justify-between gap-2">
                <h3 className="display text-[1.9rem]">{t.name}</h3>
                {t.featured && <Tag tone="ink">Được chọn nhiều nhất</Tag>}
              </div>
              <p className="mt-2 text-sm text-ink/75">{t.blurb}</p>
              <p className="mt-6 flex items-baseline gap-2">
                <span className="display text-[3.4rem]">{money(t.price)}</span>
                {t.was && <s className="text-sm text-ink/70">{money(t.was)}</s>}
              </p>
              <ul className="mt-4 grid gap-2 text-sm">
                {t.perks.slice(0, 3).map((p) => (
                  <li key={p} className="flex gap-2">
                    <Check aria-hidden className="mt-0.5 size-4 shrink-0" /> {p}
                  </li>
                ))}
              </ul>
              <ButtonLink to={`/checkout?tier=${t.id}`} variant={t.featured ? 'dark' : 'primary'} chevrons className="mt-6 self-start">
                Choose {t.name}
              </ButtonLink>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}

function EarlyBird() {
  return (
    <section aria-labelledby="eb-title" className="grid-paper-orange px-4 py-10 sm:px-8 sm:py-12 lg:px-10">
      <div className="mx-auto max-w-[1240px]">
        <StampCard>
          <div className="grid justify-items-center text-center">
            <h2 id="eb-title" className="display text-[clamp(2.4rem,6vw,5.2rem)] text-lime">
              {HOME.earlyBird.title[0]}
              <br />
              {HOME.earlyBird.title[1]}
            </h2>
            <Countdown to={HOME.earlyBird.deadline} tone="dark" className="mt-8" />
            <ButtonLink to="/tickets" variant="pink" size="lg" chevrons className="mt-8">
              {HOME.earlyBird.cta}
            </ButtonLink>
          </div>
        </StampCard>
      </div>
    </section>
  )
}

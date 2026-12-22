import { motion } from 'motion/react'
import { Link } from 'react-router'

import { Approach } from '../components/Approach'
import { ArrowLink } from '../components/ArrowLink'
import { Display, Eyebrow, Swashed, plain } from '../components/Display'
import { Photo } from '../components/Photo'
import { ProductCard } from '../components/ProductCard'
import { ProjectCard } from '../components/ProjectCard'
import { Reveal } from '../components/Reveal'
import { HOME, IMG, POSTS, PRODUCTS, PROJECTS, SITE } from '../content'
import { formatDate } from '../lib/format'
import { useDocumentTitle } from '../lib/useDocumentTitle'

const EASE = [0.22, 1, 0.36, 1] as const

function Hero() {
  const { hero } = HOME
  return (
    <section aria-labelledby="hero-title" className="on-dark relative isolate flex min-h-[max(40rem,100svh)] items-end overflow-hidden bg-espresso text-cream lg:max-h-[62rem]">
      <img src={IMG.hero} alt="" fetchPriority="high" className="absolute inset-0 -z-20 size-full animate-drift object-cover object-[62%_50%]" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgb(43_32_26/0.7)_0%,rgb(43_32_26/0.4)_45%,rgb(43_32_26/0.05)_100%)]" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-espresso/60 via-transparent to-espresso/25" />
      <div className="container-page pt-36 pb-16 lg:pb-24">
        <h1 id="hero-title" className="font-display text-[clamp(3.4rem,1.1rem+8.2vw,9.5rem)] leading-[0.94]">
          <span className="sr-only">{hero.lines.map(plain).join(" ")}</span>
          {hero.lines.map((l, i) => (
            <motion.span
              key={l}
              aria-hidden
              className="block"
              style={{ paddingLeft: `${[0, 0.42, 0.88][i]}em` }}
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.15 + i * 0.12, ease: EASE }}
            >
              <Swashed text={l} />
            </motion.span>
          ))}
        </h1>
        <motion.div
          className="mt-10 max-w-[21rem] sm:ml-[clamp(3rem,1rem+7vw,8.5rem)] lg:ml-[clamp(6rem,4rem+7vw,12.5rem)]"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.6, ease: EASE }}
        >
          <p className="text-[15.5px] leading-[1.55] text-cream">{hero.body}</p>
          <ArrowLink to={hero.cta.to} tone="light" className="mt-9">
            {hero.cta.label}
          </ArrowLink>
        </motion.div>
      </div>
      <div className="pointer-events-none absolute right-0 bottom-0 hidden p-10 text-right lg:block">
        <p className="label-track text-cream-muted">Showroom</p>
        <p className="mt-2 text-[14px] text-cream">
          {SITE.address[0]}, {SITE.address[1].split(' ').slice(1).join(' ')}
        </p>
      </div>
    </section>
  )
}

function About() {
  const { about } = HOME
  return (
    <section aria-labelledby="about-title" className="bg-paper">
      <div className="container-page grid gap-14 py-24 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-20 lg:py-36">
        <Reveal className="flex flex-col lg:pt-10">
          <Eyebrow>{about.eyebrow}</Eyebrow>
          <Display id="about-title" lines={about.title} size="lg" className="mt-4" />
          <p className="mt-9 max-w-[30rem] text-[15.5px] leading-[1.6] text-ink-2">{about.body}</p>
          <ArrowLink to={about.cta.to} className="mt-10">
            {about.cta.label}
          </ArrowLink>
          <dl className="mt-16 grid max-w-md grid-cols-3 gap-6 border-t border-line pt-8">
            {about.stats.map((s) => (
              <div key={s.label} className="flex flex-col">
                <dt className="order-2 mt-1 text-[12.5px] text-muted">{s.label}</dt>
                <dd className="font-serif text-[2.25rem] leading-none">{s.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
        <div className="grid grid-cols-[1.8fr_1fr] items-start gap-3 sm:gap-4">
          <Reveal>
            <Photo src={IMG.bedroom} alt="A bedroom wrapped in carved oak ribbons, looking out onto pine forest" ratio="2 / 3" />
          </Reveal>
          <Reveal delay={0.12}>
            <Photo src={IMG.fireside} alt="A boucle lounge chair beside a plaster fireplace" ratio="7 / 8" />
            <p className="mt-4 text-[13px] leading-snug text-muted">House in the Pines, Lüneburg Heath. Living room and main bedroom.</p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

function Collection() {
  const { collection } = HOME
  return (
    <section aria-labelledby="collection-title" className="bg-linen">
      <div className="container-page py-24 lg:py-32">
        <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <Eyebrow>{collection.eyebrow}</Eyebrow>
            <Display id="collection-title" lines={collection.title} size="md" className="mt-4" />
          </div>
          <div className="max-w-sm">
            <p className="text-[15px] text-ink-2">{collection.body}</p>
            <ArrowLink to={collection.cta.to} className="mt-7">
              {collection.cta.label}
            </ArrowLink>
          </div>
        </div>
        <div className="mt-14 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4">
          {PRODUCTS.slice(0, 4).map((p, i) => (
            <Reveal key={p.slug} delay={i * 0.06}>
              <ProductCard product={p} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function Projects() {
  const { projects } = HOME
  const [a, b] = PROJECTS
  return (
    <section aria-labelledby="projects-title" className="bg-paper">
      <div className="container-page py-24 lg:py-32">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <div>
            <Eyebrow>{projects.eyebrow}</Eyebrow>
            <Display id="projects-title" lines={projects.title} size="md" className="mt-4" />
          </div>
          <ArrowLink to={projects.cta.to}>{projects.cta.label}</ArrowLink>
        </div>
        <div className="mt-14 grid gap-14 md:grid-cols-[1.25fr_1fr] md:gap-8 lg:gap-14">
          <Reveal>
            <ProjectCard project={a} ratio="5 / 4" index={0} />
            <p className="mt-4 max-w-md text-[15px] text-ink-2">{a.summary}</p>
          </Reveal>
          <Reveal delay={0.1} className="md:mt-40">
            <ProjectCard project={b} ratio="4 / 5" index={1} />
            <p className="mt-4 max-w-md text-[15px] text-ink-2">{b.summary}</p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

function Journal() {
  const { journal } = HOME
  const [lead, ...rest] = POSTS
  return (
    <section aria-labelledby="journal-title" className="bg-paper">
      <div className="container-page border-t border-line py-24 lg:py-32">
        <div className="text-center">
          <Eyebrow>{journal.eyebrow}</Eyebrow>
          <Display id="journal-title" lines={journal.title} size="lg" className="mt-4" />
        </div>
        <div className="mt-16 grid gap-12 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
          <Reveal>
            <article className="group/lead relative">
              <Photo src={lead.image} alt="" ratio="5 / 6" imgClassName="transition-transform duration-[1.4s] ease-[var(--ease-out-soft)] group-hover/lead:scale-[1.03]" />
              <h3 className="mt-6 font-serif text-[clamp(1.375rem,1.1rem+0.8vw,1.875rem)] tracking-[0.01em] uppercase">
                <Link to={`/journal/${lead.slug}`} className="stretched after:absolute after:inset-0 focus-visible:outline-none [&:focus-visible]:after:outline-2 [&:focus-visible]:after:outline-offset-4 [&:focus-visible]:after:outline-ink">
                  {lead.title}
                </Link>
              </h3>
              <p className="mt-2 text-[13px] text-muted">
                {lead.category} · <time dateTime={lead.date}>{formatDate(lead.date)}</time> · {lead.minutes} min read
              </p>
            </article>
          </Reveal>
          <div className="flex flex-col">
            <div className="grid grid-cols-2 items-start gap-4">
              {rest.slice(0, 2).map((p, i) => (
                <Reveal key={p.slug} delay={i * 0.1} className={i === 1 ? 'mt-14' : ''}>
                  <article className="group/jp relative">
                    <Photo src={p.image} alt="" ratio={i === 0 ? '4 / 5' : '1 / 1'} />
                    <h3 className="mt-4 font-serif text-[17px] leading-snug uppercase">
                      <Link to={`/journal/${p.slug}`} className="stretched after:absolute after:inset-0 focus-visible:outline-none [&:focus-visible]:after:outline-2 [&:focus-visible]:after:outline-offset-4 [&:focus-visible]:after:outline-ink">
                        {p.title}
                      </Link>
                    </h3>
                    <p className="mt-1 text-[13px] text-muted">{p.minutes} min read</p>
                  </article>
                </Reveal>
              ))}
            </div>
            <ul className="mt-12 border-t border-line">
              {rest.slice(2).map((p) => (
                <li key={p.slug} className="border-b border-line">
                  <Link to={`/journal/${p.slug}`} className="group/row flex min-h-16 items-center justify-between gap-6 py-4">
                    <span className="font-serif text-[18px] uppercase">{p.title}</span>
                    <span className="shrink-0 text-[13px] text-muted">{formatDate(p.date)}</span>
                  </Link>
                </li>
              ))}
            </ul>
            <ArrowLink to={journal.cta.to} className="mt-10">
              {journal.cta.label}
            </ArrowLink>
          </div>
        </div>
      </div>
    </section>
  )
}

function Visit() {
  const { visit } = HOME
  return (
    <section aria-labelledby="visit-title" className="bg-sand">
      <div className="grid lg:grid-cols-2">
        <Photo src={IMG.showroom} alt="The Halde Haus showroom floor in a converted Altona warehouse" className="min-h-[22rem] lg:min-h-[40rem]" />
        <div className="flex flex-col justify-center px-5 py-20 sm:px-10 lg:px-20">
          <Eyebrow>{visit.eyebrow}</Eyebrow>
          <Display id="visit-title" lines={visit.title} size="md" className="mt-4" />
          <p className="mt-8 max-w-md text-[15.5px] leading-relaxed text-ink-2">{visit.body}</p>
          <dl className="mt-10 grid max-w-md gap-2 text-[14px]">
            {SITE.hours.map((h) => (
              <div key={h.days} className="flex justify-between gap-4 border-b border-line-strong/60 pb-2">
                <dt className="text-muted">{h.days}</dt>
                <dd>{h.time}</dd>
              </div>
            ))}
          </dl>
          <ArrowLink to={visit.cta.to} className="mt-10">
            {visit.cta.label}
          </ArrowLink>
        </div>
      </div>
    </section>
  )
}

export function Home() {
  useDocumentTitle()
  return (
    <>
      <Hero />
      <About />
      <Approach />
      <Collection />
      <Projects />
      <Journal />
      <Visit />
    </>
  )
}

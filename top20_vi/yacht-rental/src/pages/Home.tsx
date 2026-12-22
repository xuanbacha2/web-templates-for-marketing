import { Link } from 'react-router'

import { ButtonLink } from '../components/Button'
import { Container } from '../components/Container'
import { DestinationTile } from '../components/DestinationTile'
import { Photo } from '../components/Photo'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { YachtCard } from '../components/YachtCard'
import { destinations, home, services, yachts } from '../content'
import { useTitle } from '../lib/useTitle'
import { Hero } from '../sections/Hero'

export function Home() {
  useTitle()
  const featured = ['hai-au-bac', 'buom-trang-lan-ha', 'hoang-hon-vinh', 'dong-duong-co-dien', 'nam-du-ii', 'con-son-vien-duong'].map((s) => yachts.find((y) => y.slug === s)!)
  const count = (slug: string) => yachts.filter((y) => y.destination === slug).length
  return (
    <>
      <Hero />

      <section aria-label="Tổng quan" className="border-b border-line">
        <Container className="grid grid-cols-2 lg:grid-cols-4">
          {home.stats.map((s, i) => (
            <div key={s.label} className={`py-10 ${i % 2 ? 'border-l border-line pl-6' : ''} ${i === 2 ? 'lg:border-l lg:pl-6' : ''} ${i > 1 ? 'border-t border-line lg:border-t-0' : ''}`}>
              <p className="font-serif text-[52px] leading-none text-ink">{s.value}</p>
              <p className="mt-3 max-w-[200px] text-[15px] leading-snug text-muted">{s.label}</p>
            </div>
          ))}
        </Container>
      </section>

      <section className="py-24 lg:py-32">
        <Container>
          <Reveal>
            <SectionHeading eyebrow={home.introEyebrow} title={home.introTitle} text={home.introText} action={<ButtonLink to="/collection" variant="outline">Xem toàn bộ đội tàu</ButtonLink>} />
          </Reveal>
          <div className="mt-14 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((y, i) => (
              <Reveal key={y.slug} delay={(i % 3) * 0.08}>
                <YachtCard yacht={y} />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-shell py-24 lg:py-32">
        <Container>
          <Reveal>
            <SectionHeading eyebrow={home.destinationsEyebrow} title={home.destinationsTitle} action={<ButtonLink to="/destinations" variant="ghost" arrow>Xem cả 6 vịnh</ButtonLink>} />
          </Reveal>
          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {destinations.map((d, i) => (
              <Reveal key={d.slug} delay={(i % 3) * 0.06} className={i === 0 ? 'sm:col-span-2 lg:row-span-2' : ''}>
                <DestinationTile d={d} count={count(d.slug)} tall={i === 0} />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-24 lg:py-32">
        <Container className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal className="relative aspect-[4/3] overflow-hidden lg:aspect-[5/6]">
            <Photo name="deck" alt="Bàn tiệc tối trên boong sau du thuyền lúc hoàng hôn" />
          </Reveal>
          <Reveal delay={0.1}>
            <SectionHeading eyebrow={services.eyebrow} title={services.title} text={services.lede} />
            <ul className="mt-10 border-t border-line">
              {services.items.map((s) => (
                <li key={s.title} className="flex gap-6 border-b border-line py-5">
                  <span className="w-44 shrink-0 font-serif text-[23px] leading-tight text-ink">{s.title}</span>
                  <span className="text-[15px] leading-relaxed text-muted">{s.text}</span>
                </li>
              ))}
            </ul>
            <ButtonLink to="/services" variant="ghost" arrow className="mt-8">
              Xem chi tiết dịch vụ
            </ButtonLink>
          </Reveal>
        </Container>
      </section>

      <section className="border-y border-line bg-shell py-24 lg:py-32">
        <Container>
          <Reveal>
            <SectionHeading eyebrow={home.stepsEyebrow} title={home.stepsTitle} align="center" />
          </Reveal>
          <ol className="mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0">
            {home.steps.map((s, i) => (
              <li key={s.title} className={i ? 'lg:border-l lg:border-line lg:pl-8' : 'lg:pr-8'}>
                <Reveal className="lg:pr-6">
                  <span className="font-serif text-[22px] text-muted">0{i + 1}</span>
                  <h3 className="mt-4 text-[20px] font-medium text-ink">{s.title}</h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-muted">{s.text}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="py-24 lg:py-32" aria-labelledby="quotes-title">
        <Container>
          <h2 id="quotes-title" className="sr-only">
            {home.quotesEyebrow}
          </h2>
          <div className="grid gap-12 lg:grid-cols-3">
            {home.quotes.map((q, i) => (
              <Reveal key={q.by} delay={i * 0.08}>
                <figure className="flex h-full flex-col border-t border-ink pt-8">
                  <blockquote className="font-serif text-[26px] leading-[1.25] text-ink">“{q.text}”</blockquote>
                  <figcaption className="mt-auto pt-8 text-[15px] text-muted">
                    <span className="text-ink">{q.by}</span>
                    <br />
                    {q.where}
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="relative overflow-hidden">
        <Photo name="conDao" alt="" className="absolute inset-0" />
        <span aria-hidden className="absolute inset-0 bg-ink/25" />
        <Container className="relative py-24 lg:py-36">
          <Reveal className="max-w-[560px] bg-paper p-8 sm:p-12">
            <h2 className="font-serif text-title text-ink">{home.ctaTitle}</h2>
            <p className="mt-4 text-[17px] leading-relaxed text-ink-2">{home.ctaText}</p>
            <div className="mt-8 flex flex-wrap items-center gap-6">
              <ButtonLink to="/contact">{home.ctaButton}</ButtonLink>
              <Link to="/collection" className="inline-flex min-h-10 items-center text-[15px] text-ink underline underline-offset-4">
                Hoặc tự lọc trong đội tàu
              </Link>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  )
}

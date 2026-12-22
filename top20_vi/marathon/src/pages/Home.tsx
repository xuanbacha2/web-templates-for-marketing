import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router'

import { ArrowDisc, ArrowPill, ButtonLink } from '../components/Button'
import { AnnouncementCard, NewsCard, PhotoCard } from '../components/Cards'
import { Countdown } from '../components/Countdown'
import { HeroCarousel } from '../components/HeroCarousel'
import { Accordion } from '../components/Accordion'
import { SectionTitle } from '../components/Layout'
import { Reveal } from '../components/Reveal'
import { SponsorStrip } from '../components/Sponsors'
import { PageSheet, TopSheet } from '../components/TopSheet'
import { ANNOUNCEMENTS, FAQS, HERO, IMAGES, NEWS, PROGRAM, SITE, SOCIALS } from '../content'
import { useDocumentTitle } from '../lib/useDocumentTitle'

export function Home() {
  useDocumentTitle()
  return (
    <>
      <TopSheet className="pb-10 sm:pb-14">
        <div className="grid gap-3 lg:grid-cols-[42fr_58fr] lg:gap-3">
          <div className="grid gap-3 lg:grid-rows-[1fr_auto]">
            <div className="on-iris flex flex-col justify-center rounded-[var(--radius-lg)] bg-iris px-6 py-9 text-white sm:px-11 sm:py-10">
              <p className="mb-3 text-[0.72rem] font-semibold tracking-[0.14em] text-on-iris-muted uppercase">{SITE.name} · {SITE.year}</p>
              <h1 className="text-[2.15rem] leading-[1.15] font-semibold tracking-[-0.005em] sm:text-[3rem]">
                {HERO.title[0]}
                <br />
                {HERO.title[1]}
              </h1>
              <p className="mt-5 max-w-[30rem] text-[0.9rem] leading-[1.65] text-on-iris-muted sm:text-[0.95rem]">{HERO.body}</p>
              <div className="mt-7">
                <ArrowPill to="/enter">{HERO.cta}</ArrowPill>
              </div>
            </div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <Link to="/course" className="on-photo group relative isolate block min-h-44 overflow-hidden rounded-[var(--radius-lg)] bg-tint">
                <img src={HERO.tile.src} alt={HERO.tile.alt} className="absolute inset-0 size-full object-cover transition-transform duration-[900ms] group-hover:scale-105" />
                <span className="absolute inset-0 bg-[#14123a]/15" aria-hidden />
                <span className="absolute inset-0 grid place-items-center">
                  <ArrowDisc tone="glass" />
                </span>
                <span className="sr-only">{HERO.tile.label}</span>
              </Link>
              <Countdown dateLabel={SITE.dateLabel} timeLabel={SITE.timeLabel} className="min-h-44" />
            </div>
          </div>
          <HeroCarousel slides={HERO.slides} className="min-h-[340px] sm:min-h-[460px] lg:min-h-[560px]" />
        </div>

        <section aria-labelledby="sponsors-h" className="mt-14 px-2 sm:mt-16">
          <SectionTitle id="sponsors-h">Đơn vị tổ chức &amp; Đối tác đồng hành</SectionTitle>
          <SponsorStrip className="mt-9" />
        </section>
      </TopSheet>

      <PageSheet labelledBy="program-h">
        <h2 id="program-h" className="sr-only">
          Giáo án tập luyện và thông báo mới
        </h2>
        <div className="grid gap-4 lg:grid-cols-[38fr_62fr]">
          <Reveal>
            <PhotoCard to={PROGRAM.to} image={IMAGES.program} alt="Vận động viên đang chạy tập đường dài lúc sáng sớm" title={PROGRAM.title} body={PROGRAM.body} className="min-h-[380px] lg:h-full lg:min-h-[470px]" />
          </Reveal>
          <div className="flex flex-col gap-4">
            {ANNOUNCEMENTS.map((a, i) => (
              <Reveal key={a.title} delay={i * 0.06} className="flex-1">
                <AnnouncementCard {...a} featured={i === 0} className="h-full" />
              </Reveal>
            ))}
          </div>
        </div>
      </PageSheet>

      <PageSheet labelledBy="social-h" className="px-5 py-10 sm:px-10 sm:py-14">
        <div className="grid items-center gap-8 lg:grid-cols-[40fr_60fr] lg:gap-14">
          <div>
            <h2 id="social-h" className="text-[1.75rem] leading-[1.15] font-semibold sm:text-[2.2rem]">
              Cộng đồng runner
              <br />
              trên mạng xã hội
            </h2>
            <ul className="mt-6">
              {SOCIALS.map((s) => (
                <li key={s.id}>
                  <a href={s.href} target="_blank" rel="noreferrer" className="group flex min-h-16 items-center justify-between gap-4 border-b border-ink/70 py-3 transition-colors hover:border-iris">
                    <span>
                      <span className="block text-[0.85rem] font-semibold">{s.label}</span>
                      <span className="block text-[0.75rem] text-muted">{s.handle}</span>
                    </span>
                    <ArrowUpRight aria-hidden className="size-4 transition-transform duration-[var(--duration-base)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-iris-ink" />
                    <span className="sr-only">(mở tab mới)</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <Reveal>
            <img src={IMAGES.social} alt="Hai vận động viên ôm nhau ăn mừng sau khi cán vạch đích marathon" className="aspect-[16/9] w-full rounded-[var(--radius-lg)] object-cover" />
          </Reveal>
        </div>

        <div className="mt-16 sm:mt-20">
          <SectionTitle>Tin tức đường chạy</SectionTitle>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {NEWS.map((n, i) => (
              <Reveal key={n.slug} delay={i * 0.06}>
                <NewsCard to={`/news/${n.slug}`} image={n.image} alt={n.alt} label={n.label} title={n.title} />
              </Reveal>
            ))}
          </div>
        </div>
      </PageSheet>

      <PageSheet id="faq" labelledBy="faq-h" tint className="px-4 py-12 sm:py-16">
        <div className="mx-auto max-w-[620px]">
          <SectionTitle id="faq-h" caps>
            Câu hỏi thường gặp
          </SectionTitle>
          <Accordion className="mt-8" defaultOpen={['0']} items={FAQS.slice(0, 5).map((f, i) => ({ id: String(i), title: f.q, body: f.a }))} />
          <div className="mt-8 text-center">
            <ButtonLink to="/faq" variant="soft">
              Xem tất cả câu hỏi
            </ButtonLink>
          </div>
        </div>
      </PageSheet>
    </>
  )
}

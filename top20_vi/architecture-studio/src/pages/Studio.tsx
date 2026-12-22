import { Star } from 'lucide-react'

import { Avatar } from '../components/Avatar'
import { BracketLabel, BracketLink } from '../components/BracketLink'
import { ButtonArrow, ButtonLink } from '../components/Button'
import { Tag } from '../components/Chip'
import { PageHeader, SectionHeading } from '../components/PageHeader'
import { Photo } from '../components/Photo'
import { StatFigure } from '../components/StatFigure'
import { AWARDS, HOME, REVIEWS, STUDIO, TEAM } from '../content'
import { useDocumentTitle } from '../lib/useDocumentTitle'

export function Studio() {
  useDocumentTitle('Studio')
  return (
    <>
      <PageHeader eyebrow="Studio" title={STUDIO.title as [string, string]} intro={STUDIO.intro} />
      <section aria-label="The studio in numbers" className="container-page py-14">
        <div className="grid gap-4 lg:grid-cols-[1.5fr_1fr]">
          <Photo photo="lobby" grade className="aspect-[16/10] rounded-[var(--radius-lg)]" />
          <div className="grid grid-cols-2 gap-4">
            {STUDIO.stats.map((s, i) => (
              <div key={s.label} className={i === 0 ? 'flex flex-col justify-between rounded-[var(--radius-lg)] bg-signal p-6' : 'flex flex-col justify-between rounded-[var(--radius-lg)] bg-mist p-6'}>
                <StatFigure value={s.value} size="md" bar={false} />
                <p className="mt-6 font-display text-[1.1rem] tracking-[-0.03em]">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="values" className="container-page py-16">
        <SectionHeading id="values" eyebrow="How we work" title="Three rules" />
        <ol className="mt-12 grid gap-px overflow-hidden rounded-[var(--radius-lg)] border border-line bg-line md:grid-cols-3">
          {STUDIO.values.map((v, i) => (
            <li key={v.title} className="flex flex-col gap-10 bg-paper p-8">
              <Tag tone={HOME.approach.tags[i].tone} className="self-start">
                {v.title}
              </Tag>
              <p className="font-display text-[1.6rem] leading-[1.1] tracking-[-0.035em] normal-case">{v.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="team" className="container-page py-16">
        <SectionHeading id="team" eyebrow="People" title="The team" action={<BracketLink to="/careers">Gia nhập văn phòng</BracketLink>} />
        <ul className="mt-12 grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-3 lg:grid-cols-6">
          {TEAM.map((t) => (
              <li key={t.name}>
                <Photo photo={t.photo} alt={`Portrait of ${t.name}`} grade className="aspect-[3/4] rounded-[var(--radius-md)]" />
                <p className="mt-4 font-medium">{t.name}</p>
                <p className="text-sm text-muted">
                  {t.role}, {t.city}
                </p>
              </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="awards" className="on-dark bg-night text-white">
        <div className="container-page grid gap-12 py-20 lg:grid-cols-[1fr_2fr]">
          <div>
            <BracketLabel tone="light" as="h2">
              <span id="awards">Ghi nhận</span>
            </BracketLabel>
            <p className="mt-8 max-w-sm text-[15px] text-night-muted">Giải thưởng không phải lý do chúng tôi làm nghề, nhưng chúng tôi biết ơn ban giám khảo và các khách hàng đã cùng làm nên công trình.</p>
          </div>
          <ul className="border-t border-night-line">
            {AWARDS.map((a) => (
              <li key={a.name} className="grid grid-cols-[4rem_1fr] gap-4 border-b border-night-line py-5 md:grid-cols-[5rem_1fr_14rem]">
                <span className="text-sm text-night-muted tabular-nums">{a.year}</span>
                <span className="font-display text-[1.35rem] tracking-[-0.03em] normal-case">{a.name}</span>
                <span className="col-start-2 text-sm text-night-muted md:col-start-auto md:text-right">{a.project}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="reviews" className="container-page py-20">
        <SectionHeading id="reviews" eyebrow="Clients" title="In their words" />
        <ul className="mt-12 grid gap-4 md:grid-cols-3">
          {REVIEWS.map((r) => (
            <li key={r.name} className="flex flex-col justify-between gap-10 rounded-[var(--radius-lg)] border border-line p-7">
              <div>
                <p role="img" className="flex items-center gap-1" aria-label={`Rated ${r.rating} out of 5`}>
                  {[0, 1, 2, 3, 4].map((n) => (
                    <Star key={n} aria-hidden className="size-4" fill={n < Math.round(r.rating) ? 'currentColor' : 'none'} />
                  ))}
                </p>
                <blockquote className="mt-5 font-display text-[1.45rem] leading-[1.15] tracking-[-0.035em] normal-case">“{r.quote}”</blockquote>
              </div>
              <div className="flex items-center gap-3">
                <Avatar photo={r.photo} size={44} />
                <div>
                  <p className="font-medium">{r.name}</p>
                  <p className="text-sm text-muted">{r.role}</p>
                </div>
              </div>
            </li>
          ))}
        </ul>
        <div className="mt-14">
          <ButtonLink to="/contact" size="lg" iconRight={<ButtonArrow />}>
            {HOME.cta.button}
          </ButtonLink>
        </div>
      </section>
    </>
  )
}

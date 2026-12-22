import { Check, Minus, ShieldCheck, Users } from 'lucide-react'

import { Accordion } from '../components/Accordion'
import { ButtonLink } from '../components/Button'
import { Container } from '../components/Container'
import { Countdown } from '../components/Countdown'
import { PageHeader, SectionTitle } from '../components/PageHeader'
import { Reveal } from '../components/Reveal'
import { Tag } from '../components/Tag'
import { FAQS, HOME, TICKETS, TIERS } from '../content'
import { cx } from '../lib/cx'
import { money } from '../lib/format'
import { useDocumentTitle } from '../lib/useDocumentTitle'

export function Tickets() {
  useDocumentTitle('Tickets')
  return (
    <>
      <PageHeader eyebrow="Early-bird pricing" title={TICKETS.title} strap={TICKETS.intro}>
        <div className="flex flex-wrap items-center gap-4">
          <Countdown to={HOME.earlyBird.deadline} />
          <p className="font-mono text-sm text-on-dark-muted">tới khi hết giá sớm</p>
        </div>
      </PageHeader>
      <section aria-label="Loại vés" className="grid-paper-orange py-14 sm:py-20">
        <Container>
          <ul className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {TIERS.map((t, i) => {
              const sold = t.left === 0
              return (
                <li key={t.id}>
                  <Reveal delay={i * 0.06} className="h-full">
                    <div
                      className={cx(
                        'flex h-full flex-col rounded-[var(--radius-md)] border-2 border-ink p-6',
                        t.featured ? 'bg-lime shadow-[var(--shadow-pop)]' : 'bg-paper',
                      )}
                    >
                      <div className="flex min-h-7 flex-wrap items-center gap-2">
                        {t.featured && <Tag tone="ink">Được chọn nhiều nhất</Tag>}
                        {t.left < 60 && !sold && <Tag tone="pink">Only {t.left} left</Tag>}
                        {t.min && (
                          <Tag tone="paper">
                            <Users aria-hidden className="size-3" /> {t.min}+ people
                          </Tag>
                        )}
                      </div>
                      <h2 className="display mt-4 text-[2.2rem]">{t.name}</h2>
                      <p className="mt-2 text-sm text-ink/75">{t.blurb}</p>
                      <p className="mt-6 flex items-baseline gap-2">
                        <span className="display text-[3.6rem]">{money(t.price)}</span>
                        <span className="text-sm text-ink/70">{t.min ? 'per person' : ''}</span>
                        {t.was && <s className="text-sm text-ink/70">{money(t.was)}</s>}
                      </p>
                      <ul className="mt-5 grid gap-2.5 text-sm">
                        {t.perks.map((p) => (
                          <li key={p} className="flex gap-2">
                            <Check aria-hidden className="mt-0.5 size-4 shrink-0" />
                            {p}
                          </li>
                        ))}
                      </ul>
                      <div className="mt-auto pt-7">
                        <ButtonLink
                          to={`/checkout?tier=${t.id}`}
                          variant={t.featured ? 'dark' : 'primary'}
                          chevrons
                          className="w-full"
                          aria-label={`Choose ${t.name}, ${money(t.price)}`}
                        >
                          Choose {t.name}
                        </ButtonLink>
                      </div>
                    </div>
                  </Reveal>
                </li>
              )
            })}
          </ul>
          <p className="mt-8 flex items-center justify-center gap-2 text-center font-semibold text-ink">
            <ShieldCheck aria-hidden className="size-5" /> {TICKETS.guarantee}
          </p>
        </Container>
      </section>
      <section aria-labelledby="cmp" className="bg-paper py-16 sm:py-24">
        <Container>
          <SectionTitle>
            <span id="cmp">So sánh các loại vé</span>
          </SectionTitle>
          <div
            className="mt-8 overflow-x-auto rounded-[var(--radius-md)] border-2 border-ink"
            tabIndex={0}
            aria-label="Ticket comparison table, scrolls sideways on small screens"
          >
            <table className="w-full min-w-[640px] border-collapse text-left text-sm">
              <thead className="bg-ink text-paper">
                <tr>
                  <th scope="col" className="p-4 font-mono text-xs tracking-[0.06em] uppercase">
                    Bạn nhận được gì
                  </th>
                  {TIERS.map((t) => (
                    <th key={t.id} scope="col" className="p-4 text-center font-semibold">
                      {t.name}
                      <span className="block font-mono text-xs font-normal text-on-dark-muted">{money(t.price)}</span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {TICKETS.compare.map((row, i) => (
                  <tr key={row.label} className={i % 2 ? 'bg-cloud' : 'bg-paper'}>
                    <th scope="row" className="p-4 font-medium">
                      {row.label}
                    </th>
                    {TIERS.map((t) => (
                      <td key={t.id} className="p-4 text-center">
                        {row.tiers.includes(t.id) ? (
                          <span className="inline-grid size-7 place-items-center rounded-full bg-lime ring-2 ring-ink">
                            <Check className="size-4" aria-label="Included" />
                          </span>
                        ) : (
                          <Minus className="mx-auto size-4 text-muted" aria-label="Not included" />
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Container>
      </section>
      <section aria-labelledby="tq" className="border-t-2 border-ink bg-cloud py-16 sm:py-24">
        <Container className="grid gap-10 lg:grid-cols-[22rem_1fr]">
          <div>
            <SectionTitle>
              <span id="tq">Câu hỏi về vé</span>
            </SectionTitle>
            <ButtonLink to="/faq" variant="outline" chevrons className="mt-6">
              Tất cả câu hỏi
            </ButtonLink>
          </div>
          <Accordion items={FAQS.filter((f) => /refund|invoice|discount|workshops/i.test(f.q))} />
        </Container>
      </section>
    </>
  )
}

import { ConciergeBell, Sparkles, Wine } from 'lucide-react'
import { useSearchParams } from 'react-router'

import { EnquiryForm } from '../components/EnquiryForm'
import { PageHero } from '../components/PageHero'
import { Reveal } from '../components/Reveal'
import { SpaceFeature } from '../components/SpaceFeature'
import { SectionHeading } from '../components/Typography'
import { PACKAGES, PRIVATE_PAGE, SPACES } from '../data'
import { formatMoney } from '../lib/format'
import { useDocumentTitle } from '../lib/useDocumentTitle'

export function PrivateEvents() {
  useDocumentTitle('Tiệc riêng')
  const [params] = useSearchParams()
  return (
    <>
      <PageHero photo="ballroom" eyebrow={PRIVATE_PAGE.eyebrow} icon={Sparkles} title={PRIVATE_PAGE.title}>
        <p>{PRIVATE_PAGE.intro}</p>
      </PageHero>

      <section aria-labelledby="spaces-title" className="py-20 lg:py-28">
        <div className="container-page">
          <Reveal>
            <SectionHeading id="spaces-title" eyebrow="Không gian sự kiện" icon={Sparkles} title="Ba không gian, một đội ngũ" align="center" />
          </Reveal>
          <div className="mt-16 flex flex-col gap-24 lg:mt-20 lg:gap-32">
            {SPACES.map((s, i) => (
              <SpaceFeature key={s.slug} space={s} flip={i % 2 === 1} detail />
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="packages-title" className="border-y border-line bg-[#faf8f5] py-20 lg:py-28">
        <div className="container-page">
          <Reveal>
            <SectionHeading id="packages-title" eyebrow="Gói tiệc" icon={Wine} title="Đồ uống và đồ ăn, đã có sẵn" align="center" intro="Chọn một gói làm mốc rồi chúng tôi chỉnh theo ý bạn. Giá tính theo khách; mức chi tối thiểu áp dụng theo từng không gian." />
          </Reveal>
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {PACKAGES.map((p, i) => (
              <Reveal key={p.name} delay={i * 0.08} className="h-full">
                <article className={`flex h-full flex-col border p-8 notch-tl [--notch:var(--notch-md)] ${i === 1 ? 'border-gold bg-night text-smoke on-dark' : 'border-line bg-paper'}`}>
                  <h3 className="font-display text-[1.9rem]">{p.name}</h3>
                  <p className="mt-3">
                    <span className={`font-display text-[2.6rem] ${i === 1 ? 'text-gold-light' : 'text-gold-ink'}`}>{formatMoney(p.price)}</span>{' '}
                    <span className={i === 1 ? 'text-smoke/75' : 'text-muted'}>{p.per}</span>
                  </p>
                  <ul className="mt-6 space-y-3 border-t border-current/15 pt-6">
                    {p.items.map((it) => (
                      <li key={it} className="flex gap-3">
                        <span aria-hidden className="mt-3 h-px w-4 shrink-0 bg-gold" />
                        {it}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="enquire" aria-labelledby="enquire-title" className="scroll-mt-20 bg-[linear-gradient(115deg,#ffffff_0%,var(--color-cream)_50%,var(--color-cream-2)_100%)] py-20 lg:py-28">
        <div className="container-page max-w-[60rem]">
          <SectionHeading id="enquire-title" eyebrow="Gửi yêu cầu" icon={ConciergeBell} title="Lên kế hoạch tiệc" align="center" intro="Cho chúng tôi biết buổi tiệc của bạn ra sao, đội tổ chức sẽ gửi lịch trống và báo giá." />
          <div className="mt-12 border border-gold/30 bg-paper/80 p-6 sm:p-10">
            <EnquiryForm key={params.get("space") ?? "any"} initialSpace={params.get("space") ?? undefined} />
          </div>
        </div>
      </section>
    </>
  )
}

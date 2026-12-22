import { OfferCard } from '../components/OfferCard'
import { PageHero } from '../components/PageHero'
import { Reveal } from '../components/Reveal'
import { Section } from '../components/Section'
import { OFFERS } from '../content'
import { useDocumentTitle } from '../lib/useDocumentTitle'

export function Offers() {
  useDocumentTitle('Gói ưu đãi')
  return (
    <>
      <PageHero image="poolTerrace" eyebrow="Gói ưu đãi" title={['Thêm lý do ở lại', 'lâu hơn một đêm']} intro="Các gói nghỉ dưỡng theo mùa săn mây và mùa nước xanh. Nhập mã ngay trên trang đặt phòng, gói nào cũng đã kèm bữa sáng nóng." position="50% 35%" />
      <Section labelledBy="offers-h">
        <h2 id="offers-h" className="sr-only">
          Ưu đãi hiện hành
        </h2>
        <div className="grid gap-20 md:gap-28">
          {OFFERS.map((o, i) => (
            <Reveal key={o.code}>
              <div className={i % 2 ? 'md:[&>article>div:first-child]:order-2' : ''}>
                <OfferCard offer={o} layout="row" />
              </div>
            </Reveal>
          ))}
        </div>
      </Section>
    </>
  )
}

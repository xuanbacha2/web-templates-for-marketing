import { Container } from '../components/Container'
import { DestinationTile } from '../components/DestinationTile'
import { PageHero } from '../components/PageHero'
import { Reveal } from '../components/Reveal'
import { destinations, yachts } from '../content'
import { useTitle } from '../lib/useTitle'

export function Destinations() {
  useTitle('Hải trình 6 vịnh biển')
  const count = (slug: string) => yachts.filter((y) => y.destination === slug).length
  const northCentral = destinations.filter((d) => !['phu-quoc', 'con-dao'].includes(d.slug))
  const south = destinations.filter((d) => ['phu-quoc', 'con-dao'].includes(d.slug))
  return (
    <>
      <PageHero eyebrow="Hải trình" title="Sáu vịnh biển Việt Nam, chạy đúng mùa gió" lede="Tháng 3 đến tháng 9 biển êm dọc Hạ Long, Lan Hạ, Nha Trang và Vĩnh Hy. Tháng 11 đến tháng 5 trời trong mặt phẳng tại Phú Quốc và bờ tây Côn Đảo." image="lanHa" />
      <Container className="py-20 lg:py-28">
        {[
          ['Bắc & Nam Trung Bộ · Mùa êm tháng 3 – tháng 9', northCentral],
          ['Biển đảo phương Nam · Mùa khô tháng 11 – tháng 5', south],
        ].map(([title, list]) => (
          <section key={title as string} className="mb-20 last:mb-0" aria-label={title as string}>
            <h2 className="flex items-center gap-4 font-serif text-[34px] text-ink">
              {title as string}
              <span aria-hidden className="h-px flex-1 bg-line" />
            </h2>
            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              {(list as typeof destinations).map((d, i) => (
                <Reveal key={d.slug} delay={(i % 2) * 0.06}>
                  <DestinationTile d={d} count={count(d.slug)} />
                  <dl className="mt-4 grid grid-cols-3 gap-4 text-[14px]">
                    <div>
                      <dt className="text-muted">Phù hợp cho</dt>
                      <dd className="mt-1 text-ink">{d.bestFor}</dd>
                    </div>
                    <div>
                      <dt className="text-muted">Nhiệt độ nước</dt>
                      <dd className="mt-1 text-ink">{d.water}</dd>
                    </div>
                    <div>
                      <dt className="text-muted">Bến xuất phát</dt>
                      <dd className="mt-1 text-ink">{d.ports.slice(0, 2).join(', ')}</dd>
                    </div>
                  </dl>
                </Reveal>
              ))}
            </div>
          </section>
        ))}
      </Container>
    </>
  )
}

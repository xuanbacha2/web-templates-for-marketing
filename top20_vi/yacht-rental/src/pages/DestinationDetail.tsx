import { Link, useParams } from 'react-router'

import { ButtonLink } from '../components/Button'
import { Container } from '../components/Container'
import { EmptyState } from '../components/EmptyState'
import { PageHero } from '../components/PageHero'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { YachtCard } from '../components/YachtCard'
import { destinations, findDestination, yachts } from '../content'
import { useTitle } from '../lib/useTitle'
import { Sailboat } from 'lucide-react'
import { NotFound } from './NotFound'

export function DestinationDetail() {
  const { slug } = useParams()
  const d = findDestination(slug)
  useTitle(d?.name)
  if (!d) return <NotFound />
  const fleet = yachts.filter((y) => y.destination === d.slug)
  const total = d.itinerary.reduce((a, x) => a + x.nm, 0)
  const others = destinations.filter((x) => x.slug !== d.slug)
  return (
    <>
      <PageHero eyebrow={d.label} title={d.name} lede={d.blurb} image={d.image}>
        <dl className="mx-auto mt-8 flex max-w-[680px] flex-wrap justify-center gap-x-10 gap-y-4 text-[15px]">
          {[
            ['Mùa đẹp', d.season],
            ['Nhiệt độ nước', d.water],
            ['Phù hợp cho', d.bestFor],
          ].map(([k, v]) => (
            <div key={k}>
              <dt className="text-muted">{k}</dt>
              <dd className="mt-1 text-ink">{v}</dd>
            </div>
          ))}
        </dl>
      </PageHero>

      <Container className="grid gap-14 py-20 lg:grid-cols-[1fr_1.2fr] lg:gap-20 lg:py-28">
        <Reveal>
          <p className="font-serif text-[32px] leading-[1.22] text-ink">{d.intro}</p>
          <ul className="mt-10 border-t border-line">
            {d.highlights.map((h) => (
              <li key={h.title} className="border-b border-line py-5">
                <h3 className="text-[17px] font-medium text-ink">{h.title}</h3>
                <p className="mt-1 text-[15px] leading-relaxed text-muted">{h.text}</p>
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={0.08}>
          <h2 className="font-serif text-[34px] text-ink">Lịch trình mẫu</h2>
          <p className="mt-2 text-[15px] text-muted">Khoảng {total} hải lý trong {d.itinerary.length} ngày. Thuyền trưởng điều chỉnh linh hoạt theo con nước và hướng gió.</p>
          <ol className="relative mt-8 border-l border-line pl-8">
            {d.itinerary.map((x) => (
              <li key={x.day} className="relative pb-9 last:pb-0">
                <span aria-hidden className="round absolute top-1 -left-[37px] size-[9px] rounded-full bg-ink" />
                <p className="text-[14px] text-muted">
                  Ngày {x.day}
                  {x.nm ? ` · ${x.nm} hải lý` : ''}
                </p>
                <h3 className="mt-1 text-[18px] font-medium text-ink">{x.title}</h3>
                <p className="mt-1 text-[15px] leading-relaxed text-muted">{x.text}</p>
              </li>
            ))}
          </ol>
        </Reveal>
      </Container>

      <section className="border-t border-line bg-shell py-20 lg:py-28">
        <Container>
          <SectionHeading eyebrow="Đội tàu tại bến" title={`Du thuyền tại ${d.name}`} action={<ButtonLink to={`/collection?location=${d.slug}`} variant="outline">Xem lịch trống & giá</ButtonLink>} />
          <div className="mt-12 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {fleet.length ? (
              fleet.map((y) => <YachtCard key={y.slug} yacht={y} />)
            ) : (
              <EmptyState className="sm:col-span-2 lg:col-span-3" icon={<Sailboat strokeWidth={1.5} />} title="Chưa có tàu niêm yết sẵn" text="Liên hệ điều phối viên để điều tàu từ cảng lân cận theo lịch riêng." action={<ButtonLink to="/contact">Trao đổi với điều phối viên</ButtonLink>} />
            )}
          </div>
        </Container>
      </section>

      <Container className="py-16">
        <h2 className="text-[15px] text-muted">Các vịnh biển khác</h2>
        <ul className="mt-4 flex flex-wrap gap-x-8 gap-y-2">
          {others.map((o) => (
            <li key={o.slug}>
              <Link to={`/destinations/${o.slug}`} className="inline-flex min-h-10 items-center font-serif text-[26px] text-ink hover:underline">
                {o.name}
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </>
  )
}

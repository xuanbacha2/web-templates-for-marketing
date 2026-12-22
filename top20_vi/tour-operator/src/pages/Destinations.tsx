import { DestinationCard } from '../components/DestinationCard'
import { PageHero } from '../components/PageHero'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { DESTINATIONS, TOURS } from '../data'
import { cx } from '../lib/cx'
import { useDocumentTitle } from '../lib/useDocumentTitle'

const MONTHS = ['T1', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'T8', 'T9', 'T10', 'T11', 'T12']
const MONTH_NAMES = ['Tháng 1', 'Tháng 2', 'Tháng 3', 'Tháng 4', 'Tháng 5', 'Tháng 6', 'Tháng 7', 'Tháng 8', 'Tháng 9', 'Tháng 10', 'Tháng 11', 'Tháng 12']
// 2 = mùa đẹp nhất, 1 = đi được / giao mùa, 0 = mưa nhiều / hạn chế leo.
const SEASONS: Record<string, number[]> = {
  'tay-bac-ta-xua': [2, 2, 2, 1, 1, 0, 0, 1, 2, 2, 2, 2],
  'ha-giang-ma-pi-leng': [1, 2, 2, 2, 1, 0, 0, 0, 1, 2, 2, 2],
  'tay-nguyen-da-lat': [2, 2, 2, 2, 1, 0, 0, 0, 0, 1, 2, 2],
  'phong-nha-hoi-an': [1, 2, 2, 2, 2, 2, 2, 2, 1, 0, 0, 1],
  'trang-an-lan-ha': [1, 1, 2, 2, 2, 1, 1, 1, 2, 2, 2, 1],
  'phu-quoc-mui-ne': [2, 2, 2, 2, 1, 0, 0, 0, 0, 1, 2, 2],
}
const LABEL = ['Mưa nhiều / hạn chế', 'Giao mùa / đi được', 'Mùa đẹp nhất']
const TONE = ['bg-sand', 'bg-peach', 'bg-sun']

export function Destinations() {
  useDocumentTitle('6 vùng điểm đến Việt Nam')
  return (
    <>
      <PageHero
        photo="abuSimbel"
        eyebrow="Điểm đến"
        title="Sáu vùng đất, đủ địa hình"
        lead="Từ sống núi săn mây Tây Bắc, vách đá vôi Hà Giang, rừng già Tây Nguyên đến hang động Phong Nha và đảo san hô Phú Quốc. Chọn đúng mùa để đường khô ráo và tầm nhìn thoáng."
        crumbs={[{ label: 'Trang chủ', to: '/' }, { label: 'Điểm đến' }]}
        position="center 40%"
      />
      <section className="mx-auto mt-16 max-w-[1600px] px-5 sm:px-8 lg:px-12" aria-label="Tất cả điểm đến">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {DESTINATIONS.map((d, i) => (
            <Reveal key={d.slug} delay={(i % 3) * 0.06}>
              <DestinationCard d={d} tours={TOURS.filter((t) => t.destinations.includes(d.slug)).length} className="min-h-[440px]" />
            </Reveal>
          ))}
        </div>
      </section>
      <section className="mx-auto mt-28 max-w-[1600px] px-5 sm:px-8 lg:px-12" aria-labelledby="when">
        <SectionHeading eyebrow="Lịch khí hậu 12 tháng" title={<span id="when">Đi đâu đẹp theo từng tháng?</span>} lead="Tà Xùa săn mây từ tháng 11 đến tháng 3, Mù Cang Chải mùa lúa chín tháng 9–10, Tây Nguyên và Phú Quốc đẹp nhất mùa khô tháng 11–4, còn Phong Nha khô ráo từ tháng 2 đến tháng 8." />
        <div className="relative mt-10 overflow-x-auto rounded-[var(--radius-md)] bg-surface p-5 shadow-card sm:p-7" role="region" aria-label="Biểu đồ mùa đẹp theo tháng" tabIndex={0}>
          <table className="w-full min-w-[640px] border-separate border-spacing-1 text-[13px]">
            <caption className="sr-only">Mùa đẹp nhất để trekking và du lịch tại từng vùng</caption>
            <thead>
              <tr>
                <th scope="col" className="w-56 text-left font-medium text-body">Vùng điểm đến</th>
                {MONTHS.map((m, i) => (
                  <th key={i} scope="col" className="font-semibold text-ink">
                    <abbr title={MONTH_NAMES[i]} className="no-underline">{m}</abbr>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {DESTINATIONS.map((d) => (
                <tr key={d.slug}>
                  <th scope="row" className="py-1 pr-3 text-left font-medium text-ink">{d.name}</th>
                  {SEASONS[d.slug].map((v, i) => (
                    <td key={i} className={cx('h-9 rounded-[5px]', TONE[v])}>
                      <span className="sr-only">{MONTH_NAMES[i]}: {LABEL[v]}</span>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
          <ul className="mt-5 flex flex-wrap gap-5 text-[13px] text-body" aria-label="Chú giải">
            {LABEL.map((l, i) => (
              <li key={l} className="flex items-center gap-2"><span className={cx('size-4 rounded-[4px]', TONE[i])} aria-hidden />{l}</li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}

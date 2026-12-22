import { useSearchParams } from 'react-router'

import { ArrowLink } from '../components/Button'
import { ExperienceCard } from '../components/ExperienceCard'
import { PageHero } from '../components/PageHero'
import { Section } from '../components/Section'
import { Segmented } from '../components/Segmented'
import { EXPERIENCES } from '../content'
import { useStays } from '../lib/stays'
import { useDocumentTitle } from '../lib/useDocumentTitle'

type Filter = 'all' | 'winter' | 'summer'

export function Experiences() {
  useDocumentTitle('Trải nghiệm')
  const [params, setParams] = useSearchParams()
  const season = (['winter', 'summer'].includes(params.get('season') ?? '') ? params.get('season') : 'all') as Filter
  const { saved } = useStays()
  const items = EXPERIENCES.filter((e) => season === 'all' || e.season === season || e.season === 'all')
  return (
    <>
      <PageHero image="ski" eyebrow="Trải nghiệm" title={['Khám phá hồ Tà Đùng', '& rừng Đắk Glong']} intro="Nhà chú Đông lo trọn thuyền SUP, người dẫn đường đi thác và bữa trưa picnic. Bạn chỉ việc lưu những hoạt động thích để nhà sắp lịch trước ngày lên đồi." position="50% 55%" />
      <Section labelledBy="exp-h">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <h2 id="exp-h" className="font-display text-title">
            {items.length} hoạt động gợi ý
          </h2>
          <Segmented
            label="Mùa trải nghiệm"
            value={season}
            onChange={(v) => setParams(v === 'all' ? {} : { season: v }, { replace: true, preventScrollReset: true })}
            options={[
              { value: 'all', label: 'Quanh năm' },
              { value: 'winter', label: 'Mùa khô' },
              { value: 'summer', label: 'Mùa mưa' },
            ]}
          />
        </div>
        <div className="mt-12 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <ExperienceCard key={item.id} item={item} />
          ))}
        </div>
        <div className="mt-16 flex flex-col gap-4 border-t border-line pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[16px] text-muted" aria-live="polite">
            {saved.length ? `Đã lưu ${saved.length} hoạt động vào chuyến đi của bạn.` : 'Bấm biểu tượng đánh dấu ở từng hoạt động để lưu vào lịch trình.'}
          </p>
          <ArrowLink to="/stays">Lịch lưu trú</ArrowLink>
        </div>
      </Section>
    </>
  )
}

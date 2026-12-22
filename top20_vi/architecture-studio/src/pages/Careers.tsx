import { useState } from 'react'

import { Accordion } from '../components/Accordion'
import { ApplicationForm } from '../components/ApplicationForm'
import { BracketLabel } from '../components/BracketLink'
import { Button } from '../components/Button'
import { Tag } from '../components/Chip'
import { EmptyState } from '../components/EmptyState'
import { Modal } from '../components/Modal'
import { PageHeader } from '../components/PageHeader'
import { Photo } from '../components/Photo'
import { Segmented } from '../components/Segmented'
import { ROLES, SITE } from '../content'
import { useDocumentTitle } from '../lib/useDocumentTitle'

const PERKS = [
  ['Thứ sáu làm việc bốn ngày', 'Thứ sáu cách tuần dành cho học, làm mô hình và đi công trình.'],
  ['Ngân sách đi học', 'Mỗi năm một chuyến đi xem công trình mình ngưỡng mộ.'],
  ['Nhóm nhỏ', 'Ba bốn người mỗi dự án, từ nét vẽ đầu tới công trình.'],
  ['Hai thành phố', 'Muốn thì qua một mùa ở văn phòng còn lại.'],
] as const

export function Careers() {
  useDocumentTitle('Careers')
  const [city, setCity] = useState<'all' | 'TP.HCM' | 'Đà Lạt'>('all')
  const [applying, setApplying] = useState<string | null>(null)
  const roles = ROLES.filter((r) => city === 'all' || r.city === city)
  const role = ROLES.find((r) => r.slug === applying)
  return (
    <>
      <PageHeader
        eyebrow="Careers"
        title={['Làm cùng chúng tôi', 'ở TP.HCM và Đà Lạt']}
        intro="We are 24 architects, designers and model-makers. We hire slowly, train carefully and keep teams small enough that everyone draws."
      />
      <section aria-labelledby="perks" className="container-page grid gap-6 py-14 lg:grid-cols-[1.2fr_1fr]">
        <Photo photo="workshop" grade className="aspect-[4/3] rounded-[var(--radius-lg)] lg:aspect-auto" />
        <div>
          <BracketLabel as="h2">
            <span id="perks">Làm việc ở đây</span>
          </BracketLabel>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2">
            {PERKS.map(([t, b]) => (
              <li key={t} className="rounded-[var(--radius-md)] bg-mist p-6">
                <h3 className="font-display text-[1.5rem]">{t}</h3>
                <p className="mt-2 text-[15px] text-muted">{b}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section aria-labelledby="roles" className="container-page py-14">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 id="roles" className="font-display text-[clamp(2.25rem,1.4rem+3vw,4.25rem)]">
            Vị trí đang tuyển
          </h2>
          <Segmented
            label="Filter by studio"
            value={city}
            onChange={setCity}
            options={[
              { value: 'all', label: `All (${ROLES.length})` },
              { value: 'TP.HCM', label: 'TP.HCM' },
              { value: 'Đà Lạt', label: 'Đà Lạt' },
            ]}
          />
        </div>
        {roles.length === 0 ? (
          <EmptyState className="mt-10" title="No open roles" body={`Write to ${SITE.careers} anyway; we keep every letter.`} />
        ) : (
          <Accordion
            className="mt-10"
            items={roles.map((r) => ({
              id: r.slug,
              title: r.title,
              meta: (
                <span className="flex items-center gap-2">
                  <Tag size="sm" tone={r.type === 'Thực tập' ? 'signal' : 'outline'}>
                    {r.type}
                  </Tag>
                  {r.city}
                </span>
              ),
              body: (
                <div className="grid gap-8 md:grid-cols-[1.2fr_1fr_1fr]">
                  <div>
                    <p className="text-ink">{r.summary}</p>
                    <p className="mt-2 text-sm">
                      {r.team} team, {r.city} studio. <span className="sm:hidden">{r.type}.</span>
                    </p>
                    <Button className="mt-6" onClick={() => setApplying(r.slug)}>
                      Ứng tuyển vị trí này
                    </Button>
                  </div>
                  <div>
                    <h4 className="text-[13px] font-medium text-ink">You will</h4>
                    <ul className="mt-2 list-disc space-y-1 pl-5">
                      {r.duties.map((d) => (
                        <li key={d}>{d}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-[13px] font-medium text-ink">You have</h4>
                    <ul className="mt-2 list-disc space-y-1 pl-5">
                      {r.needs.map((d) => (
                        <li key={d}>{d}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              ),
            }))}
          />
        )}
      </section>
      <Modal open={!!role} onĐóng={() => setApplying(null)} title="Apply" description={role ? `${role.title}, ${role.city}` : undefined}>
        {role && <ApplicationForm role={role.slug} onDone={() => setApplying(null)} />}
      </Modal>
    </>
  )
}

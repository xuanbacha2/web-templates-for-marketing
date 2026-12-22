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
  ['Four-day Fridays', 'Every other Friday is for study, models and site visits.'],
  ['Travel budget', 'One study trip a year to see buildings we admire.'],
  ['Small teams', 'Three or four people per project, from sketch to site.'],
  ['Two cities', 'Spend a season in the other studio if you want to.'],
] as const

export function Careers() {
  useDocumentTitle('Careers')
  const [city, setCity] = useState<'all' | 'Tokyo' | 'Lisbon'>('all')
  const [applying, setApplying] = useState<string | null>(null)
  const roles = ROLES.filter((r) => city === 'all' || r.city === city)
  const role = ROLES.find((r) => r.slug === applying)
  return (
    <>
      <PageHeader
        eyebrow="Careers"
        title={['Build with us', 'in Tokyo and Lisbon']}
        intro="We are 24 architects, designers and model-makers. We hire slowly, train carefully and keep teams small enough that everyone draws."
      />
      <section aria-labelledby="perks" className="container-page grid gap-6 py-14 lg:grid-cols-[1.2fr_1fr]">
        <Photo photo="workshop" grade className="aspect-[4/3] rounded-[var(--radius-lg)] lg:aspect-auto" />
        <div>
          <BracketLabel as="h2">
            <span id="perks">Working here</span>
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
            Open roles
          </h2>
          <Segmented
            label="Filter by studio"
            value={city}
            onChange={setCity}
            options={[
              { value: 'all', label: `All (${ROLES.length})` },
              { value: 'Tokyo', label: 'Tokyo' },
              { value: 'Lisbon', label: 'Lisbon' },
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
                  <Tag size="sm" tone={r.type === 'Internship' ? 'signal' : 'outline'}>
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
                      Apply for this role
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
      <Modal open={!!role} onClose={() => setApplying(null)} title="Apply" description={role ? `${role.title}, ${role.city}` : undefined}>
        {role && <ApplicationForm role={role.slug} onDone={() => setApplying(null)} />}
      </Modal>
    </>
  )
}

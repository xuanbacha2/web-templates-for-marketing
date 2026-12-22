import { Mail, ShieldAlert } from 'lucide-react'

import { Accordion } from '../components/Accordion'
import { ButtonLink } from '../components/Button'
import { Container } from '../components/Container'
import { PageHeader, SectionTitle } from '../components/PageHeader'
import { CONDUCT, FAQS, SITE } from '../content'
import { useDocumentTitle } from '../lib/useDocumentTitle'

export function Faq() {
  useDocumentTitle('FAQ')
  return (
    <>
      <PageHeader eyebrow="Help" title="FAQ" strap="Everything people ask before they book." />
      <Container className="grid gap-10 py-14 sm:py-20 lg:grid-cols-[20rem_1fr]">
        <div>
          <p className="text-muted">Không tìm thấy điều bạn cần?</p>
          <ButtonLink to={`mailto:${SITE.email}`} variant="outline" icon={<Mail className="size-4" />} className="mt-3">
            {SITE.email}
          </ButtonLink>
        </div>
        <Accordion items={FAQS} />
      </Container>
      <section id="conduct" aria-labelledby="conduct-title" className="scroll-mt-24 border-t-2 border-ink bg-pink py-14 sm:py-20">
        <Container className="grid gap-8 lg:grid-cols-[20rem_1fr]">
          <div>
            <ShieldAlert aria-hidden className="size-10" />
            <SectionTitle className="mt-4">
              <span id="conduct-title">Quy tắc ứng xử</span>
            </SectionTitle>
          </div>
          <ol className="grid gap-4">
            {CONDUCT.map((c, i) => (
              <li key={i} className="flex gap-4 rounded-[var(--radius-md)] bg-paper p-5 ring-2 ring-ink">
                <span className="display text-[2rem] leading-none text-forest">0{i + 1}</span>
                <p className="text-lg">{c}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>
    </>
  )
}

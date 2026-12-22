import { Check } from 'lucide-react'
import { useMemo, useState } from 'react'

import { Accordion } from '../components/Accordion'
import { ButtonLink } from '../components/Button'
import { Card } from '../components/Card'
import { Checkbox } from '../components/Field'
import { PageHero } from '../components/PageHero'
import { Photo } from '../components/Photo'
import { Reveal } from '../components/Reveal'
import { Segmented } from '../components/Segmented'
import { SectionHeading } from '../components/SectionHeading'
import { ADD_ONS, FAQ, PACKAGES, SERVICES } from '../data'
import { cx } from '../lib/cx'
import { vnd } from '../lib/format'
import { useDocumentTitle } from '../lib/useDocumentTitle'

type Kind = keyof typeof PACKAGES

export function Services() {
  useDocumentTitle('Dịch vụ & gói cưới')
  const [kind, setKind] = useState<Kind>('weddings')
  const [chosen, setChosen] = useState(PACKAGES.weddings[1].id)
  const [addOns, setAddOns] = useState<string[]>([])
  const tiers = PACKAGES[kind]
  const tier = tiers.find((t) => t.id === chosen) ?? tiers[1]
  const total = useMemo(() => tier.price + ADD_ONS.filter((a) => addOns.includes(a.id)).reduce((s, a) => s + a.price, 0), [tier, addOns])
  return (
    <>
      <PageHero
        eyebrow="Dịch vụ & gói cưới"
        title={<>Đồng hành trọn gói, hoặc chỉ phần hai bạn cần</>}
        body="Ba mức dịch vụ cho ngày cưới chính và ba gói dành cho lễ gia tiên, kỷ niệm hay tiệc cuối tuần. Gói nào cũng có một planner trưởng bám sát lịch chạy."
      />

      <section aria-labelledby="pk-title" className="frame px-5 py-16 sm:px-10 lg:px-20 lg:py-24">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            id="pk-title"
            title="Bảng gói dịch vụ"
            body="Phí dưới đây là phí lập kế hoạch và điều phối (tính bằng triệu VNĐ). Hai bạn thanh toán trực tiếp cho từng nhà cung cấp, không qua trung gian ăn hoa hồng."
          />
          <Segmented
            label="Nhóm dịch vụ"
            value={kind}
            onChange={(k) => {
              setKind(k)
              setChosen(PACKAGES[k][1].id)
            }}
            options={[
              { value: 'weddings', label: 'Tiệc cưới' },
              { value: 'celebrations', label: 'Gia tiên & kỷ niệm' },
            ]}
          />
        </div>
        <div className="mt-10 grid gap-4 lg:grid-cols-3" role="radiogroup" aria-label="Chọn gói dịch vụ">
          {tiers.map((t) => {
            const on = t.id === tier.id
            return (
              <button
                key={t.id}
                type="button"
                role="radio"
                aria-checked={on}
                onClick={() => setChosen(t.id)}
                className={cx('flex flex-col gap-6 rounded-[var(--radius-md)] border p-7 text-left transition-[background-color,border-color,box-shadow] duration-[var(--duration-base)]', on ? 'border-ink bg-paper shadow-card' : 'border-line hov:border-ink/60')}
              >
                <span className="flex items-center justify-between gap-3">
                  <span className="display text-[32px] text-ink">{t.name}</span>
                  {t.featured && <span className="round rounded-full bg-mustard-soft px-3 py-1 text-[12.5px] font-medium text-mustard-ink">Chọn nhiều nhất</span>}
                </span>
                <span className="text-[15px] leading-relaxed text-body">{t.lead}</span>
                <span className="flex items-baseline gap-2 text-ink">
                  {t.from && <span className="text-[14px] text-muted">từ</span>}
                  <span className="text-[36px] leading-none tabular-nums">{vnd(t.price)}</span>
                </span>
                <ul className="flex flex-col gap-2.5 border-t border-line pt-5">
                  {t.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-[14px] text-ink">
                      <Check className="mt-0.5 size-4 shrink-0" aria-hidden />
                      {f}
                    </li>
                  ))}
                </ul>
              </button>
            )
          })}
        </div>
        <Card tone="outline" className="mt-6 grid gap-6 p-6 md:grid-cols-[1fr_auto] md:items-center lg:p-8">
          <fieldset>
            <legend className="mb-3 text-[14px] font-medium text-ink">Cộng thêm vào gói {tier.name}</legend>
            <div className="grid gap-x-8 sm:grid-cols-2">
              {ADD_ONS.map((a) => (
                <Checkbox
                  key={a.id}
                  label={`${a.name} (+${vnd(a.price)})`}
                  checked={addOns.includes(a.id)}
                  onChange={(e) => setAddOns((list) => (e.target.checked ? [...list, a.id] : list.filter((x) => x !== a.id)))}
                />
              ))}
            </div>
          </fieldset>
          <div className="flex flex-col items-start gap-3 md:items-end">
            <p className="text-[14px] text-muted" aria-live="polite">
              Phí ước tính <span className="ml-2 text-[30px] text-ink tabular-nums">{tier.from ? 'từ ' : ''}{vnd(total)}</span>
            </p>
            <ButtonLink to={`/consultation?interest=${encodeURIComponent(tier.name)}`} arrow>
              Trao đổi về gói {tier.name}
            </ButtonLink>
          </div>
        </Card>
      </section>

      <section aria-labelledby="sv-title" className="border-t border-line bg-paper">
        <div className="frame px-5 py-16 sm:px-10 lg:px-20 lg:py-24">
          <SectionHeading id="sv-title" title="Sáu phần việc chúng tôi đảm nhiệm" />
          <div className="mt-12 flex flex-col">
            {SERVICES.map((s, i) => (
              <Reveal key={s.id}>
                <article id={s.id} className="grid scroll-mt-28 gap-8 border-t border-line py-10 md:grid-cols-[0.8fr_1.2fr_1fr] md:items-start">
                  <Photo name={s.image} alt={s.name} className={cx('aspect-[4/3] rounded-[6px] md:aspect-[4/5]', i % 2 ? 'md:rotate-[-2deg]' : 'md:rotate-[2deg]')} />
                  <div className="flex flex-col gap-4">
                    <span className="text-[13px] text-muted tabular-nums">{String(i + 1).padStart(2, '0')}</span>
                    <h3 className="display text-[42px]">{s.name}</h3>
                    <p className="max-w-md text-[16px] leading-relaxed text-body">{s.summary}</p>
                  </div>
                  <ul className="flex flex-col gap-2.5 md:pt-10">
                    {s.includes.map((x) => (
                      <li key={x} className="flex items-start gap-2.5 text-[15px] text-ink">
                        <Check className="mt-1 size-4 shrink-0" aria-hidden />
                        {x}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="faq-title" className="border-t border-line">
        <div className="frame grid gap-10 px-5 py-16 sm:px-10 lg:grid-cols-[1fr_1.6fr] lg:px-20 lg:py-24">
          <SectionHeading id="faq-title" title="Câu hỏi các cặp đôi hay đặt" body="Cần hỏi thêm về ngày cụ thể hay địa điểm riêng, cứ đặt lịch trao đổi miễn phí." />
          <Accordion items={FAQ} />
        </div>
      </section>
    </>
  )
}

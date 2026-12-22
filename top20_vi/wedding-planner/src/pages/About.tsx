import { ButtonLink } from '../components/Button'
import { Card } from '../components/Card'
import { Photo } from '../components/Photo'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { ABOUT, AWARDS, TEAM, TESTIMONIALS } from '../data'
import { useDocumentTitle } from '../lib/useDocumentTitle'

const initials = (n: string) =>
  n
    .trim()
    .split(/\s+/)
    .slice(-2)
    .map((p) => p[0])
    .join('')
    .toUpperCase()

export function About() {
  useDocumentTitle('Về đội ngũ Mùa Yêu')
  const [lead, ...rest] = TEAM
  return (
    <>
      <header className="frame grid border-b border-line md:grid-cols-2">
        <div className="flex flex-col gap-6 border-line px-5 pt-14 pb-12 sm:px-10 md:border-r md:pt-20 lg:px-20">
          <p className="eyebrow">Về văn phòng Mùa Yêu</p>
          <h1 className="display animate-rise text-[clamp(44px,5.6vw,78px)]">{ABOUT.title}</h1>
          {ABOUT.body.map((p) => (
            <p key={p} className="max-w-md text-[16px] leading-relaxed text-body">
              {p}
            </p>
          ))}
          <ButtonLink to="/consultation" className="w-fit" arrow>
            Gặp trực tiếp chúng tôi
          </ButtonLink>
        </div>
        <div className="flex items-center justify-center px-8 py-14">
          <div className="relative w-[min(80%,380px)]">
            <Photo name={lead.image!} alt={`${lead.name}, ${lead.role}`} loading="eager" className="aspect-[4/5] rotate-[-6deg] rounded-[6px] shadow-photo" />
            <p className="round absolute -right-4 -bottom-5 rotate-[4deg] rounded-full bg-ink px-4 py-2 text-[13px] text-white">
              {lead.name} · Wedding Planner trưởng
            </p>
          </div>
        </div>
      </header>

      <section aria-labelledby="team-title" className="frame px-5 py-16 sm:px-10 lg:px-20 lg:py-24">
        <SectionHeading id="team-title" title="Những người trực tiếp đứng hiện trường" body="Bốn nhân sự chủ chốt, nhận tối đa 25 tiệc mỗi năm. Tới ngày cưới, hai bạn đã quen mặt và làm việc với tất cả chúng tôi." />
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {TEAM.map((m, i) => (
            <li key={m.name}>
              <Reveal delay={i * 0.06}>
                <Card tone={i === 0 ? 'paper' : 'outline'} className="flex h-full min-h-[280px] flex-col justify-between gap-8 p-6">
                  {m.image ? (
                    <Photo name={m.image} alt="" className="round size-16 rounded-full" imgClassName="object-[50%_20%]" />
                  ) : (
                    <span className="round display inline-flex size-16 items-center justify-center rounded-full bg-sand text-[24px] text-ink" aria-hidden>
                      {initials(m.name)}
                    </span>
                  )}
                  <div className="flex flex-col gap-2">
                    <h3 className="display text-[28px]">{m.name}</h3>
                    <p className="text-[13px] text-muted">{m.role}</p>
                    <p className="text-[14px] leading-relaxed text-body">{m.bio}</p>
                  </div>
                </Card>
              </Reveal>
            </li>
          ))}
        </ul>
        <p className="sr-only">{rest.length + 1} thành viên trong đội ngũ</p>
      </section>

      <section aria-labelledby="kind-title" className="border-t border-line bg-paper">
        <div className="frame px-5 py-16 sm:px-10 lg:px-20 lg:py-24">
          <SectionHeading id="kind-title" title="Lời nhắn sau ngày cưới" body="Chia sẻ thật từ các cặp đôi chúng tôi vừa đồng hành trong hai mùa cưới gần nhất." />
          <ul className="mt-10 columns-1 gap-4 sm:columns-2 lg:columns-3">
            {TESTIMONIALS.map((t) => (
              <li key={t.name} className="mb-4 break-inside-avoid">
                <figure className="flex flex-col gap-5 rounded-[var(--radius-md)] border border-line bg-canvas p-6">
                  <blockquote className="display text-[26px] leading-[1.2] text-ink">“{t.quote}”</blockquote>
                  <figcaption className="text-[14px] text-muted">
                    <span className="font-medium text-ink">{t.name}</span> · {t.detail}
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="awards-title" className="border-t border-line">
        <div className="frame grid gap-10 px-5 py-16 sm:px-10 lg:grid-cols-[1fr_1.6fr] lg:px-20">
          <SectionHeading id="awards-title" title="Ghi nhận chuyên môn" />
          <ul className="border-t border-line">
            {AWARDS.map((a) => (
              <li key={a.name} className="grid grid-cols-[80px_1fr] gap-4 border-b border-line py-5 sm:grid-cols-[100px_1fr_1fr]">
                <span className="text-[14px] text-muted tabular-nums">{a.year}</span>
                <span className="display text-[26px] text-ink">{a.name}</span>
                <span className="col-start-2 text-[14px] text-body sm:col-start-3 sm:pt-2">{a.by}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}

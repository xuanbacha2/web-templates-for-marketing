import { Check, Clock, Hourglass, Users } from 'lucide-react'
import { useEffect } from 'react'
import { Link, useSearchParams } from 'react-router'

import { ButtonLink } from '../components/Button'
import { Card } from '../components/Cards'
import { Tag } from '../components/Chip'
import { PageHeader, Progress, SectionTitle } from '../components/Layout'
import { PageSheet, TopSheet } from '../components/TopSheet'
import { IMAGES, SITE } from '../content'
import { cx } from '../lib/cx'
import { money, num } from '../lib/format'
import { useStore } from '../lib/store'
import { useDocumentTitle } from '../lib/useDocumentTitle'
import { DISTANCES, findDistance } from '../shared/race'

export function Enter() {
  useDocumentTitle('Đăng ký BIB')
  const [params] = useSearchParams()
  const focus = findDistance(params.get('distance'))?.id
  const { entries } = useStore()
  useEffect(() => {
    if (focus) document.getElementById(`d-${focus}`)?.scrollIntoView({ block: 'center' })
  }, [focus])
  return (
    <>
      <TopSheet>
        <PageHeader
          eyebrow={`Mùa giải ${SITE.year} · Cổng Early Bird`}
          title="Chọn cự ly thi đấu"
          image={IMAGES.hero2}
          alt="Đoàn vận động viên tại vạch xuất phát sáng sớm"
          body={`4 cự ly chính + Kids Run trong buổi sáng ${SITE.dateLabel}. Giá Early Bird giữ đến hết 31/03/2027; nhận bộ Race Kit (BIB, chip điện tử, áo chạy) tại Làng Marathon Thủ Thiêm vào Thứ Sáu & Thứ Bảy (03–04/12/2027).`}
        />
        <div className="mt-3 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {DISTANCES.map((d) => {
            const left = d.capacity - d.taken
            const pct = (d.taken / d.capacity) * 100
            return (
              <Card as="article" key={d.id} className={cx('flex flex-col scroll-mt-6', focus === d.id && 'border-iris shadow-[0_0_0_2px_var(--color-iris)]')}>
                <div id={`d-${d.id}`} className="flex items-start justify-between gap-2">
                  <div>
                    <h2 className="text-[1.15rem] font-semibold">{d.short}</h2>
                    <p className="text-[0.8rem] text-muted">{d.id === '5k' ? '5 km (10+) · Kids Run 1,5–3 km (5–14 tuổi)' : `${d.km.toLocaleString('vi-VN', { maximumFractionDigits: 3 })} km · từ ${d.minAge} tuổi`}</p>
                  </div>
                  {left < 150 ? <Tag tone="danger">Sắp hết</Tag> : pct > 80 ? <Tag tone="amber">Đăng ký nhanh</Tag> : <Tag tone="mint">Đang mở</Tag>}
                </div>
                <p className="mt-4 text-[1.85rem] leading-none font-semibold tabular">{money(d.price)}</p>
                <p className="mt-1.5 text-[0.72rem] leading-snug text-muted">{d.priceTiers}</p>
                <p className="mt-3 text-[0.85rem] text-muted">{d.blurb}</p>
                <ul className="mt-4 space-y-1.5 text-[0.8rem]">
                  <li className="flex items-center gap-2"><Clock aria-hidden className="size-3.5 text-iris-ink" /> Xuất phát {d.start}</li>
                  <li className="flex items-center gap-2"><Hourglass aria-hidden className="size-3.5 text-iris-ink" /> Cut-off time {d.cutoff}</li>
                  <li className="flex items-center gap-2"><Users aria-hidden className="size-3.5 text-iris-ink" /> Còn {num(left)} / {num(d.capacity)} BIB</li>
                </ul>
                <Progress value={pct} label={`${d.short}: đã đăng ký ${Math.round(pct)}%`} tone={left < 150 ? 'danger' : 'iris'} className="mt-3" />
                <ul className="mt-4 space-y-1.5 border-t border-line pt-4 text-[0.8rem] text-ink">
                  {d.perks.map((p) => (
                    <li key={p} className="flex gap-2"><Check aria-hidden className="mt-0.5 size-3.5 shrink-0 text-mint-ink" strokeWidth={3} /> {p}</li>
                  ))}
                </ul>
                <div className="mt-auto pt-6">
                  <ButtonLink to={`/enter/checkout?distance=${d.id}`} className="w-full">
                    Đăng ký ngay<span className="sr-only"> cự ly {d.short}</span>
                  </ButtonLink>
                </div>
              </Card>
            )
          })}
        </div>
      </TopSheet>

      <PageSheet labelledBy="your-entries" className="p-5 sm:p-8">
        <SectionTitle id="your-entries" align="left">BIB đã đăng ký trên máy này</SectionTitle>
        {entries.length === 0 ? (
          <p className="mt-3 text-sm text-muted">Sau khi hoàn tất đăng ký demo, mã số BIB và nhóm xuất phát (Start Wave) của bạn sẽ hiển thị ngay tại đây.</p>
        ) : (
          <ul className="mt-5 grid gap-3 md:grid-cols-2">
            {entries.map((e) => (
              <li key={e.ref}>
                <Link to={`/enter/confirmation/${e.ref}`} className="flex items-center justify-between gap-4 rounded-[var(--radius-md)] border border-line bg-white p-4 transition-colors hover:border-iris">
                  <span>
                    <span className="block font-semibold">{e.firstName} {e.lastName} · {findDistance(e.distance)?.short ?? e.distance}</span>
                    <span className="block text-[0.8rem] text-muted">Mã {e.ref} · {e.wave}, xuất phát {e.start}</span>
                  </span>
                  <span className="rounded-[10px] bg-ink px-3 py-1.5 text-[1.1rem] font-semibold text-white tabular">#{e.bib}</span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </PageSheet>
    </>
  )
}

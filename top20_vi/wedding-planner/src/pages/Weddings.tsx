import { ArrowUpRight } from 'lucide-react'
import { Link, useSearchParams } from 'react-router'

import { Button } from '../components/Button'
import { Chip } from '../components/Chip'
import { EmptyState } from '../components/EmptyState'
import { PageHero } from '../components/PageHero'
import { Photo } from '../components/Photo'
import { Reveal } from '../components/Reveal'
import { WEDDINGS, WEDDING_STYLES, type WeddingStyle } from '../data'
import { cx } from '../lib/cx'
import { useDocumentTitle } from '../lib/useDocumentTitle'

export function Weddings() {
  useDocumentTitle('Đám cưới đã tổ chức')
  const [params, setParams] = useSearchParams()
  const style = (params.get('style') as WeddingStyle | null) ?? null
  const list = WEDDINGS.filter((w) => !style || w.style === style)
  const setStyle = (s: WeddingStyle | null) => setParams(s ? { style: s } : {}, { replace: true })
  return (
    <>
      <PageHero
        eyebrow="Đám cưới đã tổ chức"
        title="Những buổi tiệc chúng tôi từng cầm lịch"
        body="Sáu câu chuyện gần nhất từ sân vườn Thảo Điền, đồi thông Đà Lạt đến bãi biển Phú Quốc và nhà gỗ Hội An. Lọc theo phong cách bạn thích."
      >
        <div className="flex flex-wrap gap-2" role="group" aria-label="Lọc theo phong cách">
          <Chip active={!style} onClick={() => setStyle(null)}>
            Tất cả
          </Chip>
          {WEDDING_STYLES.map((s) => (
            <Chip key={s} active={style === s} onClick={() => setStyle(style === s ? null : s)}>
              {s}
            </Chip>
          ))}
        </div>
      </PageHero>
      <section aria-label="Danh sách đám cưới" className="frame px-5 py-14 sm:px-10 lg:px-20 lg:py-20">
        <p className="mb-6 text-[14px] text-muted" aria-live="polite">
          {list.length} đám cưới{style ? ` theo phong cách ${style.toLowerCase()}` : ''}
        </p>
        {list.length === 0 ? (
          <EmptyState
            title="Chưa có bộ ảnh nào ở nhóm này"
            body="Thử chọn phong cách khác hoặc xem lại toàn bộ danh sách."
            action={
              <Button variant="outline" onClick={() => setStyle(null)}>
                Xem tất cả đám cưới
              </Button>
            }
          />
        ) : (
          <ul className="grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {list.map((w, i) => (
              <li key={w.slug}>
                <Reveal delay={(i % 3) * 0.06}>
                  <Link to={`/weddings/${w.slug}`} className="group flex flex-col gap-5">
                    <Photo
                      name={w.cover}
                      alt={`${w.couple} tại ${w.venue}`}
                      className={cx('aspect-[4/5] rounded-[6px] shadow-photo transition-transform duration-700 ease-[var(--ease-out-soft)] group-hov:rotate-0', i % 2 ? 'rotate-[-1.5deg]' : 'rotate-[1.5deg]')}
                      imgClassName="transition-transform duration-700 group-hov:scale-[1.03]"
                    />
                    <span className="flex items-start justify-between gap-4">
                      <span className="flex flex-col gap-1">
                        <span className="display text-[34px] text-ink">{w.couple}</span>
                        <span className="text-[14px] text-muted">
                          {w.venue}, {w.region}
                        </span>
                      </span>
                      <ArrowUpRight className="mt-2 size-5 shrink-0 text-ink transition-transform group-hov:translate-x-0.5 group-hov:-translate-y-0.5" aria-hidden />
                    </span>
                    <span className="text-[15px] leading-relaxed text-body">{w.summary}</span>
                    <span className="flex flex-wrap gap-2 text-[13px] text-ink">
                      <span className="round rounded-full border border-line px-3 py-1">{w.style}</span>
                      <span className="round rounded-full border border-line px-3 py-1">{w.season}</span>
                      <span className="round rounded-full border border-line px-3 py-1">{w.guests} khách</span>
                    </span>
                  </Link>
                </Reveal>
              </li>
            ))}
          </ul>
        )}
      </section>
    </>
  )
}

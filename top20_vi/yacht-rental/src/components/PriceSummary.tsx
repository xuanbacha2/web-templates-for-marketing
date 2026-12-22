import type { ReactNode } from 'react'

import { cx } from '../lib/cx'
import { money } from '../lib/format'
import type { Quote } from '../shared/pricing'

/** Bảng tạm tính: giá thuê tàu, dịch vụ đi kèm, quỹ APA 20%, tổng dự kiến và đặt cọc. */
export function PriceSummary({ quote, nightsLabel, className, children }: { quote: Quote; nightsLabel: string; className?: string; children?: ReactNode }) {
  const row = 'flex items-baseline justify-between gap-4 py-2 text-[15px]'
  return (
    <div className={cx('text-ink-2', className)}>
      <dl>
        <div className={row}>
          <dt>Thuê tàu · {nightsLabel}</dt>
          <dd className="text-ink tabular-nums">{money(quote.charter)}</dd>
        </div>
        {quote.lines.map((l) => (
          <div key={l.label} className={row}>
            <dt>{l.label}</dt>
            <dd className="text-ink tabular-nums">{l.amount < 0 ? `−${money(-l.amount)}` : money(l.amount)}</dd>
          </div>
        ))}
        <div className={row}>
          <dt>Quỹ dự chi APA (20%)</dt>
          <dd className="text-ink tabular-nums">{money(quote.apa)}</dd>
        </div>
        <div className="mt-2 flex items-baseline justify-between gap-4 border-t border-line pt-4">
          <dt className="text-[16px] font-medium text-ink">Tổng ước tính</dt>
          <dd className="font-serif text-[26px] leading-none text-ink tabular-nums">{money(quote.total)}</dd>
        </div>
        <div className={cx(row, 'text-muted')}>
          <dt>Đặt cọc giữ lịch (50%)</dt>
          <dd className="tabular-nums">{money(quote.deposit)}</dd>
        </div>
      </dl>
      {children}
    </div>
  )
}

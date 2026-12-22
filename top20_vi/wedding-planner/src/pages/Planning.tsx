import { Outlet } from 'react-router'

import { NavTabs } from '../components/NavTabs'
import { PageHero } from '../components/PageHero'
import { PLANNING } from '../data'

export function Planning() {
  return (
    <>
      <PageHero eyebrow="Miễn phí cho mọi cặp đôi" title={PLANNING.title} body={PLANNING.body} className="border-b-0" />
      <div className="border-b border-line">
        <div className="frame px-3 sm:px-8 lg:px-[68px]">
          <NavTabs tabs={PLANNING.tabs} label="Công cụ lập kế hoạch cưới" />
        </div>
      </div>
      <div className="frame px-5 py-10 sm:px-10 lg:px-20 lg:py-14">
        <Outlet />
      </div>
    </>
  )
}

/** Thẻ tổng hợp số liệu dùng chung cho bộ công cụ lập kế hoạch. */
export function Stat({ label, value, note, tone }: { label: string; value: string; note?: string; tone?: 'danger' | 'success' }) {
  return (
    <div className="flex flex-col gap-1 rounded-[var(--radius-md)] bg-paper p-5">
      <span className="text-[13px] text-muted">{label}</span>
      <span className={tone === 'danger' ? 'text-[28px] leading-tight text-danger tabular-nums' : tone === 'success' ? 'text-[28px] leading-tight text-success tabular-nums' : 'text-[28px] leading-tight text-ink tabular-nums'}>{value}</span>
      {note && <span className="text-[13px] text-muted">{note}</span>}
    </div>
  )
}

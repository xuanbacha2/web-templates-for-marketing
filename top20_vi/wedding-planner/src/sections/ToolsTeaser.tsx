import { ArrowUpRight, ClipboardCheck, PiggyBank, Users } from 'lucide-react'
import { Link } from 'react-router'

import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { PLANNING } from '../data'

const TOOLS = [
  { to: '/planning', icon: PiggyBank, title: 'Bảng ngân sách', body: 'Nhập tổng ngân sách VNĐ, phân bổ từng đầu mục lễ gia tiên – tiệc tối và theo dõi khoản đã cọc.' },
  { to: '/planning/guests', icon: Users, title: 'Khách mời & RSVP', body: 'Gom nhóm nhà trai, nhà gái, bạn chung, ghi chú khách ăn chay và chốt số bàn đặt tiệc.' },
  { to: '/planning/checklist', icon: ClipboardCheck, title: 'Checklist cưới Việt', body: 'Đầu việc đếm ngược từ ngày cưới: dạm ngõ, gia tiên, chụp pre-wedding, thử váy tới ngày tiệc.' },
]

export function ToolsTeaser() {
  return (
    <section aria-labelledby="tools-title" className="border-t border-line">
      <div className="frame grid gap-12 px-5 py-20 sm:px-10 lg:grid-cols-[1fr_1.6fr] lg:px-20 lg:py-28">
        <SectionHeading id="tools-title" eyebrow="Miễn phí cho mọi cặp đôi" title="Bộ công cụ tính gọn từng đầu việc" body={PLANNING.body} />
        <div className="grid gap-4 sm:grid-cols-3">
          {TOOLS.map((t, i) => (
            <Reveal key={t.to} delay={i * 0.08}>
              <Link to={t.to} className="group flex h-full min-h-[260px] flex-col justify-between gap-8 rounded-[var(--radius-md)] border border-line p-6 transition-colors hov:bg-paper">
                <span className="flex items-start justify-between">
                  <t.icon className="size-8 text-ink" strokeWidth={1.3} aria-hidden />
                  <ArrowUpRight className="size-5 text-muted transition-transform group-hov:translate-x-0.5 group-hov:-translate-y-0.5" aria-hidden />
                </span>
                <span className="flex flex-col gap-2">
                  <span className="display text-[30px] text-ink">{t.title}</span>
                  <span className="text-[14px] leading-relaxed text-body">{t.body}</span>
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

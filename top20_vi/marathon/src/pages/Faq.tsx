import { SearchX } from 'lucide-react'
import { useState } from 'react'

import { Accordion } from '../components/Accordion'
import { Button, ButtonLink } from '../components/Button'
import { Input } from '../components/Field'
import { EmptyState } from '../components/Layout'
import { Segmented } from '../components/Segmented'
import { PageSheet, TopSheet } from '../components/TopSheet'
import { FAQS, SITE } from '../content'
import { useDocumentTitle } from '../lib/useDocumentTitle'

const GROUPS = ['Tất cả', 'Ngày thi đấu', 'Đăng ký BIB', 'Cung đường', 'Cổ động viên', 'Tình nguyện viên'] as const
type Group = (typeof GROUPS)[number]

export function Faq() {
  useDocumentTitle('Câu hỏi thường gặp')
  const [group, setGroup] = useState<Group>('Tất cả')
  const [q, setQ] = useState('')
  const needle = q.trim().toLowerCase()
  const list = FAQS.filter((f) => (group === 'Tất cả' || f.group === group) && (!needle || `${f.q} ${f.a}`.toLowerCase().includes(needle)))
  return (
    <>
      <TopSheet>
        <div className="on-iris rounded-[var(--radius-lg)] bg-iris px-6 py-10 text-center text-white sm:py-14">
          <h1 className="text-[1.9rem] font-semibold tracking-[0.01em] uppercase sm:text-[2.5rem]">Câu hỏi thường gặp</h1>
          <p className="mx-auto mt-3 max-w-lg text-[0.92rem] text-on-iris-muted">Mọi thông tin về lịch nhận Race Kit, giờ xuất phát 03:30, cut-off time và chuyển nhượng BIB. Cần hỗ trợ thêm? Gửi email về {SITE.email}.</p>
        </div>
      </TopSheet>
      <PageSheet tint className="px-4 py-10 sm:py-14">
        <div className="mx-auto max-w-[680px]">
          <Input label="Tìm câu hỏi" value={q} onChange={(e) => setQ(e.target.value)} placeholder="VD: Race Kit, gửi đồ, cut-off, chuyển nhượng BIB" />
          <Segmented className="mt-4" size="sm" label="Chủ đề" options={GROUPS.map((g) => ({ id: g, label: g }))} value={group} onChange={setGroup} />
          {list.length === 0 ? (
            <EmptyState className="mt-6 bg-white" icon={<SearchX className="size-5" />} title="Không tìm thấy câu hỏi phù hợp" body="Thử từ khóa ngắn gọn hơn hoặc chuyển sang chủ đề khác." action={<Button variant="soft" onClick={() => (setQ(''), setGroup('Tất cả'))}>Xem toàn bộ câu hỏi</Button>} />
          ) : (
            <Accordion key={group + needle} className="mt-6" items={list.map((f) => ({ id: f.q, title: f.q, body: f.a }))} defaultOpen={needle ? [list[0].q] : []} />
          )}
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <ButtonLink to="/enter">Đăng ký BIB</ButtonLink>
            <ButtonLink to="/spectators" variant="soft">Cẩm nang cổ vũ</ButtonLink>
          </div>
        </div>
      </PageSheet>
    </>
  )
}

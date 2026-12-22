import { CalendarDays, MapPin, Route } from 'lucide-react'
import { useParams } from 'react-router'

import { ButtonLink } from '../components/Button'
import { Card } from '../components/Cards'
import { EmptyState } from '../components/Layout'
import { PageSheet, TopSheet } from '../components/TopSheet'
import { SITE } from '../content'
import { money } from '../lib/format'
import { useStore } from '../lib/store'
import { useDocumentTitle } from '../lib/useDocumentTitle'
import { ADD_ONS, findDistance } from '../shared/race'

export function Confirmation() {
  useDocumentTitle('Xác nhận BIB')
  const { ref } = useParams()
  const { entries } = useStore()
  const entry = entries.find((e) => e.ref === ref)
  if (!entry)
    return (
      <TopSheet>
        <EmptyState className="my-6" title="Không tìm thấy mã đăng ký này" body="Thông tin BIB demo được lưu trực tiếp trên trình duyệt bạn vừa đăng ký. Hãy quay lại danh sách cự ly để đăng ký mới." action={<ButtonLink to="/enter">Quay lại trang đăng ký</ButtonLink>} />
      </TopSheet>
    )
  const d = findDistance(entry.distance)!
  return (
    <>
      <TopSheet>
        <div className="grid gap-3 lg:grid-cols-[1.2fr_1fr]">
          <div className="on-iris rounded-[var(--radius-lg)] bg-iris p-7 text-white sm:p-10">
            <p className="text-[0.75rem] font-semibold tracking-[0.18em] text-on-iris-muted uppercase">Đã xác nhận BIB · {entry.ref}</p>
            <h1 className="mt-3 text-[2.1rem] leading-[1.12] font-semibold sm:text-[2.85rem]">Hẹn gặp bạn ở vạch xuất phát Lê Duẩn, {entry.lastName}.</h1>
            <p className="mt-4 max-w-lg text-[0.92rem] text-on-iris-muted">Xác nhận điện tử đã được tạo cho {entry.email}. Mang CCCD và mã QR đến Làng Marathon Thủ Thiêm (Empire City) vào Thứ Sáu hoặc Thứ Bảy (03–04/12/2027) để nhận bộ Race Kit gồm BIB và chip tính giờ.</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <ButtonLink to="/training" variant="light">Chọn giáo án 16 tuần</ButtonLink>
              <ButtonLink to={`/course?course=${entry.distance === '5k' ? '10k' : entry.distance}`} variant="ghost" className="text-white hover:bg-white/15">Xem bản đồ cung đường</ButtonLink>
            </div>
          </div>
          <div className="flex flex-col justify-between rounded-[var(--radius-lg)] bg-tint p-7 sm:p-9">
            <div className="rounded-[var(--radius-md)] bg-white p-6 text-center shadow-[var(--shadow-raise)]">
              <p className="text-[0.72rem] font-semibold tracking-[0.2em] text-muted uppercase">{d.short} · {SITE.year}</p>
              <p className="tabular mt-2 text-[4.2rem] leading-none font-bold tracking-tight">{entry.bib}</p>
              <p className="mt-2 text-sm font-medium">
                {entry.firstName} {entry.lastName}
              </p>
              <p className="mt-3 inline-flex rounded-full bg-iris px-3 py-1 text-[0.75rem] font-semibold text-white">{entry.wave} · {entry.start}</p>
            </div>
          </div>
        </div>
      </TopSheet>
      <PageSheet className="p-5 sm:p-8">
        <div className="grid gap-3 md:grid-cols-3">
          <Card><CalendarDays aria-hidden className="size-5 text-iris-ink" /><h2 className="mt-3 font-semibold">Ngày thi đấu</h2><p className="mt-1 text-sm text-muted">{SITE.dateLabel}. Nhóm của bạn xuất phát lúc {entry.start}; cổng gửi đồ Lê Duẩn mở từ 02:30 sáng.</p></Card>
          <Card><MapPin aria-hidden className="size-5 text-iris-ink" /><h2 className="mt-3 font-semibold">Xuất phát &amp; Đích đến</h2><p className="mt-1 text-sm text-muted">Xuất phát tại {SITE.startLine}. Về đích và nhận đồ gửi tại {SITE.finishLine}.</p></Card>
          <Card>
            <Route aria-hidden className="size-5 text-iris-ink" />
            <h2 className="mt-3 font-semibold">Chi tiết đơn BIB</h2>
            <p className="mt-1 text-sm text-muted">
              {money(entry.total)} · {entry.addOns.length ? entry.addOns.map((a) => ADD_ONS.find((x) => x.id === a)?.name).join(', ') : 'Không kèm tiện ích bổ sung'}
            </p>
          </Card>
        </div>
      </PageSheet>
    </>
  )
}

import { MapPin, TramFront } from 'lucide-react'
import { useState } from 'react'

import { ButtonLink } from '../components/Button'
import { Card } from '../components/Cards'
import { Input } from '../components/Field'
import { PageHeader, SectionTitle } from '../components/Layout'
import { Accordion } from '../components/Accordion'
import { PageSheet, TopSheet } from '../components/TopSheet'
import { CHEER_POINTS, FAQS, IMAGES, ROAD_CLOSURES, SPECTATOR_TIPS } from '../content'
import { useDocumentTitle } from '../lib/useDocumentTitle'
import { parseTime } from '../shared/race'

const fmtClock = (secs: number) => {
  const s = Math.round(secs)
  return `${String(Math.floor(s / 3600) % 24).padStart(2, '0')}:${String(Math.floor((s % 3600) / 60)).padStart(2, '0')}`
}

export function Spectators() {
  useDocumentTitle('Cẩm nang cổ vũ')
  const [finish, setFinish] = useState('4:00')
  const [start, setStart] = useState('03:30')
  const total = parseTime(finish)
  const startSecs = /^\d{1,2}:\d{2}$/.test(start) ? parseTime(start) : null
  const perKm = total ? total / 42.195 : null
  const error = !total ? 'Nhập thời gian dự kiến như 4:00 hoặc 3:35.' : total < 2 * 3600 || total > 7 * 3600 ? 'Thời gian Marathon hợp lệ từ 2:00 đến 7:00.' : undefined
  return (
    <>
      <TopSheet>
        <PageHeader
          eyebrow="Thông tin sự kiện"
          title="Cẩm nang cổ vũ"
          image={IMAGES.spectators}
          alt="Cổ động viên giơ bảng cổ vũ rực rỡ dọc hàng rào đường chạy"
          body="6 điểm đón VĐV đẹp nhất từ Quận 1 sang Thủ Thiêm, lịch phân luồng giao thông chi tiết và công cụ ước tính giờ VĐV chạy ngang từng mốc."
        />
      </TopSheet>

      <PageSheet labelledBy="eta-h" className="p-5 sm:p-8">
        <div className="grid gap-8 lg:grid-cols-[340px_1fr]">
          <div>
            <SectionTitle id="eta-h" align="left">Mấy giờ VĐV chạy ngang qua?</SectionTitle>
            <p className="mt-2 text-sm text-muted">Nhập mục tiêu hoàn thành 42,2 km và giờ xuất phát của người thân. Hệ thống tính theo pace đều, bạn nên ra sớm 10 phút để giữ chỗ đẹp.</p>
            <div className="mt-5 grid grid-cols-2 gap-3">
              <Input label="Mục tiêu về đích" value={finish} onChange={(e) => setFinish(e.target.value)} error={error} placeholder="4:00" />
              <Input label="Giờ xuất phát" value={start} onChange={(e) => setStart(e.target.value)} error={startSecs === null ? 'Nhập dạng gg:pp.' : undefined} placeholder="03:30" />
            </div>
            <p className="mt-4 text-[0.8rem] text-muted">
              Cần xem vị trí theo chip thật ngày race? Mở <ButtonLink to="/track" variant="ghost" size="sm">Theo dõi VĐV</ButtonLink>
            </p>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3" aria-live="polite">
            {CHEER_POINTS.map((p) => (
              <li key={p.id}>
                <Card className="flex h-full flex-col overflow-hidden p-0 sm:p-0">
                  <img src={p.image} alt="" className="h-32 w-full object-cover" />
                  <div className="flex flex-1 flex-col p-4">
                    <h3 className="font-semibold">{p.name}</h3>
                    <p className="text-[0.78rem] text-muted">{p.km.map((k) => `${k === 42.195 ? 'Về đích' : k === 0 ? 'Xuất phát · km 0' : `km ${k}`}`).join(' và ')}</p>
                    <p className="tabular mt-3 text-[1.5rem] leading-none font-semibold text-iris-ink">
                      {perKm && !error && startSecs !== null ? p.km.map((k) => fmtClock(startSecs + perKm * k)).join(' · ') : '—'}
                    </p>
                    <p className="mt-3 text-[0.8rem] text-muted">{p.note}</p>
                    <p className="mt-3 flex items-center gap-1.5 text-[0.78rem]">
                      <TramFront aria-hidden className="size-3.5 shrink-0 text-iris-ink" /> {p.tram}
                    </p>
                    <div className="mt-auto pt-3">
                      <ButtonLink to={`/course?km=${p.km[0]}`} variant="soft" size="sm" icon={<MapPin aria-hidden className="size-3.5" />}>
                        Xem trên bản đồ<span className="sr-only"> vị trí {p.name}</span>
                      </ButtonLink>
                    </div>
                  </div>
                </Card>
              </li>
            ))}
          </ul>
        </div>
      </PageSheet>

      <PageSheet labelledBy="roads-h" className="p-5 sm:p-8">
        <div className="grid gap-8 lg:grid-cols-2">
          <div>
            <h2 id="roads-h" className="text-[1.4rem] font-semibold">Lịch phân luồng &amp; cấm xe tạm thời</h2>
            <div className="mt-4 overflow-hidden rounded-[var(--radius-md)] border border-line">
              <table className="w-full text-left text-[0.85rem]">
                <thead className="bg-tint-2 text-[0.75rem] text-muted">
                  <tr>
                    <th scope="col" className="px-4 py-3 font-medium">Tuyến đường</th>
                    <th scope="col" className="px-4 py-3 font-medium">Đóng từ</th>
                    <th scope="col" className="px-4 py-3 font-medium">Mở lại</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {ROAD_CLOSURES.map((r) => (
                    <tr key={r.road}>
                      <td className="px-4 py-3">{r.road}</td>
                      <td className="tabular px-4 py-3">{r.from}</td>
                      <td className="tabular px-4 py-3">{r.to}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <div>
            <h2 className="text-[1.4rem] font-semibold">Mẹo cổ vũ hữu ích</h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {SPECTATOR_TIPS.map((t) => (
                <li key={t.title} className="rounded-[var(--radius-md)] bg-tint-2 p-4">
                  <h3 className="font-semibold">{t.title}</h3>
                  <p className="mt-1 text-[0.85rem] text-muted">{t.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </PageSheet>

      <PageSheet labelledBy="sfaq-h" tint className="px-4 py-10 sm:py-14">
        <div className="mx-auto max-w-[620px]">
          <SectionTitle id="sfaq-h">Hỏi đáp dành cho người nhà &amp; cổ động viên</SectionTitle>
          <Accordion className="mt-6" items={FAQS.filter((f) => f.group === 'Cổ động viên').map((f, i) => ({ id: String(i), title: f.q, body: f.a }))} />
        </div>
      </PageSheet>
    </>
  )
}

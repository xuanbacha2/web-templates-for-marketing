import { ButtonLink } from '../components/Button'
import { TopSheet } from '../components/TopSheet'
import { IMAGES } from '../content'
import { useDocumentTitle } from '../lib/useDocumentTitle'

export function NotFound() {
  useDocumentTitle('Không tìm thấy trang')
  return (
    <TopSheet>
      <div className="grid gap-3 lg:grid-cols-[1fr_1fr]">
        <div className="on-iris flex flex-col justify-center rounded-[var(--radius-lg)] bg-iris px-7 py-12 text-white sm:px-11">
          <p className="tabular text-[5rem] leading-none font-bold sm:text-[7rem]">404</p>
          <h1 className="mt-4 text-[1.8rem] leading-tight font-semibold sm:text-[2.25rem]">Lạc lối ở ngã rẽ trạm tiếp nước</h1>
          <p className="mt-3 max-w-md text-[0.92rem] text-on-iris-muted">Đường dẫn bạn tìm không nằm trên cung đường giải chạy. Hãy quay về điểm xuất phát hoặc xem nhanh các mục chính bên dưới.</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <ButtonLink to="/" variant="light">Về trang chủ</ButtonLink>
            <ButtonLink to="/results" variant="ghost" className="text-white hover:bg-white/15">Kết quả 2026</ButtonLink>
            <ButtonLink to="/course" variant="ghost" className="text-white hover:bg-white/15">Bản đồ cung đường</ButtonLink>
          </div>
        </div>
        <img src={IMAGES.training} alt="Vận động viên chạy bộ sáng sớm trên đại lộ ven sông" className="min-h-72 w-full rounded-[var(--radius-lg)] object-cover" />
      </div>
    </TopSheet>
  )
}

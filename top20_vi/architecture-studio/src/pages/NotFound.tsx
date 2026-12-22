import { ButtonArrow, ButtonLink } from '../components/Button'
import { BracketLabel, BracketLink } from '../components/BracketLink'
import { Photo } from '../components/Photo'
import { useDocumentTitle } from '../lib/useDocumentTitle'

export function NotFound() {
  useDocumentTitle('Không tìm thấy trang')
  return (
    <section className="container-page grid gap-12 py-16 md:py-24 lg:grid-cols-[1.1fr_1fr] lg:items-center">
      <div>
        <BracketLabel>Lỗi 404</BracketLabel>
        <h1 className="mt-8 font-display text-[clamp(3rem,1.4rem+6vw,7rem)] leading-[0.88]">
          <span className="block">Chưa xây gì ở đây</span>
          <span className="block text-ash">on this plot</span>
        </h1>
        <p className="mt-8 max-w-md text-[17px] leading-relaxed text-muted">Trang bạn tìm đã chuyển chỗ hoặc chưa từng được vẽ. Xem công trình, hoặc quay lại từ đầu.</p>
        <div className="mt-10 flex flex-wrap items-center gap-6">
          <ButtonLink to="/" iconRight={<ButtonArrow />}>
            Quay lại to home
          </ButtonLink>
          <BracketLink to="/work">Xem công trình</BracketLink>
        </div>
      </div>
      <Photo photo="courtyard" grade className="aspect-[4/3] rounded-[var(--radius-lg)]" />
    </section>
  )
}

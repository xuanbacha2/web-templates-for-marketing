import { ButtonLink } from '../components/Button'
import { IMAGES } from '../lib/images'
import { useDocumentTitle } from '../lib/useDocumentTitle'

export function NotFound() {
  useDocumentTitle('Không tìm thấy trang')
  return (
    <section className="frame flex min-h-[70svh] flex-col items-center justify-center gap-6 px-5 py-20 text-center">
      <img src={IMAGES.butterfly} alt="" aria-hidden className="w-40 animate-float [--tilt:-12deg]" />
      <p className="eyebrow">Lỗi 404</p>
      <h1 className="display text-[clamp(48px,6.5vw,88px)]">Trang này không còn ở đây</h1>
      <p className="max-w-md text-[16px] text-body">Đường dẫn có thể đã cũ hoặc được chuyển sang mục khác. Các công cụ lập kế hoạch và câu chuyện đám cưới vẫn ở ngay bên dưới.</p>
      <div className="flex flex-wrap justify-center gap-3">
        <ButtonLink to="/">Về trang chủ</ButtonLink>
        <ButtonLink to="/weddings" variant="outline">
          Xem đám cưới đã tổ chức
        </ButtonLink>
      </div>
    </section>
  )
}

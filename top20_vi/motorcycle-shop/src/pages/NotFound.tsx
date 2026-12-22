import { BikeImage } from '../components/art/Media'
import { ButtonLink } from '../components/Button'
import { BIKES } from '../data'
import { useDocumentTitle } from '../lib/useDocumentTitle'

export function NotFound() {
  useDocumentTitle('Không tìm thấy trang')
  const bike = BIKES.find((b) => b.slug === 'talus-1200')!
  return (
    <section className="container-page flex flex-col items-center py-10 text-center md:py-16">
      <svg viewBox="0 0 600 200" aria-hidden className="w-full max-w-[520px]">
        <text x="300" y="170" textAnchor="middle" fontFamily="Be Vietnam Pro, Outfit, sans-serif" fontWeight="600" fontSize="210" letterSpacing="-12" fill="#d6d6d6">
          404
        </text>
      </svg>
      <div className="-mt-[clamp(4rem,2rem+6vw,7rem)] w-full max-w-[560px]">
        <BikeImage bike={bike} paint="sabbia" className="w-full" />
      </div>
      <h1 className="font-display mt-2 text-[clamp(2rem,1.4rem+1.8vw,3rem)]">
        Cung đường này <span className="text-red-ink">không tồn tại.</span>
      </h1>
      <p className="mt-3 max-w-md text-lg text-muted">Trang bạn đang tìm đã được dời đi hoặc đường dẫn không đúng. Quay lại showroom từ các mục dưới đây.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-2">
        <ButtonLink to="/">Trang chủ</ButtonLink>
        <ButtonLink to="/models" variant="white">
          Dòng xe
        </ButtonLink>
        <ButtonLink to="/gear" variant="white">
          Phụ kiện
        </ButtonLink>
      </div>
    </section>
  )
}

import { ArrowRight } from 'lucide-react'

import { ButtonLink } from '../components/Button'
import { BurgerStack } from '../components/BurgerStack'
import { useDocumentTitle } from '../lib/hooks'

export function NotFound() {
  useDocumentTitle('Không tìm thấy trang')
  return (
    <section className="on-red relative bg-ketchup text-cream">
      <div className="doodles absolute inset-0" aria-hidden />
      <div className="container-page relative grid items-center gap-10 pt-40 pb-24 md:grid-cols-2">
        <div className="flex flex-col items-start gap-5">
          <p className="condensed text-[20px]">Lỗi 404</p>
          <h1 className="display text-[clamp(52px,8vw,116px)]">Chiếc burger này bị đổ rồi</h1>
          <p className="max-w-[440px] text-[17px] text-on-red-muted">Trang bạn tìm không có trong thực đơn. Đường dẫn có thể đã đổi hoặc bị gõ nhầm.</p>
          <div className="flex flex-wrap gap-3">
            <ButtonLink to="/" variant="ink" size="lg" iconRight={<ArrowRight aria-hidden />}>
              Về trang chủ
            </ButtonLink>
            <ButtonLink to="/menu" variant="outline-light" size="lg">
              Xem thực đơn
            </ButtonLink>
          </div>
        </div>
        <div className="flex justify-center md:rotate-[14deg]">
          <BurgerStack build={{ bun: 'brioche', protein: 'beef', patties: 1, cheese: 'cheddar', toppings: ['tomato', 'lettuce'], sauce: 'ot-xanh' }} label="Minh họa chiếc burger bị nghiêng" className="max-w-[300px]" />
        </div>
      </div>
      <div className="scallop absolute inset-x-0 top-full" aria-hidden />
    </section>
  )
}

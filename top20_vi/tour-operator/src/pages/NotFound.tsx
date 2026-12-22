import { Compass } from 'lucide-react'

import { ButtonLink } from '../components/Button'
import { PageHero } from '../components/PageHero'
import { useDocumentTitle } from '../lib/useDocumentTitle'

export function NotFound() {
  useDocumentTitle('Không tìm thấy trang')
  return (
    <PageHero photo="dunes" eyebrow="Lỗi 404" title="Lạc khỏi đường mòn" lead="Đường dẫn bạn tìm không còn trên bản đồ. Quay lại điểm tập kết hoặc chọn cung đường khác bên dưới." position="center 70%">
      <div className="mt-2 flex flex-wrap gap-3">
        <ButtonLink to="/" variant="light">Về trang chủ</ButtonLink>
        <ButtonLink to="/tours" variant="glass" icon={<Compass className="size-4" aria-hidden />}>Xem cung đường</ButtonLink>
      </div>
    </PageHero>
  )
}

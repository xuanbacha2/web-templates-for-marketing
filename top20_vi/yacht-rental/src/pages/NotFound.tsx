import { ButtonLink } from '../components/Button'
import { PageHero } from '../components/PageHero'
import { useTitle } from '../lib/useTitle'

export function NotFound() {
  useTitle('Không tìm thấy trang')
  return (
    <PageHero eyebrow="404" title="Trang này đã rời bến" lede="Đường dẫn có thể đã thay đổi hoặc du thuyền không còn trong danh sách. Mời bạn quay lại đội tàu hoặc về trang chủ.">
      <div className="mt-9 flex flex-wrap justify-center gap-4">
        <ButtonLink to="/collection">Xem đội tàu</ButtonLink>
        <ButtonLink to="/" variant="outline">
          Về trang chủ
        </ButtonLink>
      </div>
    </PageHero>
  )
}

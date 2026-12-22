import { ArrowLink } from '../components/ArrowLink'
import { Display, Eyebrow } from '../components/Display'
import { Photo } from '../components/Photo'
import { IMG } from '../content'
import { useDocumentTitle } from '../lib/useDocumentTitle'

export function NotFound() {
  useDocumentTitle('Không tìm thấy trang')
  return (
    <section className="container-page grid gap-12 py-20 lg:grid-cols-2 lg:items-center lg:py-28">
      <div>
        <Eyebrow>Lỗi 404</Eyebrow>
        <Display as="h1" lines={['An {e}mpty', 'room']} size="lg" className="mt-4" />
        <p className="mt-8 max-w-md text-[16px] text-ink-2">Trang bạn tìm đã chuyển chỗ, hoặc chưa từng được bày biện. Xem bộ sưu tập, hoặc quay lại từ cửa chính.</p>
        <div className="mt-10 flex flex-wrap gap-x-10 gap-y-4">
          <ArrowLink to="/">Trang chủ</ArrowLink>
          <ArrowLink to="/collection">Bộ sưu tập</ArrowLink>
        </div>
      </div>
      <Photo src={IMG.shadow} alt="Nắng chiều hắt qua mảng tường vôi" ratio="1 / 1" className="max-w-lg lg:justify-self-end" />
    </section>
  )
}

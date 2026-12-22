import { ButtonLink } from '../components/Button'
import { Header } from '../components/Header'
import { Container } from '../components/Layout'
import { useDocumentTitle } from '../lib/useDocumentTitle'

export function NotFound() {
  useDocumentTitle('Không tìm thấy trang')
  return (
    <div className="bg-signal">
      <Header />
      <Container className="flex min-h-[70svh] flex-col justify-end pt-16 pb-16">
        <p className="text-lead">Lỗi 404</p>
        <h1 className="font-display text-mega -ml-[0.06em] animate-rise">Không có địa chỉ</h1>
        <p className="mt-6 max-w-lg text-lead">Trang đã chuyển chỗ hoặc chưa từng có. Có thể căn nhà đã bán. Hãy thử tìm kiếm.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <ButtonLink to="/search" size="lg">
            Tìm bất động sản
          </ButtonLink>
          <ButtonLink to="/" size="lg" variant="outline">
            Về trang chủ
          </ButtonLink>
        </div>
      </Container>
    </div>
  )
}

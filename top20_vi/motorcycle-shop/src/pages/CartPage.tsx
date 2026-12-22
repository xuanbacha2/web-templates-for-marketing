import { ShoppingBasket } from 'lucide-react'

import { ButtonLink } from '../components/Button'
import { CartLines, SummaryRows } from '../components/Cart'
import { Card, EmptyState, PageHeader } from '../components/Primitives'
import { money } from '../lib/format'
import { useStore } from '../lib/store'
import { useDocumentTitle } from '../lib/useDocumentTitle'
import { BIKE_DEPOSIT } from '../shared/pricing'

export function CartPage() {
  useDocumentTitle('Giỏ hàng')
  const { summary, clear } = useStore()
  const empty = summary.lines.length === 0
  return (
    <>
      <PageHeader title="Giỏ hàng" accent="của bạn" body={empty ? undefined : `${summary.itemCount} sản phẩm đang lưu trên thiết bị này.`} />
      <div className="container-page">
        {empty ? (
          <EmptyState
            icon={ShoppingBasket}
            title="Giỏ hàng đang trống"
            body="Xe bạn đặt cọc và phụ kiện bảo hộ chọn thêm sẽ hiển thị tại đây, giữ nguyên cả khi tải lại trang."
            action={
              <div className="flex flex-wrap justify-center gap-2">
                <ButtonLink to="/models">Xem dòng xe</ButtonLink>
                <ButtonLink to="/gear" variant="outline">
                  Xem phụ kiện
                </ButtonLink>
              </div>
            }
          />
        ) : (
          <div className="grid grid-cols-[minmax(0,1fr)] items-start gap-[6px] lg:grid-cols-[1.6fr_1fr]">
            <Card className="p-6 md:p-8">
              <CartLines />
              <button type="button" onClick={clear} className="mt-4 inline-flex min-h-10 items-center text-[15px] text-muted underline-offset-4 hover:text-red-ink hover:underline">
                Xóa toàn bộ giỏ hàng
              </button>
            </Card>
            <Card as="aside" className="flex flex-col gap-6 p-6 md:p-8 lg:sticky lg:top-6" aria-label="Tóm tắt đơn hàng">
              <h2 className="text-xl font-semibold tracking-tight">Tóm tắt đơn hàng</h2>
              <SummaryRows summary={summary} />
              {summary.bikeCount > 0 && <p className="text-sm text-muted">Mỗi xe giữ suất với khoản đặt cọc {money(BIKE_DEPOSIT)} (hoàn 100% nếu hủy). Phần còn lại thanh toán tại showroom Honda DreamWing.</p>}
              <ButtonLink to="/checkout" size="lg">
                Tiến hành thanh toán
              </ButtonLink>
              <ButtonLink to="/gear" variant="ghost">
                Tiếp tục xem phụ kiện
              </ButtonLink>
            </Card>
          </div>
        )}
      </div>
    </>
  )
}

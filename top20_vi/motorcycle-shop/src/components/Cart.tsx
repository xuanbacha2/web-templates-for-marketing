import { ShoppingBasket, Trash2 } from 'lucide-react'
import { Link } from 'react-router'

import { BIKES, GEAR, SHIPPING } from '../data'
import { cx } from '../lib/cx'
import { money, moneyExact } from '../lib/format'
import { useStore } from '../lib/store'
import type { PricedLine, Totals } from '../shared/pricing'
import { BikeImage, GearImage } from './art/Media'
import { ButtonLink, IconButton } from './Button'
import { Drawer } from './Overlay'
import { EmptyState, QuantityStepper } from './Primitives'

export function LineThumb({ line, className }: { line: PricedLine['line']; className?: string }) {
  if (line.kind === 'bike') {
    const bike = BIKES.find((b) => b.slug === line.slug)!
    return <BikeImage bike={bike} paint={line.paint} className={className} />
  }
  return <GearImage gear={GEAR.find((g) => g.slug === line.slug)!} className={className} />
}

export function CartLines({ compact = false }: { compact?: boolean }) {
  const { summary, setQty, remove, setCartOpen } = useStore()
  return (
    <ul className="flex flex-col divide-y divide-line">
      {summary.lines.map((p) => (
        <li key={p.line.key} className="flex gap-4 py-4 first:pt-0">
          <Link
            to={`/${p.line.kind === 'bike' ? 'models' : 'gear'}/${p.line.slug}`}
            onClick={() => setCartOpen(false)}
            className={cx('flex shrink-0 items-center justify-center rounded-[var(--radius-sm)] bg-canvas', compact ? 'size-20' : 'size-24 sm:size-28')}
            aria-label={`Xem ${p.name}`}
          >
            <LineThumb line={p.line} className="w-[88%]" />
          </Link>
          <div className="flex min-w-0 flex-1 flex-col gap-2">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="truncate text-[16px] font-medium">{p.name}</p>
                <p className="text-sm text-muted">{p.detail}</p>
              </div>
              <p className="text-[16px] font-medium tabular">{money(p.total)}</p>
            </div>
            <div className="mt-auto flex items-center justify-between gap-2">
              <QuantityStepper label={`Số lượng ${p.name}`} value={p.line.qty} max={p.maxQty} onChange={(n) => setQty(p.line.key, n)} />
              <IconButton aria-label={`Xóa ${p.name}`} tone="bare" size="sm" onClick={() => remove(p.line.key)}>
                <Trash2 className="size-[18px]" strokeWidth={1.6} />
              </IconButton>
            </div>
          </div>
        </li>
      ))}
    </ul>
  )
}

export function SummaryRows({ summary, className }: { summary: Pick<Totals, 'subtotal' | 'shipping' | 'tax' | 'total' | 'dueToday' | 'balance'> & { bikeCount?: number; gearSubtotal?: number }; className?: string }) {
  const toFree = summary.gearSubtotal !== undefined && summary.bikeCount === 0 && summary.shipping > 0 ? SHIPPING.freeOver - summary.gearSubtotal : 0
  return (
    <dl className={cx('flex flex-col gap-2 text-[15px]', className)}>
      <Row label="Tạm tính" value={moneyExact(summary.subtotal)} />
      <Row label="Vận chuyển" value={summary.shipping ? moneyExact(summary.shipping) : 'Miễn phí'} />
      {toFree > 0 && <p className="text-sm text-muted">Mua thêm {moneyExact(toFree)} phụ kiện để được miễn phí giao hàng.</p>}
      <Row label={`Thuế VAT (${Math.round(SHIPPING.taxRate * 100)}%)`} value={moneyExact(summary.tax)} />
      <div className="my-1 h-px bg-line" />
      <Row label="Tổng cộng" value={moneyExact(summary.total)} strong />
      {summary.balance > 0 && (
        <>
          <Row label="Thanh toán / đặt cọc hôm nay" value={moneyExact(summary.dueToday)} />
          <Row label="Còn lại khi nhận xe tại DreamWing" value={moneyExact(summary.balance)} muted />
        </>
      )}
    </dl>
  )
}

function Row({ label, value, strong, muted }: { label: string; value: string; strong?: boolean; muted?: boolean }) {
  return (
    <div className={cx('flex justify-between gap-4', strong && 'text-lg font-semibold', muted && 'text-muted')}>
      <dt>{label}</dt>
      <dd className="tabular">{value}</dd>
    </div>
  )
}

export function CartDrawer() {
  const { cartOpen, setCartOpen, summary } = useStore()
  const empty = summary.lines.length === 0
  return (
    <Drawer
      open={cartOpen}
      onClose={() => setCartOpen(false)}
      title="Giỏ hàng"
      description={empty ? undefined : `${summary.itemCount} sản phẩm`}
      footer={
        empty ? undefined : (
          <div className="flex flex-col gap-4">
            <SummaryRows summary={summary} />
            <div className="grid grid-cols-2 gap-2">
              <ButtonLink to="/cart" variant="outline" onClick={() => setCartOpen(false)}>
                Xem giỏ hàng
              </ButtonLink>
              <ButtonLink to="/checkout" onClick={() => setCartOpen(false)}>
                Thanh toán
              </ButtonLink>
            </div>
          </div>
        )
      }
    >
      {empty ? (
        <EmptyState
          icon={ShoppingBasket}
          title="Giỏ hàng đang trống"
          body="Chọn cấu hình một mẫu BigBike hoặc thêm mũ bảo hiểm, găng tay bảo hộ. Danh sách sẽ được giữ nguyên trên trình duyệt này."
          className="bg-canvas"
          action={
            <ButtonLink to="/models" onClick={() => setCartOpen(false)}>
              Xem dòng xe
            </ButtonLink>
          }
        />
      ) : (
        <CartLines compact />
      )}
    </Drawer>
  )
}

import { PackageSearch } from 'lucide-react'
import { useSearchParams } from 'react-router'

import { Button } from '../components/Button'
import { GearCard } from '../components/ProductCards'
import { Chip, EmptyState, PageHeader } from '../components/Primitives'
import { GEAR, GEAR_CATEGORIES, type GearCategory } from '../data'
import { useDocumentTitle } from '../lib/useDocumentTitle'

export function GearList() {
  useDocumentTitle('Phụ kiện & đồ bảo hộ')
  const [params, setParams] = useSearchParams()
  const category = params.get('category') as GearCategory | null
  const inStock = params.get('stock') === '1'

  function update(patch: Record<string, string | null>) {
    const next = new URLSearchParams(params)
    for (const [k, v] of Object.entries(patch)) {
      if (v === null) next.delete(k)
      else next.set(k, v)
    }
    setParams(next, { replace: true })
  }

  const list = GEAR.filter((g) => (!category || g.category === category) && (!inStock || g.stock > 0))

  return (
    <>
      <PageHeader eyebrow="Mũ bảo hiểm, giáp bảo hộ, hành lý & phụ tùng chính hãng" title="Phụ kiện" accent="BigBike" body="Đồ bảo hộ đạt chuẩn châu Âu ECE/EN có sẵn tại showroom Honda DreamWing. Miễn phí giao hàng toàn quốc cho đơn từ 3.000.000đ, đổi size trong 30 ngày." />
      <div className="container-page">
        <div className="scrollbar-none -mx-4 mb-6 flex gap-2 overflow-x-auto px-4 pb-1 md:mx-0 md:flex-wrap md:px-0" role="group" aria-label="Lọc danh mục phụ kiện">
          <Chip selected={!category} onClick={() => update({ category: null })}>
            Tất cả
          </Chip>
          {GEAR_CATEGORIES.map((c) => (
            <Chip key={c} selected={category === c} onClick={() => update({ category: category === c ? null : c })}>
              {c}
            </Chip>
          ))}
          <span className="mx-1 hidden w-px self-stretch bg-line-strong md:block" aria-hidden />
          <Chip selected={inStock} onClick={() => update({ stock: inStock ? null : '1' })}>
            Còn hàng
          </Chip>
        </div>
        <p className="mb-4 text-[15px] text-muted" aria-live="polite">
          {list.length} sản phẩm
        </p>
        {list.length ? (
          <ul className="grid grid-cols-2 gap-[6px] md:grid-cols-3 lg:grid-cols-4">
            {list.map((g) => (
              <li key={g.slug}>
                <GearCard gear={g} />
              </li>
            ))}
          </ul>
        ) : (
          <EmptyState icon={PackageSearch} title="Nhóm hàng này đang tạm hết" body="Kho DreamWing nhập bổ sung mỗi hai tuần. Bỏ lọc để xem toàn bộ sản phẩm." action={<Button onClick={() => update({ stock: null })}>Hiện cả sản phẩm tạm hết</Button>} />
        )}
      </div>
    </>
  )
}

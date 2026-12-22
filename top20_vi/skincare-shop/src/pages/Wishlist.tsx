import { Heart, ShoppingBag } from 'lucide-react'

import { ProductCard } from '../components/ProductCard'
import { Button, ButtonLink, Card, Container, EmptyState, SectionHeading } from '../components/ui'
import { bySlug } from '../content'
import { useStore } from '../lib/store'
import { useTitle } from '../lib/title'

export function Wishlist() {
  useTitle('Danh sách yêu thích')
  const { wishlist, addMany } = useStore()
  const list = wishlist.map((s) => bySlug(s)!).filter(Boolean)
  return (
    <Container className="mt-12">
      <SectionHeading
        as="h1"
        eyebrow={`${list.length} sản phẩm đã lưu`}
        title="Danh sách yêu thích"
        action={
          list.length > 0 && (
            <Button onClick={() => addMany(list)}>
              <ShoppingBag aria-hidden /> Thêm tất cả vào giỏ
            </Button>
          )
        }
      />
      {list.length ? (
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {list.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      ) : (
        <Card className="mt-8">
          <EmptyState icon={<Heart aria-hidden />} title="Chưa lưu sản phẩm nào" body="Bấm biểu tượng trái tim trên bất kỳ sản phẩm Cocoon nào để lưu lại xem sau trên trình duyệt của bạn." action={<ButtonLink to="/shop">Khám phá sản phẩm</ButtonLink>} />
        </Card>
      )}
    </Container>
  )
}

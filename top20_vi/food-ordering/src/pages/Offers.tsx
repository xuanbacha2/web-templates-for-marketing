import { Check, Copy, TicketPercent } from 'lucide-react'
import { useState } from 'react'

import { Button } from '../components/Button'
import { DealCard, PromoChicken, PromoFresh, PromoRibs } from '../components/Cards'
import { Reveal, SectionHeading } from '../components/Display'
import { PageHeader } from '../components/Layout'
import { useToast } from '../components/Overlay'
import { FLASH_DEALS, PROMO_CODES, type PromoCode } from '../data'
import { useDocumentTitle } from '../lib/hooks'

export function CouponCard({ promo }: { promo: PromoCode }) {
  const toast = useToast()
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(promo.code)
    } catch {
      // Trình duyệt có thể chặn clipboard; mã vẫn hiển thị rõ trên thẻ.
    }
    setCopied(true)
    toast(`Đã sao chép mã ${promo.code}. Dán ở bước thanh toán nhé.`)
    window.setTimeout(() => setCopied(false), 2000)
  }
  return (
    <article className="relative flex overflow-hidden rounded-[var(--radius-md)] border-[1.5px] border-dashed border-line-strong bg-white">
      <div className="flex w-20 shrink-0 items-center justify-center bg-sun">
        <TicketPercent className="size-8 text-ink" aria-hidden />
      </div>
      <div className="flex min-w-0 flex-1 flex-col gap-3 p-5">
        <div>
          <h3 className="text-[17px] font-semibold">{promo.title}</h3>
          <p className="text-[14px] text-muted">{promo.detail}</p>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <code className="rounded-[8px] bg-card px-3 py-1.5 text-[15px] font-semibold tracking-wide">{promo.code}</code>
          <Button variant={copied ? 'leaf' : 'outline'} size="sm" onClick={copy} icon={copied ? <Check className="size-4" aria-hidden /> : <Copy className="size-4" aria-hidden />}>
            {copied ? 'Đã chép' : 'Sao chép'}
          </Button>
        </div>
      </div>
    </article>
  )
}

export function OffersPage() {
  useDocumentTitle('Ưu đãi & Mã giảm giá')
  return (
    <>
      <PageHeader title="Ưu đãi & Mã giảm giá" body="Tổng hợp mã giảm cơm trưa, miễn phí giao hàng TP.HCM và Flash Deal cập nhật theo từng khung giờ tại Phúc Lộc Thọ." />
      <section className="container-page pt-14" aria-labelledby="codes">
        <SectionHeading title={<span id="codes">Mã ưu đãi đang mở</span>} body="Áp dụng tối đa 1 mã cho mỗi đơn hàng. Hệ thống kiểm tra tự động ngay tại bước thanh toán." />
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {PROMO_CODES.map((p) => (
            <CouponCard key={p.code} promo={p} />
          ))}
        </div>
      </section>
      <section className="container-page pt-20" aria-label="Chương trình nổi bật tuần này">
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="grid gap-6">
            <PromoFresh />
            <PromoChicken />
          </div>
          <PromoRibs className="h-full" />
        </div>
      </section>
      <section className="container-page pt-20 pb-24" aria-labelledby="flash">
        <SectionHeading title={<span id="flash">Flash Deal khung giờ vàng</span>} body="Giá hiển thị trên thẻ đã trừ mức giảm trực tiếp, chỉ cần chọn số lượng và thêm vào giỏ." />
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FLASH_DEALS.map((d, i) => (
            <Reveal key={d.slug} delay={(i % 3) * 0.05}>
              <DealCard deal={d} index={i} featured />
            </Reveal>
          ))}
        </div>
      </section>
    </>
  )
}

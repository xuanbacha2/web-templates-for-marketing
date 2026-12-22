import { ArrowLeft, CalendarCheck, Check, ShieldCheck } from 'lucide-react'
import { motion } from 'motion/react'
import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router'

import { BikeImage } from '../components/art/Media'
import { Button, ButtonLink } from '../components/Button'
import { Check as CheckBox } from '../components/Field'
import { BikeCard, GarageButton } from '../components/ProductCards'
import { Badge, Card, Segmented, SpecTile, SwatchPicker } from '../components/Primitives'
import { useToast } from '../components/Toast'
import { BIKES, PAINTS, SITE, findBike } from '../data'
import { cx } from '../lib/cx'
import { money, moneyMillions, monthly } from '../lib/format'
import { SPEC_ICONS } from '../lib/specIcons'
import { useStore } from '../lib/store'
import { useDocumentTitle } from '../lib/useDocumentTitle'
import { BIKE_DEPOSIT } from '../shared/pricing'
import { NotFound } from './NotFound'

const APR = 9.5
const DOWN_PCTS = ['20', '30', '40', '50'] as const
const TERMS = ['12', '24', '36', '48'] as const

export function ModelDetail() {
  const { slug = '' } = useParams()
  const bike = findBike(slug)
  if (!bike) return <NotFound />
  return <Configurator key={bike.slug} slug={bike.slug} />
}

function Configurator({ slug }: { slug: string }) {
  const bike = findBike(slug)!
  useDocumentTitle(bike.name)
  const { add, setCartOpen } = useStore()
  const toast = useToast()
  const navigate = useNavigate()
  const [paintId, setPaintId] = useState(bike.defaultPaint)
  const [packs, setPacks] = useState<string[]>([])
  const [downPct, setDownPct] = useState<(typeof DOWN_PCTS)[number]>('30')
  const [term, setTerm] = useState<(typeof TERMS)[number]>('36')

  const paint = PAINTS[paintId]
  const packTotal = packs.reduce((s, id) => s + (bike.packs.find((p) => p.id === id)?.price ?? 0), 0)
  const total = bike.price + paint.price + packTotal
  const deposit = Math.round((total * Number(downPct)) / 100)
  const loanPrincipal = total - deposit
  const perMonthRaw = monthly(loanPrincipal, APR, Number(term))
  const perMonthRounded = Math.round(perMonthRaw / 100_000) * 100_000

  function addToCart(goCheckout: boolean) {
    add({ kind: 'bike', slug: bike.slug, paint: paintId, packs })
    if (goCheckout) navigate('/checkout')
    else {
      toast(`Đã thêm ${bike.name} màu ${paint.name} vào giỏ hàng`)
      setCartOpen(true)
    }
  }

  return (
    <>
      <div className="container-page">
        <Link to="/models" className="inline-flex min-h-10 items-center gap-1.5 text-[15px] text-muted hover:text-ink">
          <ArrowLeft className="size-4" aria-hidden /> Tất cả dòng xe
        </Link>
      </div>

      <section className="container-page grid grid-cols-[minmax(0,1fr)] gap-[6px] overflow-x-clip pt-2 lg:grid-cols-[1.55fr_1fr]" aria-labelledby="bike-title">
        <div className="relative flex min-h-[340px] flex-col rounded-[var(--radius-lg)] lg:min-h-[560px]">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="text-[15px] text-muted">{bike.category}</p>
              <h1 id="bike-title" className="font-display text-[clamp(2rem,1.25rem+2.3vw,3.4rem)] leading-[1.06]">
                <span className="text-red">{SITE.brand}</span> {bike.name.replace(/^Honda\s+/, '')}
              </h1>
              <p className="mt-2 max-w-xl text-[16px] font-light text-ink-2">{bike.tagline}</p>
            </div>
            <div className="flex items-center gap-2">
              {bike.badge && <Badge tone={bike.a2 ? 'success' : 'red'}>{bike.badge}</Badge>}
              <GarageButton slug={bike.slug} paint={paintId} />
            </div>
          </div>
          <div className="relative my-auto pt-6">
            <svg viewBox="0 0 1000 200" aria-hidden className="absolute bottom-[-6%] left-1/2 w-[110%] -translate-x-1/2">
              <ellipse cx="500" cy="100" rx="460" ry="60" fill="none" stroke="#d4d4d4" strokeWidth="1.5" />
            </svg>
            <motion.div key={paintId} initial={{ opacity: 0.6 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }}>
              <BikeImage bike={bike} paint={paint.id} decorative={false} className="relative w-full" />
            </motion.div>
          </div>
        </div>

        <Card as="aside" className="flex flex-col gap-6 p-6 md:p-8" aria-label="Cấu hình xe và tính trả góp">
          <div>
            <p className="text-[15px] text-muted">Giá đề xuất theo cấu hình</p>
            <p className="mt-1 text-[36px] leading-none font-semibold tracking-tight tabular sm:text-[40px]" aria-live="polite">
              {money(total)}
            </p>
            <div className="mt-3 rounded-[var(--radius-sm)] bg-canvas p-3.5 text-[14px] leading-relaxed text-ink-2">
              <p>
                Trả góp ước tính:{' '}
                <strong className="font-semibold text-ink tabular">
                  ~{moneyMillions(perMonthRaw)}/tháng
                </strong>{' '}
                <span className="text-muted tabular">({money(perMonthRounded)})</span>
              </p>
              <p className="mt-1 text-muted">
                Trả trước {downPct}% ({money(deposit)}) · Vay {money(loanPrincipal)} trong {term} tháng · Lãi suất tham khảo ~{APR.toLocaleString('vi-VN')}%/năm.
              </p>
            </div>
          </div>

          <fieldset>
            <legend className="mb-3 flex w-full justify-between text-[16px] font-medium">
              Màu sơn <span className="font-normal text-muted">{paint.name}{paint.price ? `, +${money(paint.price)}` : ' (tiêu chuẩn)'}</span>
            </legend>
            <SwatchPicker paints={bike.paints.map((p) => PAINTS[p])} value={paintId} onChange={setPaintId} label={`Màu sơn ${bike.name}`} />
          </fieldset>

          <fieldset>
            <legend className="mb-1 text-[16px] font-medium">Gói phụ kiện chính hãng</legend>
            <div className="flex flex-col">
              {bike.packs.map((p) => (
                <CheckBox
                  key={p.id}
                  checked={packs.includes(p.id)}
                  onChange={(e) => setPacks((list) => (e.target.checked ? [...list, p.id] : list.filter((x) => x !== p.id)))}
                  label={
                    <span className="flex w-full justify-between gap-3">
                      <span>{p.name}</span>
                      <span className="tabular">+{money(p.price)}</span>
                    </span>
                  }
                  hint={p.detail}
                  className="[&>span]:flex-1"
                />
              ))}
            </div>
          </fieldset>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <p className="mb-2.5 text-[15px] font-medium">Trả trước (% giá xe)</p>
              <Segmented
                label="Tỷ lệ trả trước"
                options={DOWN_PCTS.map((p) => ({ value: p, label: `${p}%` }))}
                value={downPct}
                onChange={setDownPct}
              />
            </div>
            <div>
              <p className="mb-2.5 text-[15px] font-medium">Kỳ hạn vay (tháng)</p>
              <Segmented
                label="Kỳ hạn vay ngân hàng"
                options={TERMS.map((t) => ({ value: t, label: `${t}T` }))}
                value={term}
                onChange={setTerm}
              />
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <Button size="lg" onClick={() => addToCart(true)}>
              Đặt cọc giữ xe · {money(BIKE_DEPOSIT)}
            </Button>
            <div className="grid grid-cols-2 gap-2">
              <Button variant="outline" onClick={() => addToCart(false)}>
                Thêm vào giỏ
              </Button>
              <ButtonLink variant="ghost" to={`/test-ride?bike=${bike.slug}`} icon={<CalendarCheck className="size-4" aria-hidden />}>
                Lái thử
              </ButtonLink>
            </div>
            <p className="mt-2 flex items-start gap-2 text-sm text-muted">
              <ShieldCheck className="mt-0.5 size-4 shrink-0" aria-hidden /> Hoàn 100% tiền cọc nếu thay đổi kế hoạch. Thanh toán phần còn lại và làm biển số khi nhận xe tại Honda DreamWing.
            </p>
          </div>
        </Card>
      </section>

      <section className="container-page mt-[6px]" aria-label="Thông số nổi bật">
        <ul className="grid grid-cols-2 gap-[6px] sm:grid-cols-3 lg:grid-cols-6">
          {bike.specs.map((s) => (
            <li key={s.label}>
              <SpecTile icon={SPEC_ICONS[s.icon]} value={s.value} label={s.label} className="h-full min-h-[120px]" />
            </li>
          ))}
        </ul>
      </section>

      <section className="container-page mt-16 grid gap-10 lg:grid-cols-[1fr_1.2fr]" aria-labelledby="about-title">
        <div>
          <h2 id="about-title" className="font-display text-[clamp(1.85rem,1.35rem+1.6vw,2.75rem)]">
            Chi tiết {bike.name}
          </h2>
          <p className="mt-4 text-lg text-ink-2">{bike.description}</p>
          <ul className="mt-8 flex flex-col gap-4">
            {bike.highlights.map((h) => (
              <li key={h.title} className="flex gap-3">
                <span className="round mt-0.5 inline-flex size-7 shrink-0 items-center justify-center rounded-full bg-ink text-white">
                  <Check className="size-4" aria-hidden />
                </span>
                <span>
                  <span className="block text-[17px] font-medium">{h.title}</span>
                  <span className="text-muted">{h.body}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
        <Card className="p-6 md:p-8">
          <h2 className="mb-2 text-xl font-semibold tracking-tight">Thông số kỹ thuật</h2>
          <dl className="divide-y divide-line">
            {bike.extended.map((row) => (
              <div key={row.label} className="flex justify-between gap-6 py-3.5">
                <dt className="text-muted">{row.label}</dt>
                <dd className="text-right">{row.value}</dd>
              </div>
            ))}
          </dl>
        </Card>
      </section>

      <section className="container-page mt-16" aria-labelledby="more-title">
        <h2 id="more-title" className="font-display mb-6 text-[clamp(1.75rem,1.3rem+1.2vw,2.5rem)]">
          Các mẫu xe cùng tầm quan tâm
        </h2>
        <ul className={cx('grid gap-[6px] md:grid-cols-3')}>
          {BIKES.filter((b) => b.slug !== bike.slug)
            .sort((a, b) => Number(b.category === bike.category) - Number(a.category === bike.category))
            .slice(0, 3)
            .map((b) => (
              <li key={b.slug}>
                <BikeCard bike={b} />
              </li>
            ))}
        </ul>
      </section>
    </>
  )
}

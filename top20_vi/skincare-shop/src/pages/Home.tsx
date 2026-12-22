import { ArrowRight, ShoppingCart, Sparkles } from 'lucide-react'
import { motion } from 'motion/react'
import { Link } from 'react-router'

import { Avatar, AvatarStack, HeroArt, Photo, SerumStill } from '../components/Art'
import { Nav } from '../components/Nav'
import { ProductArt } from '../components/ProductArt'
import { ProductCard, ProductCardCompact } from '../components/ProductCard'
import { ActionPill, ButtonLink, Card, Container, SectionHeading, Stars } from '../components/ui'
import { brand, bySlug, concerns, hero, PHOTOS, products, promises, routineSteps, testimonials } from '../content'
import { useStore } from '../lib/store'
import { useTitle } from '../lib/title'

const ease = [0.22, 1, 0.36, 1] as const
const rise = (delay: number) => ({ initial: { opacity: 0, y: 24 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.8, delay, ease } })

export function Home() {
  useTitle()
  return (
    <>
      <Hero />
      <Concerns />
      <Bestsellers />
      <Routine />
      <Promises />
      <Testimonials />
    </>
  )
}

function Hero() {
  const { add } = useStore()
  const featured = bySlug(hero.featured)!
  const cards = hero.cards.map((s) => bySlug(s)!)
  return (
    <div className="px-3 pt-3 sm:px-6 sm:pt-4">
      <div className="mx-auto mb-2.5 flex max-w-[1520px] flex-wrap items-center justify-between gap-2 px-3 text-[12px] text-muted">
        <p className="font-medium text-ink-2">{brand.conceptNote}</p>
        <p className="hidden sm:block">Miễn phí vận chuyển đơn từ 300.000đ · Mã ưu đãi: COCOON10 · THUANCHAY</p>
      </div>
      <section aria-labelledby="hero-title" className="hero-wall on-dark relative mx-auto flex max-w-[1520px] max-lg:wall-calm flex-col overflow-hidden rounded-[32px] p-5 shadow-hero sm:rounded-hero sm:p-8 lg:h-[calc(100svh-72px)] lg:max-h-[940px] lg:min-h-[780px] lg:p-10 xl:px-12">
        <Nav tone="overlay" />

        {PHOTOS.hero ? (
          <motion.div initial={{ opacity: 0, scale: 1.03 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.4, ease }} className="relative order-2 -mx-1 mt-6 h-[440px] overflow-hidden rounded-[26px] sm:h-[520px] lg:absolute lg:inset-0 lg:mx-0 lg:mt-0 lg:h-auto lg:rounded-none">
            <Photo src={PHOTOS.hero} eager position="62% center" className="max-lg:object-[72%_center]" />
            <div aria-hidden className="absolute inset-0 hidden bg-[linear-gradient(90deg,rgb(58_48_42/0.54)_0%,rgb(58_48_42/0.36)_30%,rgb(58_48_42/0)_46%,rgb(58_48_42/0)_70%,rgb(58_48_42/0.44)_84%,rgb(58_48_42/0.58)_100%)] lg:block" />
          </motion.div>
        ) : (
          <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.2, ease }} className="relative order-2 mx-auto -mb-5 mt-2 h-[440px] w-full max-w-[420px] sm:h-[520px] lg:absolute lg:bottom-0 lg:left-[56%] lg:mb-0 lg:h-[88%] lg:w-[36%] lg:max-w-none lg:-translate-x-1/2 xl:left-[49%] xl:h-[92%] xl:w-[44%]">
            <HeroArt className="h-full w-full" />
          </motion.div>
        )}

        <div className="relative z-10 order-1 mt-10 max-w-[560px] lg:mt-[64px] lg:max-w-[420px] xl:max-w-[560px]">
          <motion.p {...rise(0.05)} className="mb-3 inline-flex rounded-pill bg-white/15 px-3.5 py-1 text-[13px] font-medium text-white backdrop-blur-md">
            Cocoon Vietnam · 100% Thuần Chay · Leaping Bunny
          </motion.p>
          <motion.h1 id="hero-title" {...rise(0.1)} className="text-balance text-[48px] font-semibold leading-[1.06] tracking-[-0.03em] text-white sm:text-[66px] lg:text-[60px] xl:text-[78px]">
            {hero.title[0]}
            <br />
            {hero.title[1]}
          </motion.h1>
          <motion.p {...rise(0.22)} className="mt-5 max-w-[440px] text-pretty text-[16px] leading-[1.55] text-white/95 lg:max-w-[350px] xl:max-w-[410px] min-[1400px]:max-w-[440px]">
            {hero.body}
          </motion.p>
          <motion.div {...rise(0.32)} className="mt-7 flex flex-wrap gap-3 lg:hidden">
            <ButtonLink to="/shop" variant="light">
              Xem sản phẩm
            </ButtonLink>
            <ButtonLink to="/quiz" variant="secondary" className="border-white/40 bg-white/15 text-white hover:border-white">
              Trắc nghiệm da
            </ButtonLink>
          </motion.div>
        </div>

        {/* Cột phải: cộng đồng + sản phẩm tiêu điểm */}
        <motion.div {...rise(0.4)} className="relative z-10 order-3 mt-8 flex flex-wrap items-end justify-between gap-6 lg:absolute lg:right-10 lg:top-[114px] lg:mt-0 lg:w-[220px] lg:flex-col lg:items-start xl:right-12">
          <div className="flex flex-col items-center lg:ml-4 lg:max-xl:hidden">
            <AvatarStack size={54} />
            <p className="mt-2 text-[32px] font-semibold tracking-[-0.03em] text-white tabular-nums">{hero.community.value}</p>
            <p className="sr-only">{hero.community.label}</p>
          </div>
          <div className="lg:mt-8">
            <p className="max-w-[210px] text-[16px] leading-[1.4] text-white lg:max-xl:-mx-3 lg:max-xl:rounded-field lg:max-xl:bg-[rgb(58_48_42/0.55)] lg:max-xl:px-3 lg:max-xl:py-2 lg:max-xl:backdrop-blur-md">{featured.name}</p>
            <ActionPill icon={<ShoppingCart aria-hidden />} className="mt-4" onClick={() => add(featured)} aria-label={`Thêm vào giỏ, ${featured.name}`}>
              Thêm vào giỏ
            </ActionPill>
          </div>
        </motion.div>

        {/* Thẻ sản phẩm nổi cuối khung Hero */}
        <div className="relative z-10 order-4 -mx-5 mt-8 flex snap-x gap-4 overflow-x-auto px-5 pb-2 scrollbar-none sm:-mx-8 sm:px-8 lg:pointer-events-none lg:absolute lg:inset-x-10 lg:bottom-10 lg:mx-0 lg:mt-0 lg:justify-between lg:overflow-visible lg:px-0 lg:pb-0 xl:inset-x-12">
          <div className="flex gap-4 lg:pointer-events-auto">
            {cards.slice(0, 2).map((p, i) => (
              <motion.div key={p.slug} {...rise(0.5 + i * 0.08)} className="w-[192px] shrink-0 snap-start">
                <ProductCardCompact product={p} className="h-[296px]" />
              </motion.div>
            ))}
          </div>
          <motion.div {...rise(0.66)} className="w-[192px] shrink-0 snap-start lg:pointer-events-auto">
            <ProductCardCompact product={cards[2]} className="h-[296px]" />
          </motion.div>
        </div>
      </section>
    </div>
  )
}

function Concerns() {
  return (
    <Container className="mt-20">
      <SectionHeading eyebrow="Chọn theo nhu cầu" title="Bắt đầu từ điều làn da và mái tóc đang cần" />
      <ul className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {concerns.map((c, i) => {
          const sample = products.find((p) => p.concerns[0] === c) ?? products[i]
          return (
            <li key={c}>
              <Link to={`/shop?concern=${encodeURIComponent(c)}`} className="group flex h-full flex-col rounded-card bg-surface p-4 shadow-card transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-float">
                <div className="h-32 rounded-[20px] bg-surface-2 p-2">
                  <ProductArt product={sample} className="transition-transform duration-500 group-hover:scale-105" />
                </div>
                <span className="mt-4 flex items-center justify-between gap-2 text-[16px] font-medium">
                  {c}
                  <ArrowRight className="size-4 shrink-0 transition-transform group-hover:translate-x-1" aria-hidden />
                </span>
                <span className="text-[13px] text-muted">{products.filter((p) => p.concerns.includes(c)).length} sản phẩm</span>
              </Link>
            </li>
          )
        })}
      </ul>
    </Container>
  )
}

function Bestsellers() {
  const list = [...products].sort((a, b) => b.reviews - a.reviews).slice(0, 4)
  return (
    <Container className="mt-24">
      <SectionHeading
        eyebrow="Được mua lại nhiều nhất"
        title="Những lọ thuần chay dùng hết nhanh nhất"
        action={
          <ButtonLink to="/shop" variant="secondary">
            Xem tất cả {products.length} sản phẩm <ArrowRight aria-hidden />
          </ButtonLink>
        }
      />
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {list.map((p) => (
          <ProductCard key={p.slug} product={p} />
        ))}
      </div>
    </Container>
  )
}

function Routine() {
  return (
    <Container className="mt-24">
      <div className="grid gap-4 lg:grid-cols-[1.1fr_1fr]">
        <Card className="p-8 sm:p-12">
          <SectionHeading eyebrow="Chu trình Cocoon" title="Gọn 3 bước ngày bận, đủ 5 bước cuối tuần" />
          <ol className="mt-8 space-y-1">
            {routineSteps.map((s) => (
              <li key={s.step} className="flex gap-5 rounded-field py-3">
                <span className="round grid size-10 shrink-0 place-items-center rounded-full bg-surface-2 font-semibold tabular-nums">{s.step}</span>
                <div>
                  <p className="font-medium">{s.name}</p>
                  <p className="text-[15px] text-muted">{s.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </Card>
        <div className="wall-calm on-dark relative flex min-h-[460px] flex-col justify-between overflow-hidden rounded-card p-8 text-white shadow-card sm:p-12">
          <div className="relative z-10 max-w-[330px]">
            <p className="flex items-center gap-2 text-[14px] font-medium">
              <Sparkles className="size-4" aria-hidden /> Trắc nghiệm chọn chu trình
            </p>
            <h2 className="mt-3 text-balance text-[34px] font-semibold leading-[1.08] tracking-[-0.03em] sm:text-[42px]">Chưa biết bắt đầu từ sản phẩm nào?</h2>
            <p className="mt-4 text-pretty text-[16px] leading-relaxed text-white/90">Chọn đúng loại da và nhu cầu qua 4 câu hỏi ngắn để nhận lịch dưỡng sáng – tối từ sản phẩm Cocoon kèm tổng giá VNĐ.</p>
          </div>
          <div className="absolute bottom-6 right-2 hidden h-[64%] w-[44%] md:block">
            <SerumStill className="h-full w-full" />
          </div>
          <ButtonLink to="/quiz" variant="light" size="lg" className="relative z-10 mt-10 self-start">
            Bắt đầu trắc nghiệm <ArrowRight aria-hidden />
          </ButtonLink>
        </div>
      </div>
    </Container>
  )
}

function Promises() {
  return (
    <Container className="mt-24">
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {promises.map((p, i) => (
          <li key={p.title} className="rounded-card border border-line-strong/60 p-6">
            <span className="text-[13px] font-medium tabular-nums text-muted">0{i + 1}</span>
            <h3 className="mt-6 text-[19px] font-medium tracking-[-0.02em]">{p.title}</h3>
            <p className="mt-2 text-[15px] leading-relaxed text-muted">{p.body}</p>
          </li>
        ))}
      </ul>
    </Container>
  )
}

function Testimonials() {
  return (
    <Container className="mt-24">
      <SectionHeading eyebrow="4.9 / 5 sao từ hơn 39.000 lượt đánh giá" title="Cảm nhận thật dưới khí hậu nóng ẩm Việt Nam" />
      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {testimonials.map((t) => (
          <Card as="article" key={t.name} className="flex flex-col p-8">
            <Stars value={5} size={16} />
            <blockquote className="mt-5 flex-1 text-pretty text-[18px] leading-relaxed tracking-[-0.01em]">“{t.quote}”</blockquote>
            <div className="mt-8 flex items-center gap-3">
              <Avatar index={t.avatar} size={44} ring={false} />
              <div>
                <p className="font-medium">{t.name}</p>
                <p className="text-[13px] text-muted">{t.detail}</p>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </Container>
  )
}

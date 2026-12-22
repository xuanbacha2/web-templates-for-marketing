import { ArrowRight, MapPin } from 'lucide-react'
import { motion } from 'motion/react'
import { useEffect, useState } from 'react'

import { ButtonLink } from '../components/Button'
import { BurgerStack } from '../components/BurgerStack'
import { MenuCard, ReviewStack } from '../components/Cards'
import { Img, LinkArrow, Marquee, PhotoCard, SectionHeading, Ticker, WavyRibbon } from '../components/Display'
import { Cloud, GroundLine, SquiggleArrow } from '../components/Doodles'
import { ItemDialog } from '../components/ItemDialog'
import { useToast } from '../components/Overlay'
import { HOME, IMAGES, MENU, REVIEWS, SITE, TICKER, type MenuItem } from '../data'
import { useDocumentTitle, useReducedMotion } from '../lib/hooks'
import { useStore } from '../lib/store'
import type { Build } from '../shared/pricing'

function Hero() {
  let offset = 0
  return (
    <section className="on-red relative bg-ketchup text-cream [overflow-x:clip]">
      <div className="relative mx-auto flex max-w-[1440px] flex-col items-center px-4 pt-[clamp(112px,min(10.5vw,14vh),160px)] text-center">
        <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="display text-[clamp(22px,min(2.8vw,3.8vh),42px)]">
          {SITE.heroKicker}
        </motion.p>
        <h1 className="display mt-[0.16em] flex flex-col items-center gap-[0.06em] text-[clamp(52px,min(10.8vw,14.2vh),156px)] leading-[0.96]" aria-label={SITE.name}>
          {SITE.heroLines.map((line) => (
            <span key={line} className="block whitespace-nowrap">
              {line.split('').map((l, i) => {
                const idx = offset++
                return (
                  <motion.span
                    key={`${line}-${i}`}
                    aria-hidden
                    className="inline-block"
                    initial={{ opacity: 0, y: 50, rotate: idx % 2 ? 5 : -5 }}
                    animate={{ opacity: 1, y: 0, rotate: 0 }}
                    transition={{ type: 'spring', stiffness: 380, damping: 18, delay: 0.06 + idx * 0.035 }}
                  >
                    {l === ' ' ? '\u00A0' : l}
                  </motion.span>
                )
              })}
            </span>
          ))}
        </h1>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5, duration: 0.5 }} className="display mt-[clamp(14px,min(1.8vw,2.6vh),26px)] max-w-[780px] text-[clamp(18px,min(2.1vw,3vh),30px)]">
          {SITE.heroLine}
        </motion.p>

        <div className="relative z-[1] mt-[clamp(16px,min(2vw,2.6vh),34px)] -mb-[calc(min(94vw,clamp(340px,min(52vw,80vh),760px))*0.085)] w-[min(94vw,clamp(340px,min(52vw,80vh),760px))] [container-type:inline-size]">
          <GroundLine className="absolute bottom-[5%] left-[-38%] w-[48%] text-ink" />
          <GroundLine className="absolute right-[-38%] bottom-[5%] w-[48%] -scale-x-100 text-ink" />
          <Cloud className="absolute top-[30%] left-[-30%] w-[17%] animate-drift text-ink" />
          <Cloud className="absolute top-[12%] right-[-26%] w-[14%] animate-drift text-ink [animation-delay:-4s]" />
          <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35, duration: 0.7, ease: [0.22, 1, 0.36, 1] }} className="relative">
            <img src={IMAGES.storefront} alt="Minh họa mặt tiền quán Bếp Nướng Sài Gòn với biểu tượng burger trên mái" className="relative w-full" width={1536} height={1024} fetchPriority="high" />
            {/* Tên thương hiệu in trên bảng hiệu mái quán. */}
            <span aria-hidden className="display absolute top-[30.4%] left-[53.6%] -translate-x-1/2 -translate-y-1/2 rotate-[10.2deg] whitespace-nowrap text-[6.8cqw] leading-none text-ink">
              {SITE.shortName}
            </span>
          </motion.div>
        </div>
      </div>
      <div className="scallop absolute inset-x-0 top-[calc(100%-1px)]" aria-hidden />
      <div className="absolute inset-x-0 bottom-0 z-[2] flex translate-y-1/2 justify-center">
        <ButtonLink to="/locations" size="lg" className="border-2 border-ketchup px-7 text-[22px] shadow-[0_6px_0_rgb(0_0_0/0.18)]" icon={<MapPin aria-hidden />}>
          Tìm chi nhánh gần bạn
        </ButtonLink>
      </div>
    </section>
  )
}

function Crave() {
  return (
    <section aria-label="Khẩu hiệu Bếp Nướng Sài Gòn" className="pt-[clamp(80px,9vw,120px)]">
      <Marquee className="text-ink">
        {SITE.marquee.split('. ').map((t, i) => (
          <span key={i} className="display pr-[0.35em] text-[clamp(46px,6.4vw,96px)] whitespace-nowrap">
            {t.replace(/\.$/, '')}.
          </span>
        ))}
      </Marquee>
    </section>
  )
}

function PhotoStrip() {
  return (
    <section className="container-page mt-10 grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-5">
      {HOME.photoStrip.map((p, i) => (
        <PhotoCard key={p.image} image={p.image} alt={p.alt} tilt={[-1.5, 1, -1][i]} className="aspect-[4/5]" />
      ))}
      <div className="on-red flex aspect-[4/5] flex-col justify-between gap-4 rounded-[var(--radius-lg)] bg-ketchup p-6 text-cream">
        <p className="display text-[clamp(28px,2.8vw,42px)]">{HOME.stripCard.title}</p>
        <div className="flex flex-col gap-4">
          <p className="text-[15px] leading-snug text-on-red-muted">{HOME.stripCard.body}</p>
          <ButtonLink to="/rewards" variant="ink" size="sm" iconRight={<SquiggleArrow className="!w-8" />}>
            {HOME.stripCard.cta}
          </ButtonLink>
        </div>
      </div>
    </section>
  )
}

function Adventure() {
  return (
    <section className="container-page mt-24">
      <div className="on-red relative bg-ketchup text-cream" style={{ borderRadius: 'var(--radius-xl) var(--radius-xl) 0 0' }}>
        <div className="doodles absolute inset-0" aria-hidden />
        <div className="relative flex flex-col items-center gap-5 px-6 py-20 text-center sm:py-24">
          <h2 className="display max-w-[820px] text-[clamp(40px,6.2vw,92px)]">{HOME.adventure.title}</h2>
          <p className="display max-w-[580px] text-[clamp(17px,1.7vw,22px)]">{HOME.adventure.body}</p>
          <ButtonLink to="/menu" variant="ink" size="md" className="mt-2" iconRight={<SquiggleArrow className="!w-9" />}>
            {HOME.adventure.cta}
          </ButtonLink>
        </div>
      </div>
      <div className="zigzag" aria-hidden />
    </section>
  )
}

function TopPicks() {
  const { addItem } = useStore()
  const toast = useToast()
  const [open, setOpen] = useState<MenuItem | null>(null)
  const picks = MENU.filter((m) => m.tags.includes('best') || m.tags.includes('new')).slice(0, 4)
  return (
    <section className="container-page mt-28">
      <div className="mb-10 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
        <SectionHeading align="left" kicker="Vừa rời chảo gang" title="Món bán chạy hôm nay" />
        <LinkArrow to="/menu">Xem trọn thực đơn</LinkArrow>
      </div>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {picks.map((m) => (
          <MenuCard
            key={m.id}
            item={m}
            onOpen={() => setOpen(m)}
            onQuickAdd={() => {
              addItem(m.id)
              toast(`Đã thêm ${m.name} vào giỏ`)
            }}
          />
        ))}
      </div>
      <ItemDialog item={open} onClose={() => setOpen(null)} />
    </section>
  )
}

function NewInTown() {
  return (
    <section className="relative mt-28 overflow-hidden py-10" aria-label={HOME.ribbon}>
      <WavyRibbon text={HOME.ribbon} className="absolute top-1/2 left-0 h-[clamp(130px,16vw,220px)] -translate-y-1/2" />
      <div className="relative mx-auto flex h-[clamp(420px,46vw,620px)] w-[min(92vw,560px)] items-center justify-center">
        <motion.div whileHover={{ rotate: -2, scale: 1.03 }} className="absolute top-0 left-[4%] w-[46%] -rotate-6">
          <Img src="handBurger" alt="Tay cầm burger bò phô mai chảy vừa cắn dở" className="w-full drop-shadow-[0_20px_20px_rgb(0_0_0/0.25)]" />
        </motion.div>
        <motion.div whileHover={{ rotate: 2, scale: 1.04 }} className="absolute top-[22%] left-[32%] z-[2] w-[38%] overflow-hidden rounded-[48%_52%_44%_56%/58%_46%_54%_42%] border-4 border-cream shadow-[var(--shadow-card)]">
          <Img src="photoShake" alt="Ly kem sữa lắc vani bên cạnh phần burger tại quán" className="aspect-square w-full object-cover" />
        </motion.div>
        <motion.div whileHover={{ rotate: 3, scale: 1.03 }} className="absolute right-[2%] bottom-0 w-[42%] rotate-6">
          <Img src="handChicken" alt="Tay cầm miếng gà giòn áo xốt ớt rim bóng bẩy" className="w-full drop-shadow-[0_20px_20px_rgb(0_0_0/0.25)]" />
        </motion.div>
      </div>
    </section>
  )
}

const DEMO_BUILDS: Build[] = [
  { bun: 'brioche', protein: 'beef', patties: 2, cheese: 'cheddar', toppings: ['lettuce', 'tomato', 'pickles'], sauce: 'ot-xanh' },
  { bun: 'potato', protein: 'beef', patties: 3, cheese: 'american', toppings: ['bacon', 'rings'], sauce: 'tieu-den' },
  { bun: 'brioche', protein: 'chicken', patties: 1, cheese: 'pepper-jack', toppings: ['lettuce', 'jalapeno', 'pickles'], sauce: 'ot-rim' },
  { bun: 'seeded', protein: 'plant', patties: 2, cheese: 'no-cheese', toppings: ['lettuce', 'tomato', 'onion', 'egg'], sauce: 'trung-muoi' },
]

function BuilderTeaser() {
  const reduced = useReducedMotion()
  const [i, setI] = useState(0)
  useEffect(() => {
    if (reduced) return
    const t = window.setInterval(() => setI((n) => (n + 1) % DEMO_BUILDS.length), 2600)
    return () => window.clearInterval(t)
  }, [reduced])
  return (
    <section className="container-page mt-20">
      <div className="on-ink grid items-center gap-10 overflow-hidden rounded-[var(--radius-xl)] bg-ink px-6 py-14 text-cream sm:px-12 lg:grid-cols-2 lg:px-16">
        <div className="flex flex-col items-start gap-5">
          <p className="condensed text-[18px] text-mustard">Tự phối Burger</p>
          <h2 className="display text-[clamp(38px,5.2vw,74px)]">{HOME.builderTeaser.title}</h2>
          <p className="max-w-[460px] text-[17px] leading-relaxed text-on-ink-muted">{HOME.builderTeaser.body}</p>
          <ButtonLink to="/build" size="lg" iconRight={<ArrowRight aria-hidden />}>
            {HOME.builderTeaser.cta}
          </ButtonLink>
        </div>
        <div className="flex h-[360px] items-end justify-center sm:h-[420px]">
          <BurgerStack build={DEMO_BUILDS[i]} label="Minh họa các công thức burger tự phối luân phiên" className="max-w-[340px]" />
        </div>
      </div>
    </section>
  )
}

function Reviews() {
  return (
    <section className="container-page mt-28 flex flex-col items-center gap-12 [overflow-x:clip]">
      <SectionHeading title={HOME.reviewsTitle} />
      <ReviewStack reviews={REVIEWS} />
    </section>
  )
}

function FuelUp() {
  return (
    <section className="relative mt-20 overflow-hidden pt-16 pb-8">
      <Cloud className="absolute top-6 left-[8%] w-[clamp(80px,9vw,130px)] animate-drift text-ink" />
      <Cloud className="absolute top-20 right-[6%] w-[clamp(90px,11vw,160px)] animate-drift text-ink [animation-delay:-3s]" />
      <div className="container-page relative flex flex-col items-center gap-5 text-center">
        <p className="display text-[clamp(18px,1.8vw,24px)]">{HOME.fuel.kicker}</p>
        <h2 className="display text-[clamp(44px,6.8vw,104px)]">{HOME.fuel.title}</h2>
        <p className="max-w-[520px] text-[17px] text-muted">{HOME.fuel.body}</p>
        <div className="mt-3 flex flex-wrap justify-center gap-3">
          <ButtonLink to="/rewards" size="lg">
            Mở ví tích điểm
          </ButtonLink>
          <ButtonLink to="/build" variant="outline" size="lg">
            Tự phối Burger
          </ButtonLink>
        </div>
      </div>
    </section>
  )
}

export function Home() {
  useDocumentTitle('')
  return (
    <>
      <Hero />
      <Crave />
      <PhotoStrip />
      <Adventure />
      <TopPicks />
      <NewInTown />
      <BuilderTeaser />
      <Reviews />
      <Ticker words={TICKER} className="mt-24" />
      <FuelUp />
    </>
  )
}

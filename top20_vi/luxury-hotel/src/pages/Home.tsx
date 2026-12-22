import { ChevronLeft, ChevronRight } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'

import { BookingBar } from '../components/BookingBar'
import { ArrowLink, IconButton } from '../components/Button'
import { ExperienceCard } from '../components/ExperienceCard'
import { Frame, FrameTitle } from '../components/Frame'
import { Nav, StickyNav } from '../components/Nav'
import { OfferCard } from '../components/OfferCard'
import { Photo } from '../components/Photo'
import { Quote } from '../components/Quote'
import { Reveal } from '../components/Reveal'
import { RoomCard } from '../components/RoomCard'
import { Container, Section, SectionHeading } from '../components/Section'
import { Segmented } from '../components/Segmented'
import { Stat } from '../components/Stat'
import { CONTACT, EXPERIENCES, HERO, INTRO, OFFERS, ROOMS, SPA, TESTIMONIALS, VENUES, type Season } from '../content'
import { useDocumentTitle } from '../lib/useDocumentTitle'

export function Home() {
  useDocumentTitle()
  return (
    <>
      <StickyNav />
      <Frame image="hero" expand position="50% 22%" zoom={1.2} origin="50% 40%">
        <Nav />
        <div className="flex flex-1 flex-col items-center px-4 pt-[58px] md:pt-[74px]">
          <p className="sr-only">{HERO.eyebrow}</p>
          <FrameTitle lines={HERO.titleLines} />
        </div>
        <BookingBar className="mx-3 mb-3 md:mx-[54px] md:mb-[43px]" />
      </Frame>
      <Intro />
      <Rooms />
      <Spa />
      <Dining />
      <Experiences />
      <Testimonials />
      <Offers />
      <Arrival />
    </>
  )
}

function Intro() {
  return (
    <Section labelledBy="intro-title">
      <div className="grid gap-12 md:grid-cols-[1.15fr_1fr] md:gap-20">
        <Reveal>
          <p className="caps mb-6 text-glacier-deep">{INTRO.eyebrow}</p>
          <h2 id="intro-title" className="font-display text-title font-normal text-balance md:text-[52px] md:leading-[1.1]">
            {INTRO.title}
          </h2>
        </Reveal>
        <Reveal delay={0.1} className="flex flex-col gap-5 text-[17px] leading-relaxed text-muted md:pt-12">
          {INTRO.body.map((p) => (
            <p key={p}>{p}</p>
          ))}
          <ArrowLink to="/contact" className="mt-3 self-start">
            Xem đường lên Tà Đùng
          </ArrowLink>
        </Reveal>
      </div>
      <div className="mt-16 grid grid-cols-2 gap-x-6 gap-y-10 md:mt-24 md:grid-cols-4 md:gap-10">
        {INTRO.stats.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.06}>
            <Stat value={s.value} label={s.label} />
          </Reveal>
        ))}
      </div>
    </Section>
  )
}

function Rooms() {
  return (
    <Section tone="surface" labelledBy="rooms-title">
      <SectionHeading
        id="rooms-title"
        eyebrow="Phòng & Bungalow"
        title="Mỗi khung cửa mở thẳng xuống lòng hồ"
        intro="Năm kiểu lưu trú nương theo dốc đồi Đắk Som, từ phòng gỗ ban công cho hai người đến villa ba phòng ngủ cho cả gia đình."
        action={<ArrowLink to="/rooms">Xem tất cả hạng phòng</ArrowLink>}
      />
      <div className="no-scrollbar -mx-5 mt-14 flex snap-x snap-mandatory gap-6 overflow-x-auto px-5 pb-2 md:mx-0 md:grid md:grid-cols-3 md:gap-8 md:overflow-visible md:px-0">
        {ROOMS.slice(0, 3).map((room, i) => (
          <Reveal key={room.slug} delay={i * 0.08} className="w-[82%] shrink-0 snap-start md:w-auto">
            <RoomCard room={room} />
          </Reveal>
        ))}
      </div>
    </Section>
  )
}

function Spa() {
  return (
    <Section labelledBy="spa-title">
      <div className="grid items-center gap-12 md:grid-cols-[1.2fr_1fr] md:gap-20">
        <Reveal className="relative">
          <Photo image="spa" ratio="5/4" className="rounded-[var(--radius-xs)]" />
          <div className="absolute -right-6 -bottom-12 hidden w-[34%] border-[6px] border-snow shadow-[var(--shadow-card)] md:block">
            <Photo image="sauna" ratio="3/4" />
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <SectionHeading id="spa-title" eyebrow="Hồ bơi & Thư giãn" title="Nước ấm giữa đồi gió Đắk Som" intro={SPA.intro} />
          <dl className="mt-10 grid grid-cols-2 gap-x-8 gap-y-6">
            {SPA.facilities.map((f) => (
              <div key={f.label} className="border-t border-line pt-4">
                <dt className="text-[15px] text-muted">{f.label}</dt>
                <dd className="mt-1 font-display text-[28px]">{f.value}</dd>
              </div>
            ))}
          </dl>
          <ArrowLink to="/spa" className="mt-10">
            Xem liệu trình & đặt lịch
          </ArrowLink>
        </Reveal>
      </div>
    </Section>
  )
}

function Dining() {
  return (
    <Section tone="dusk" labelledBy="dining-title">
      <SectionHeading id="dining-title" tone="light" eyebrow="Bếp & Cà phê" title="Gà nướng cơm lam và phin cà phê sáng" action={<ArrowLink to="/dining" tone="light">Đặt bàn dùng bữa</ArrowLink>} />
      <div className="mt-14 grid gap-12 md:grid-cols-2 md:gap-10">
        {VENUES.map((v, i) => (
          <Reveal key={v.id} delay={i * 0.1} className="group">
            <Photo image={v.image} ratio="3/2" zoom className="rounded-[var(--radius-xs)]" />
            <p className="caps mt-6 text-white/70">{v.kind}</p>
            <h3 className="mt-2 font-display text-[34px]">{v.name}</h3>
            <p className="mt-3 max-w-lg text-[16px] leading-relaxed text-white/75">{v.description}</p>
            <p className="mt-4 text-[15px] text-white/90">{v.hours}</p>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}

function Experiences() {
  const [season, setSeason] = useState<Season>(() => {
    const m = new Date().getMonth()
    return m >= 4 && m <= 9 ? 'summer' : 'winter'
  })
  const items = EXPERIENCES.filter((e) => e.season === season || e.season === 'all').slice(0, 3)
  return (
    <Section labelledBy="exp-title">
      <SectionHeading
        id="exp-title"
        eyebrow="Trải nghiệm"
        title="Chơi gì ở hồ Tà Đùng"
        action={
          <Segmented
            label="Mùa trải nghiệm"
            value={season}
            onChange={setSeason}
            options={[
              { value: 'winter', label: 'Mùa khô' },
              { value: 'summer', label: 'Mùa mưa' },
            ]}
          />
        }
      />
      <div className="mt-14 grid gap-10 md:grid-cols-3 md:gap-8">
        <AnimatePresence mode="popLayout" initial={false}>
          {items.map((item) => (
            <motion.div key={item.id} layout initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}>
              <ExperienceCard item={item} />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
      <ArrowLink to="/experiences" className="mt-12">
        Xem tất cả trải nghiệm
      </ArrowLink>
    </Section>
  )
}

function Testimonials() {
  const [i, setI] = useState(0)
  const t = TESTIMONIALS[i]
  const go = (d: number) => setI((i + d + TESTIMONIALS.length) % TESTIMONIALS.length)
  return (
    <section aria-label="Cảm nhận của khách đã lưu trú" className="relative overflow-hidden bg-glacier-soft py-20 md:py-28">
      <Container className="grid gap-10 md:grid-cols-[1fr_auto] md:items-end">
        <div className="min-h-[260px] max-w-4xl md:min-h-[240px]">
          <p className="caps mb-8 text-glacier-deep">Khách kể lại</p>
          <AnimatePresence mode="wait">
            <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.4 }}>
              <Quote {...t} />
            </motion.div>
          </AnimatePresence>
        </div>
        <div className="flex items-center gap-3">
          <IconButton aria-label="Đánh giá trước" onClick={() => go(-1)} className="border border-line-strong">
            <ChevronLeft className="size-5" strokeWidth={1.25} />
          </IconButton>
          <p className="w-12 text-center text-sm text-muted tabular-nums" aria-live="polite">
            {i + 1} / {TESTIMONIALS.length}
          </p>
          <IconButton aria-label="Đánh giá tiếp theo" onClick={() => go(1)} className="border border-line-strong">
            <ChevronRight className="size-5" strokeWidth={1.25} />
          </IconButton>
        </div>
      </Container>
    </section>
  )
}

function Offers() {
  return (
    <Section labelledBy="offers-title">
      <SectionHeading id="offers-title" eyebrow="Gói ưu đãi" title="Thêm lý do ở lại lâu hơn một đêm" action={<ArrowLink to="/offers">Xem tất cả gói</ArrowLink>} />
      <div className="mt-14 grid gap-14 md:grid-cols-2 md:gap-10">
        {OFFERS.slice(0, 2).map((o, i) => (
          <Reveal key={o.code} delay={i * 0.08}>
            <OfferCard offer={o} />
          </Reveal>
        ))}
      </div>
    </Section>
  )
}

function Arrival() {
  return (
    <div className="pb-0">
      <Frame image="exterior" height="short" position="50% 55%" dim={0.25}>
        <div className="flex flex-1 flex-col items-center justify-center px-5 text-center">
          <p className="caps mb-5 text-white/85">Đường lên Tà Đùng</p>
          <FrameTitle as="h2" lines={['Cuối con dốc Đắk Som']} className="!text-[clamp(2.4rem,1.2rem+4vw,5rem)]" />
          <ArrowLink to="/contact" tone="light" className="mt-8">
            Chỉ đường & xe đưa đón
          </ArrowLink>
        </div>
      </Frame>
      <Container className="grid gap-10 py-16 md:grid-cols-3 md:py-20">
        {CONTACT.arrival.map((a) => (
          <div key={a.title} className="border-t border-line pt-5">
            <h3 className="font-display text-[24px]">{a.title}</h3>
            <p className="mt-2 text-[15px] leading-relaxed text-muted">{a.body}</p>
          </div>
        ))}
      </Container>
    </div>
  )
}

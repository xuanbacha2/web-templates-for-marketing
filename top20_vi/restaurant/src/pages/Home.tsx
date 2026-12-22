import { ArrowDown } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router'

import { ButtonLink } from '../components/Button'
import { Carousel, DragRail } from '../components/Carousel'
import { CategoryRow, Photo, SectionHead, Swoosh } from '../components/Display'
import { EventBooking, EventCard } from '../components/EventBooking'
import { EVENTS, HOME, MENU, PHOTOS, type RestaurantEvent } from '../content'
import { useDocumentTitle } from '../lib/useDocumentTitle'

export function Home() {
  useDocumentTitle()
  const [active, setActive] = useState(2)
  const [event, setEvent] = useState<RestaurantEvent | null>(null)

  return (
    <>
      {/* Intro and hero */}
      <section className="container-page relative">
        <div className="grid gap-6 pt-10 pb-16 md:grid-cols-12 md:gap-5 md:pt-[64px] md:pb-[118px]">
          <h1 className="caps max-w-[24ch] text-[1.375rem] leading-[1.3] font-medium tracking-[0.025em] text-ink md:col-span-5 md:text-[1.875rem] lg:col-span-4">
            {HOME.intro}
          </h1>
          <p className="max-w-[34ch] text-[0.9375rem] leading-[1.6] text-ink-2 md:col-span-4 md:col-start-7 md:text-[1.0625rem]">{HOME.lede}</p>
          <Link
            to="/menu"
            className="group/see absolute top-10 right-4 hidden min-w-10 flex-col items-center gap-3 text-rust md:top-[60px] md:right-[46px] md:flex"
          >
            <span className="caps text-[0.75rem] tracking-[0.08em] [writing-mode:vertical-rl] rotate-180">{HOME.seeMenu}</span>
            <span aria-hidden className="relative block h-[110px] w-px bg-current">
              <ArrowDown strokeWidth={1.4} className="absolute -bottom-1 left-1/2 size-5 -translate-x-1/2 group-hover/see:animate-nudge" />
            </span>
          </Link>
        </div>
        <div className="relative">
          <div aria-hidden className="absolute right-[-16px] bottom-[calc(100%-48px)] left-[-16px] z-10 md:right-[-20px] md:left-[-20px]">
            <Swoosh stroke="#ffffff" className="h-auto w-full" />
          </div>
          <Photo
            src={PHOTOS.heroRoom}
            alt="Phòng ăn chính tại Bếp Nhà Mộc với tường gỗ sồi, ghế băng dài và đèn thả ánh vàng"
            loading="eager"
            fetchPriority="high"
            className="aspect-[4/5] sm:aspect-[16/10] lg:aspect-[1.7]"
            imgClassName="animate-settle"
          />
        </div>
      </section>

      {/* Menu categories */}
      <section aria-labelledby="menu-heading" className="container-page mt-8 md:mt-14">
        <h2 id="menu-heading" className="sr-only">
          {HOME.menuHeading}
        </h2>
        <ul>
          {MENU.map((c, i) => (
            <CategoryRow
              key={c.id}
              to={`/menu#${c.id}`}
              count={c.dishes.length}
              title={c.title}
              photos={c.photos}
              open={active === i}
              onActivate={() => setActive(i)}
            />
          ))}
        </ul>
      </section>

      {/* Kitchen and interior */}
      <section aria-labelledby="room-heading" className="container-page mt-24 md:mt-36">
        <SectionHead
          id="room-heading"
          eyebrow={HOME.atmosphere.eyebrow}
          heading={
            <>
              <span className="block">{HOME.atmosphere.heading[0]}</span>
              <span className="block">{HOME.atmosphere.heading[1]}</span>
            </>
          }
        />
        <div className="mt-8 grid grid-cols-2 gap-3 md:mt-10 md:grid-cols-4 md:gap-5">
          <Photo src={PHOTOS.salad} alt="Cà chua giống cũ Đà Lạt và phô mai burrata tươi kèm bánh mì nướng giòn" className="col-span-2 aspect-square md:row-span-2" />
          <div className="col-span-2 flex flex-col items-start gap-5 py-2 md:col-span-1 md:py-0">
            <p className="max-w-[34ch] text-[0.875rem] leading-relaxed text-ink-2">{HOME.atmosphere.body}</p>
            <ButtonLink to="/reserve" variant="outline" size="sm">
              {HOME.atmosphere.cta}
            </ButtonLink>
          </div>
          <div className="hidden md:block" />
          <Photo src={PHOTOS.prawns} alt="Tôm sú biển nướng muối ớt xanh trên than hoa bày cùng lát chanh" className="aspect-[3/4] self-end" />
          <Photo src={PHOTOS.roomCorner} alt="Một góc phòng ăn đặt sẵn bàn cạnh kệ sách gỗ" className="aspect-[3/4] self-end" />
        </div>
      </section>

      {/* Chef's words */}
      <section aria-label={`Lời nhắn từ ${HOME.quote.name}`} className="container-page mt-24 md:mt-40">
        <div className="md:grid md:grid-cols-2 md:gap-5">
          <div className="flex items-center gap-3 md:col-start-2">
            <img src={PHOTOS.chef} alt="" className="round size-11 rounded-full object-cover" />
            <div className="leading-tight">
              <p className="text-[0.9375rem] font-semibold">{HOME.quote.name}</p>
              <p className="text-[0.8125rem] text-muted">{HOME.quote.role}</p>
            </div>
          </div>
        </div>
        <blockquote className="caps mt-6 text-[1.25rem] leading-[1.38] font-medium tracking-[0.02em] text-ink md:mt-8 md:indent-[calc(50%+10px)] md:text-[1.9rem]">
          {HOME.quote.text}
        </blockquote>
        <Carousel slides={HOME.gallery} label="Ảnh không gian Bếp Nhà Mộc" className="mt-8 aspect-[4/3] md:mt-10 md:aspect-[1.8]" />
      </section>

      {/* Events */}
      <section aria-labelledby="events-heading" className="mt-24 md:mt-40">
        <div className="container-page">
          <SectionHead id="events-heading" eyebrow={HOME.events.eyebrow} heading={HOME.events.heading} />
        </div>
        <DragRail label="Sự kiện sắp diễn ra" dragLabel={HOME.events.drag} className="container-page mt-8 md:mt-10">
          {EVENTS.map((e, i) => (
            <EventCard key={e.id} event={e} wide={i === 0} onOpen={() => setEvent(e)} />
          ))}
        </DragRail>
      </section>

      {/* Takeaway */}
      <section aria-labelledby="takeaway-heading" className="container-page mt-24 md:mt-40">
        <div className="grid items-end gap-6 md:grid-cols-2 md:gap-5">
          <Photo src={PHOTOS.takeaway} alt="Hộp cơm Việt mang về văn phòng và tiệc tại gia bày trên bàn gỗ" className="aspect-[3/2]" />
          <div className="flex flex-col items-start gap-4 md:pb-2">
            <p className="text-[0.8125rem] text-muted">{HOME.takeaway.eyebrow}</p>
            <h2 id="takeaway-heading" className="caps text-headline text-balance">
              {HOME.takeaway.heading}
            </h2>
            <p className="max-w-[44ch] text-[0.9375rem] leading-relaxed text-ink-2">{HOME.takeaway.body}</p>
            <ButtonLink to="/takeaway" arrow>
              {HOME.takeaway.cta}
            </ButtonLink>
          </div>
        </div>
      </section>

      <EventBooking event={event} onClose={() => setEvent(null)} />
    </>
  )
}

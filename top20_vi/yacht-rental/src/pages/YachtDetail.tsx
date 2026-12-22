import { Anchor, BedDouble, CalendarRange, ChevronLeft, ChevronRight, Gauge, Hammer, Expand, MoveHorizontal, Ruler, Share2, Star, Users, UserRound } from 'lucide-react'
import { useCallback, useEffect, useMemo, useState } from 'react'
import { Link, useNavigate, useParams, useSearchParams } from 'react-router'

import { Button, ButtonLink } from '../components/Button'
import { Calendar, type Range } from '../components/Calendar'
import { Container } from '../components/Container'
import { Counter } from '../components/Counter'
import { Frame } from '../components/Frame'
import { Modal } from '../components/Modal'
import { Nav } from '../components/Nav'
import { Photo } from '../components/Photo'
import { PriceSummary } from '../components/PriceSummary'
import { Reveal } from '../components/Reveal'
import { ShortlistButton } from '../components/Shortlist'
import { Spec } from '../components/Spec'
import { useToast } from '../components/Toast'
import { YachtCard } from '../components/YachtCard'
import { bookedNights, findDestination, findYacht, yachts } from '../content'
import { money, plural, shortDate } from '../lib/format'
import { useTitle } from '../lib/useTitle'
import { isIso, nightsBetween } from '../shared/dates'
import { nightly, quote } from '../shared/pricing'
import { checkDates } from '../shared/validation'
import { NotFound } from './NotFound'

const alts = ['Ngoại thất du thuyền', 'Phòng khách chính', 'Cabin ngủ đêm', 'Bàn tiệc tối trên boong sau']

export function YachtDetail() {
  const { slug } = useParams()
  const y = findYacht(slug)
  return y ? <Detail key={y.slug} slug={y.slug} /> : <NotFound />
}

function Detail({ slug }: { slug: string }) {
  const y = findYacht(slug)!
  useTitle(y.name)
  const dest = findDestination(y.destination)!
  const [params] = useSearchParams()
  const navigate = useNavigate()
  const toast = useToast()
  const booked = useMemo(() => bookedNights(y), [y])
  const isBooked = useCallback((d: string) => booked.has(d), [booked])

  const initial = (): Range => {
    const from = params.get('from') ?? ''
    const to = params.get('to') ?? ''
    if (isIso(from) && isIso(to) && !Object.keys(checkDates(y.slug, from, to)).length) return { from, to }
    return { from: '', to: '' }
  }
  const [range, setRange] = useState(initial)
  const [guests, setGuests] = useState(() => Math.min(y.guests, Math.max(1, Number(params.get('guests')) || 2)))
  const [shot, setShot] = useState(-1)

  const err = range.from && range.to ? checkDates(y.slug, range.from, range.to) : {}
  const ready = !!range.from && !!range.to && !err.from && !err.to
  const n = ready ? nightsBetween(range.from, range.to) : Math.max(2, y.minNights)
  const q = quote(y, { nights: n, guests, crew: [], toys: [], services: [], catering: 'chef' })

  useEffect(() => {
    if (shot < 0) return
    function onKey(e: KeyboardEvent) {
      if (e.key === 'ArrowRight') setShot((s) => (s + 1) % y.gallery.length)
      if (e.key === 'ArrowLeft') setShot((s) => (s - 1 + y.gallery.length) % y.gallery.length)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [shot, y.gallery.length])

  async function share() {
    try {
      await navigator.clipboard.writeText(window.location.href)
      toast('Đã sao chép đường dẫn tàu')
    } catch {
      toast('Sao chép đường dẫn trên thanh địa chỉ để chia sẻ', 'error')
    }
  }

  const similar = yachts.filter((x) => x.slug !== y.slug && (x.type === y.type || x.destination === y.destination)).slice(0, 3)

  return (
    <>
      <Frame>
        <Nav />
        <div className="px-4 pt-8 pb-10 sm:px-[22px] lg:pb-12">
          <nav aria-label="Đường dẫn" className="text-[14px] text-muted">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link to="/collection" className="inline-flex min-h-10 items-center hover:text-ink">
                  Đội tàu
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li>
                <Link to={`/destinations/${dest.slug}`} className="inline-flex min-h-10 items-center hover:text-ink">
                  {dest.name}
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li aria-current="page" className="text-ink">
                {y.name}
              </li>
            </ol>
          </nav>
          <div className="mt-4 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-[15px] text-muted">
                {y.type} · {dest.label}
              </p>
              <h1 className="mt-2 font-serif text-display text-ink">{y.name}</h1>
              <p className="mt-3 flex items-center gap-2 text-[15px] text-ink-2">
                <Star aria-hidden className="size-4 fill-ink" strokeWidth={0} />
                {y.rating.toFixed(1)} từ {y.reviews} chuyến thuê
              </p>
            </div>
            <div className="flex gap-3">
              <ShortlistButton slug={y.slug} name={y.name} withLabel />
              <Button variant="outline" size="sm" className="h-11" onClick={share} icon={<Share2 aria-hidden strokeWidth={1.6} className="size-4" />}>
                Chia sẻ
              </Button>
            </div>
          </div>
        </div>
      </Frame>

      <div className="mx-auto grid w-full gap-2 lg:w-[calc(100%-144px)] lg:max-w-[1296px] lg:grid-cols-[2fr_1fr] lg:grid-rows-2">
        {y.gallery.slice(0, 3).map((g, i) => (
          <button key={g} type="button" onClick={() => setShot(i)} className={`group relative overflow-hidden bg-paper-2 ${i === 0 ? 'aspect-[16/10] lg:row-span-2 lg:aspect-auto lg:h-[560px]' : 'hidden lg:block'}`}>
            <span className="sr-only">Mở ảnh: </span>
            <Photo name={g} alt={alts[i]} eager={i === 0} className="transition-transform duration-[900ms] group-hover:scale-[1.03]" />
            {i === 0 && (
              <span className="absolute right-4 bottom-4 inline-flex h-10 items-center gap-2 bg-shell/95 px-4 text-[14px] text-ink">
                <Expand aria-hidden className="size-4" /> {y.gallery.length} ảnh
              </span>
            )}
          </button>
        ))}
      </div>

      <Container className="grid gap-14 py-16 lg:grid-cols-[1fr_380px] lg:gap-16 lg:py-20">
        <div className="min-w-0">
          <p className="font-serif text-[34px] leading-[1.18] text-ink">{y.tagline}</p>
          {y.description.map((p) => (
            <p key={p.slice(0, 20)} className="mt-5 max-w-[680px] text-[17px] leading-relaxed text-ink-2">
              {p}
            </p>
          ))}

          <section aria-labelledby="specs" className="mt-14 border-t border-line pt-10">
            <h2 id="specs" className="font-serif text-[34px] text-ink">
              Thông số kỹ thuật
            </h2>
            <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-4">
              <Spec label="Chiều dài" value={`${y.length} m`} icon={<Ruler aria-hidden strokeWidth={1.5} />} />
              <Spec label="Khách ngủ đêm" value={`${y.guests} khách`} icon={<Users aria-hidden strokeWidth={1.5} />} />
              <Spec label="Cabin" value={`${y.cabins} phòng`} icon={<BedDouble aria-hidden strokeWidth={1.5} />} />
              <Spec label="Thủy thủ đoàn" value={`${y.crew} người`} icon={<UserRound aria-hidden strokeWidth={1.5} />} />
              <Spec label="Hãng đóng tàu" value={y.builder} icon={<Hammer aria-hidden strokeWidth={1.5} />} />
              <Spec label={y.refit ? 'Đóng mới / Nâng cấp' : 'Năm hạ thủy'} value={y.refit ? `${y.year} / ${y.refit}` : y.year} icon={<CalendarRange aria-hidden strokeWidth={1.5} />} />
              <Spec label="Hành trình / Tối đa" value={`${y.cruise} / ${y.max} kn`} icon={<Gauge aria-hidden strokeWidth={1.5} />} />
              <Spec label="Bề rộng thân" value={`${y.beam} m`} icon={<MoveHorizontal aria-hidden strokeWidth={1.5} />} />
            </dl>
          </section>

          <section aria-labelledby="aboard" className="mt-14 grid gap-10 border-t border-line pt-10 sm:grid-cols-2">
            <div>
              <h2 id="aboard" className="font-serif text-[34px] text-ink">
                Tiện nghi trên boong
              </h2>
              <ul className="mt-6 flex flex-col">
                {y.amenities.map((a) => (
                  <li key={a} className="border-b border-line py-3 text-[16px] text-ink-2">
                    {a}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="font-serif text-[34px] text-ink">Đồ chơi biển & câu đêm</h2>
              <ul className="mt-6 flex flex-col">
                {y.toys.map((a) => (
                  <li key={a} className="border-b border-line py-3 text-[16px] text-ink-2">
                    {a}
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section aria-labelledby="crew" className="mt-14 border-t border-line pt-10">
            <h2 id="crew" className="font-serif text-[34px] text-ink">
              Thủy thủ đoàn {y.crew} người
            </h2>
            <ul className="mt-8 grid gap-4 sm:grid-cols-3">
              {y.crewList.map((c) => (
                <li key={c.name} className="border border-line bg-shell p-5">
                  <span aria-hidden className="round grid size-12 place-items-center rounded-full bg-paper-2 font-serif text-[20px] text-ink">
                    {c.name
                      .split(' ')
                      .slice(-2)
                      .map((w) => w[0])
                      .join('')}
                  </span>
                  <p className="mt-4 text-[14px] text-muted">{c.role}</p>
                  <p className="mt-1 text-[17px] font-medium text-ink">{c.name}</p>
                  <p className="mt-2 text-[14px] leading-snug text-muted">{c.note}</p>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="availability" className="mt-14 border-t border-line pt-10">
            <h2 id="availability" className="font-serif text-[34px] text-ink">
              Lịch trống tại bến
            </h2>
            <p className="mt-2 text-[15px] text-muted">
              Chọn ngày lên tàu, sau đó chọn ngày cập bến. Hải trình tối thiểu {plural(y.minNights, 'đêm')}.
            </p>
            <div className="mt-8 border border-line bg-shell p-5 sm:p-6">
              <Calendar value={range} onChange={setRange} isBooked={isBooked} label={`Lịch trống ${y.name}`} />
            </div>
          </section>

          <section aria-labelledby="area" className="mt-14 grid items-center gap-8 border-t border-line pt-10 sm:grid-cols-[1fr_1.1fr]">
            <div className="aspect-[4/3] overflow-hidden">
              <Photo name={dest.image} alt={`Vùng biển ${dest.name}`} />
            </div>
            <div>
              <h2 id="area" className="font-serif text-[34px] text-ink">
                Hải trình {dest.name}
              </h2>
              <p className="mt-3 text-[16px] leading-relaxed text-ink-2">{dest.blurb}</p>
              <p className="mt-3 text-[15px] text-muted">
                Xuất bến tại {dest.ports.join(', ')}. Mùa đẹp nhất: {dest.season.toLowerCase()}.
              </p>
              <ButtonLink to={`/destinations/${dest.slug}`} variant="ghost" arrow className="mt-5">
                Xem lịch trình mẫu
              </ButtonLink>
            </div>
          </section>
        </div>

        <aside aria-label="Đặt du thuyền này" className="lg:pt-2">
          <div className="sticky top-6 border border-line bg-shell p-6 shadow-card">
            <p className="text-[15px] text-muted">
              <span className="font-serif text-[32px] leading-none text-ink tabular-nums">{money(nightly(y))}</span> / ngày
            </p>
            <p className="mt-1.5 text-[14px] text-muted">
              {y.halfDay ? `Gói nửa ngày 4 tiếng: ${money(y.halfDay)} · Chưa gồm APA 20%` : 'Chưa gồm quỹ dự chi hành trình APA 20%'}
            </p>
            <div className="mt-6 grid grid-cols-2 border border-line">
              <div className="px-4 py-3">
                <p className="text-[13px] text-muted">Lên tàu</p>
                <p className="mt-1 text-[16px] text-ink">{range.from ? shortDate(range.from) : 'Chọn ngày'}</p>
              </div>
              <div className="border-l border-line px-4 py-3">
                <p className="text-[13px] text-muted">Cập bến</p>
                <p className="mt-1 text-[16px] text-ink">{range.to ? shortDate(range.to) : 'Chọn ngày'}</p>
              </div>
            </div>
            {(err.from || err.to) && (
              <p role="alert" className="mt-3 text-[14px] text-danger">
                {err.from ?? err.to}
              </p>
            )}
            {!range.from && (
              <a href="#availability" className="mt-3 inline-flex min-h-10 items-center text-[14px] text-ink underline underline-offset-4">
                Chọn ngày trên lịch trống
              </a>
            )}
            <div className="mt-5">
              <Counter label="Số khách" value={guests} max={y.guests} onChange={setGuests} hint={`Tối đa ${y.guests} khách`} />
            </div>
            <PriceSummary className="mt-6 border-t border-line pt-4" quote={q} nightsLabel={ready ? plural(n, 'đêm') : `${n} đêm (tạm tính)`} />
            <Button
              className="mt-6 w-full"
              disabled={!ready}
              onClick={() => navigate(`/book/${y.slug}?${new URLSearchParams({ from: range.from, to: range.to, guests: String(guests) })}`)}
            >
              {ready ? 'Gửi yêu cầu đặt tàu' : 'Chọn ngày để đặt tàu'}
            </Button>
            <p className="mt-3 flex items-start gap-2 text-[13px] leading-snug text-muted">
              <Anchor aria-hidden className="mt-0.5 size-3.5 shrink-0" />
              Chưa thu phí ngay hôm nay. Điều phối viên xác nhận trong 24 giờ.
            </p>
          </div>
        </aside>
      </Container>

      {similar.length > 0 && (
        <section className="border-t border-line bg-shell py-20">
          <Container>
            <h2 className="font-serif text-title text-ink">Du thuyền tương tự</h2>
            <div className="mt-10 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {similar.map((s, i) => (
                <Reveal key={s.slug} delay={i * 0.06}>
                  <YachtCard yacht={s} />
                </Reveal>
              ))}
            </div>
          </Container>
        </section>
      )}

      <Modal open={shot >= 0} onClose={() => setShot(-1)} title={`${y.name}: ${alts[Math.max(0, shot)]}`} wide>
        <div className="relative aspect-[3/2] overflow-hidden bg-paper-2">{shot >= 0 && <Photo name={y.gallery[shot]} alt={alts[shot]} eager />}</div>
        <div className="mt-4 flex items-center justify-between gap-4">
          <p className="text-[14px] text-muted tabular-nums">
            Ảnh {shot + 1} / {y.gallery.length}. Dùng phím mũi tên để chuyển ảnh.
          </p>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" aria-label="Ảnh trước" onClick={() => setShot((s) => (s - 1 + y.gallery.length) % y.gallery.length)}>
              <ChevronLeft aria-hidden className="size-4" />
            </Button>
            <Button variant="outline" size="sm" aria-label="Ảnh tiếp theo" onClick={() => setShot((s) => (s + 1) % y.gallery.length)}>
              <ChevronRight aria-hidden className="size-4" />
            </Button>
          </div>
        </div>
      </Modal>
    </>
  )
}

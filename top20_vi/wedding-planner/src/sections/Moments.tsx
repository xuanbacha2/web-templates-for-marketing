import { ArrowLeft, ArrowRight } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'

import { ButtonLink, IconButton } from '../components/Button'
import { Photo } from '../components/Photo'
import { MOMENT_TILES, MOMENTS } from '../data'

type Tile = (typeof MOMENT_TILES)[number]

function TileLink({ t, className }: { t: Tile; className: string }) {
  return (
    <Link to={`/weddings/${t.slug}`} className={`group block overflow-hidden rounded-[3px] ${className}`}>
      <Photo name={t.key} alt={t.alt} className="size-full" imgClassName="transition-transform duration-700 ease-[var(--ease-out-soft)] group-hov:scale-[1.04]" />
    </Link>
  )
}

/** Masonry columns in a horizontal scroller with a progress rail and arrows. */
export function Moments() {
  const ref = useRef<HTMLDivElement>(null)
  const [progress, setProgress] = useState(0)
  const [edges, setEdges] = useState({ start: true, end: false })
  const update = () => {
    const el = ref.current
    if (!el) return
    const max = el.scrollWidth - el.clientWidth
    setProgress(max > 0 ? el.scrollLeft / max : 1)
    setEdges({ start: el.scrollLeft < 4, end: el.scrollLeft > max - 4 })
  }
  useEffect(() => {
    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [])
  const by = (dir: 1 | -1) => ref.current?.scrollBy({ left: dir * ref.current.clientWidth * 0.7, behavior: 'smooth' })
  const T = MOMENT_TILES
  const cols = [
    <div key="c1" className="grid w-[300px] shrink-0 grid-rows-[1fr_0.8fr_0.75fr] gap-2.5 sm:w-[340px]">
      <TileLink t={T[0]} className="" />
      <div className="grid grid-cols-2 gap-2.5">
        <TileLink t={T[1]} className="" />
        <TileLink t={T[2]} className="" />
      </div>
      <TileLink t={T[7]} className="" />
    </div>,
    <div key="c2" className="grid w-[300px] shrink-0 grid-rows-[1.15fr_1fr] gap-2.5 sm:w-[340px]">
      <TileLink t={T[3]} className="" />
      <TileLink t={T[4]} className="" />
    </div>,
    <div key="c3" className="grid w-[300px] shrink-0 grid-rows-[0.9fr_1fr_1fr] gap-2.5 sm:w-[340px]">
      <div className="grid grid-cols-2 gap-2.5">
        <TileLink t={T[9]} className="" />
        <TileLink t={T[5]} className="" />
      </div>
      <TileLink t={T[6]} className="" />
      <TileLink t={T[8]} className="" />
    </div>,
    <div key="c4" className="grid w-[300px] shrink-0 grid-rows-[1fr_1fr] gap-2.5 sm:w-[340px]">
      <TileLink t={T[2]} className="" />
      <TileLink t={T[0]} className="" />
    </div>,
    <div key="c5" className="grid w-[300px] shrink-0 grid-rows-[1.2fr_1fr] gap-2.5 sm:w-[340px]">
      <TileLink t={T[4]} className="" />
      <TileLink t={T[7]} className="" />
    </div>,
  ]
  return (
    <section aria-labelledby="moments-title" className="bg-paper">
      <div className="frame px-5 pt-20 pb-16 sm:px-10 lg:px-20 lg:pt-28">
        <div className="flex flex-col items-center gap-4 text-center">
          <h2 id="moments-title" className="display max-w-lg text-[clamp(40px,4.4vw,64px)]">
            {MOMENTS.title}
          </h2>
          <p className="max-w-sm text-[14px] leading-relaxed text-body">{MOMENTS.body}</p>
          <ButtonLink to="/weddings" size="sm">
            {MOMENTS.cta}
          </ButtonLink>
        </div>
        <div
          ref={ref}
          onScroll={update}
          tabIndex={0}
          role="region"
          aria-label="Thư viện ảnh tiệc cưới gần đây, kéo sang ngang để xem thêm"
          className="scrollbar-none mt-12 -mr-5 flex h-[620px] snap-x snap-mandatory gap-2.5 overflow-x-auto rounded-sm sm:-mr-10 lg:-mr-20 [&>*]:snap-start"
        >
          {cols}
        </div>
        <div className="mt-8 flex items-center gap-4">
          <IconButton aria-label="Ảnh trước" size="sm" onClick={() => by(-1)} disabled={edges.start}>
            <ArrowLeft className="size-4" aria-hidden />
          </IconButton>
          <div className="round relative h-[3px] flex-1 overflow-hidden rounded-full bg-line" aria-hidden>
            <div className="absolute inset-y-0 left-0 w-1/4 rounded-full bg-ink" style={{ transform: `translateX(${progress * 300}%)` }} />
          </div>
          <IconButton aria-label="Ảnh kế tiếp" size="sm" onClick={() => by(1)} disabled={edges.end}>
            <ArrowRight className="size-4" aria-hidden />
          </IconButton>
        </div>
      </div>
    </section>
  )
}

import { BedDouble, Ruler, Star, Users } from 'lucide-react'
import { Link } from 'react-router'

import { findDestination, type Yacht } from '../content'
import { cx } from '../lib/cx'
import { money } from '../lib/format'
import { Badge } from './Badge'
import { Photo } from './Photo'
import { ShortlistButton } from './Shortlist'

export function YachtCard({ yacht, layout = 'grid', query = '', force }: { yacht: Yacht; layout?: 'grid' | 'list'; query?: string; force?: string }) {
  const dest = findDestination(yacht.destination)
  const to = `/collection/${yacht.slug}${query}`
  return (
    <article data-force={force} className={cx('group relative flex', layout === 'grid' ? 'flex-col' : 'flex-col gap-6 border-b border-line pb-8 sm:flex-row')}>
      <div className={cx('relative overflow-hidden bg-paper-2', layout === 'grid' ? 'aspect-[4/3]' : 'aspect-[4/3] sm:w-[44%] sm:shrink-0')}>
        <Photo name={yacht.image} alt="" className="transition-transform duration-[900ms] ease-[var(--ease-out-soft)] group-hover:scale-[1.04] group-data-[force~=hover]:scale-[1.04]" />
        <Badge tone="glass" className="absolute top-4 left-4">
          {yacht.type}
        </Badge>
        <ShortlistButton slug={yacht.slug} name={yacht.name} className="absolute top-3 right-3 z-10" />
      </div>
      <div className={cx('flex flex-1 flex-col', layout === 'grid' ? 'pt-5' : 'sm:py-2')}>
        <div className="flex items-start justify-between gap-4">
          <h3 className="-my-1.5 font-serif text-[30px] leading-none text-ink">
            <Link to={to} className="inline-flex min-h-10 items-center after:absolute after:inset-0 after:content-[''] focus-visible:outline-none group-has-[a:focus-visible]:underline">
              {yacht.name}
            </Link>
          </h3>
          <span className="mt-1 flex shrink-0 items-center gap-1 text-[14px] text-ink-2">
            <Star aria-hidden className="size-3.5 fill-ink" strokeWidth={0} />
            {yacht.rating.toFixed(1)}
            <span className="sr-only">trên 5, từ {yacht.reviews} lượt đánh giá</span>
          </span>
        </div>
        <p className="mt-2 text-[15px] text-muted">{dest?.label}</p>
        {layout === 'list' && <p className="mt-4 max-w-[520px] text-[15px] leading-relaxed text-ink-2">{yacht.tagline}</p>}
        <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-[14px] text-ink-2 [&_svg]:size-4 [&_svg]:text-muted">
          <li className="flex items-center gap-1.5">
            <Ruler aria-hidden strokeWidth={1.5} />
            {yacht.length} m
          </li>
          <li className="flex items-center gap-1.5">
            <Users aria-hidden strokeWidth={1.5} />
            {yacht.guests} khách
          </li>
          <li className="flex items-center gap-1.5">
            <BedDouble aria-hidden strokeWidth={1.5} />
            {yacht.cabins} cabin
          </li>
        </ul>
        <p className="mt-auto pt-5 text-[15px] text-muted">
          Từ <span className="text-[18px] font-medium text-ink tabular-nums">{money(yacht.daily)}</span> / ngày
        </p>
      </div>
      <div aria-hidden className="pointer-events-none absolute inset-0 outline-2 outline-offset-4 outline-transparent group-has-[a:focus-visible]:outline-ink" />
    </article>
  )
}

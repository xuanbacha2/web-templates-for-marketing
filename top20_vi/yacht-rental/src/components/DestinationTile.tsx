import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router'

import type { Destination } from '../content'
import { cx } from '../lib/cx'
import { Photo } from './Photo'

export function DestinationTile({ d, count, tall, force }: { d: Destination; count: number; tall?: boolean; force?: string }) {
  return (
    <Link
      to={`/destinations/${d.slug}`}
      data-force={force}
      className={cx('group relative block overflow-hidden bg-deep text-foam', tall ? 'aspect-[4/5] lg:aspect-auto lg:h-full' : 'aspect-[4/3]')}
    >
      <Photo name={d.image} alt="" className="transition-transform duration-[1100ms] ease-[var(--ease-out-soft)] group-hover:scale-[1.05] group-data-[force~=hover]:scale-[1.05]" />
      <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/15 to-transparent" />
      <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6">
        <span>
          <span className="block text-[14px] text-foam/90">{d.country}</span>
          <span className="mt-1 block font-serif text-[34px] leading-none">{d.name}</span>
          <span className="mt-2 block text-[14px] text-foam/90">
            {d.season} · {count} du thuyền
          </span>
        </span>
        <span aria-hidden className="grid size-11 shrink-0 place-items-center border border-foam/50 transition-colors group-hover:bg-foam group-hover:text-ink group-data-[force~=hover]:bg-foam group-data-[force~=hover]:text-ink">
          <ArrowUpRight strokeWidth={1.5} className="size-5" />
        </span>
      </span>
    </Link>
  )
}

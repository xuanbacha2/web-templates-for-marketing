import { Check, Plus } from 'lucide-react'
import { Link } from 'react-router'

import type { Product } from '../content'
import { cx } from '../lib/cx'
import { formatPrice } from '../lib/format'
import { useQuote } from '../lib/quote'
import { Photo } from './Photo'
import { useToast } from './Toast'

export function ProductCard({ product, className, forceHover }: { product: Product; className?: string; forceHover?: boolean }) {
  const quote = useQuote()
  const toast = useToast()
  const inList = quote.has(product.slug)
  return (
    <article className={cx('group/pc relative flex flex-col', className)} data-force={forceHover ? 'hover' : undefined}>
      <div className="relative overflow-hidden bg-sand">
        <Photo
          src={product.image}
          alt={`${product.name} in ${product.finishes[0].name.toLowerCase()}`}
          ratio="4 / 5"
          imgClassName="transition-transform duration-[1.2s] ease-[var(--ease-out-soft)] group-hover/pc:scale-[1.04] group-data-[force=hover]/pc:scale-[1.04]"
        />
        {product.isNew && <span className="absolute top-3 left-3 bg-paper/90 px-2.5 py-1 label-track text-[10px] text-ink">New</span>}
        <button
          type="button"
          onClick={() => {
            quote.add({ slug: product.slug, finish: product.finishes[0].name, qty: 1 })
            toast(`${product.name} added to your quote list`)
          }}
          aria-label={inList ? `Add another ${product.name} to quote list` : `Add ${product.name} to quote list`}
          className="absolute right-3 bottom-3 z-10 grid size-11 place-items-center rounded-full bg-paper/95 text-ink shadow-[var(--shadow-card)] transition-[opacity,transform,background-color] duration-[var(--duration-base)] hover:bg-espresso hover:text-cream focus-visible:opacity-100 sm:translate-y-1 sm:opacity-0 sm:group-hover/pc:translate-y-0 sm:group-hover/pc:opacity-100 sm:group-data-[force=hover]/pc:translate-y-0 sm:group-data-[force=hover]/pc:opacity-100"
        >
          {inList ? <Check className="size-4" strokeWidth={1.5} /> : <Plus className="size-4" strokeWidth={1.5} />}
        </button>
      </div>
      <div className="mt-4 flex items-start justify-between gap-4">
        <div>
          <h3 className="font-serif text-[19px] leading-tight">
            <Link to={`/collection/${product.slug}`} className="stretched after:absolute after:inset-0 focus-visible:outline-none [&:focus-visible]:after:outline-2 [&:focus-visible]:after:outline-offset-4 [&:focus-visible]:after:outline-ink">
              {product.name}
            </Link>
          </h3>
          <p className="mt-1 text-[13px] text-muted">
            {product.category} · {product.material}
          </p>
        </div>
        <p className="shrink-0 text-[15px] tabular-nums">{formatPrice(product.price)}</p>
      </div>
    </article>
  )
}

export function ProductCardSkeleton() {
  return (
    <div aria-hidden className="flex flex-col">
      <div className="skeleton aspect-[4/5]" />
      <div className="skeleton mt-4 h-5 w-2/3" />
      <div className="skeleton mt-2 h-3.5 w-1/3" />
    </div>
  )
}

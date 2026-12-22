import { ArrowLeft } from 'lucide-react'
import { useState } from 'react'
import { Link, useParams } from 'react-router'

import { Accordion } from '../components/Accordion'
import { ArrowLink } from '../components/ArrowLink'
import { Button, ButtonLink } from '../components/Button'
import { Eyebrow } from '../components/Display'
import { Photo } from '../components/Photo'
import { ProductCard } from '../components/ProductCard'
import { QtyStepper } from '../components/QtyStepper'
import { SwatchGroup } from '../components/Swatch'
import { useToast } from '../components/Toast'
import { PRODUCTS, PROJECTS } from '../content'
import { formatPrice } from '../lib/format'
import { useQuote } from '../lib/quote'
import { useDocumentTitle } from '../lib/useDocumentTitle'
import { NotFound } from './NotFound'

export function ProductPage() {
  const { slug } = useParams()
  const product = PRODUCTS.find((p) => p.slug === slug)
  if (!product) return <NotFound />
  return <ProductView key={product.slug} slug={product.slug} />
}

function ProductView({ slug }: { slug: string }) {
  const product = PRODUCTS.find((p) => p.slug === slug)!
  useDocumentTitle(product.name)
  const [finish, setFinish] = useState(product.finishes[0].name)
  const [qty, setQty] = useState(1)
  const quote = useQuote()
  const toast = useToast()
  const seenIn = PROJECTS.filter((p) => p.pieces.includes(product.slug))
  const related = PRODUCTS.filter((p) => p.slug !== product.slug && (p.category === product.category || p.material === product.material)).slice(0, 4)
  const tint = product.finishes.find((f) => f.name === finish)?.hex
  const inList = quote.items.find((i) => i.slug === product.slug && i.finish === finish)

  return (
    <>
      <div className="container-page pt-8">
        <Link to="/collection" className="inline-flex min-h-11 items-center gap-2 label-track text-muted hover:text-ink">
          <ArrowLeft className="size-4" strokeWidth={1.5} aria-hidden /> Collection
        </Link>
      </div>
      <section className="container-page grid gap-12 pt-6 pb-24 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:gap-20">
        <div className="grid gap-3">
          <div className="relative">
            <Photo src={product.image} alt={`${product.name}, ${finish.toLowerCase()}`} ratio="1 / 1" loading="eager" />
            <span
              aria-hidden
              className="absolute bottom-4 left-4 size-9 rounded-full border-2 border-paper shadow-[var(--shadow-card)] transition-colors duration-[var(--duration-base)]"
              style={{ background: tint }}
            />
          </div>
          {seenIn[0] && (
            <div className="grid grid-cols-2 gap-3">
              {seenIn[0].gallery.slice(0, 2).map((src) => (
                <Photo key={src} src={src} alt={`${product.name} in the ${seenIn[0].name} project`} ratio="4 / 3" />
              ))}
            </div>
          )}
        </div>
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Eyebrow>
            {product.category} · {product.maker}
          </Eyebrow>
          <h1 className="mt-4 font-display text-[clamp(2.25rem,1.6rem+2.2vw,3.75rem)]">{product.name}</h1>
          <p className="mt-4 text-[1.375rem] tabular-nums">{formatPrice(product.price)}</p>
          <p className="mt-6 max-w-md text-[15.5px] leading-relaxed text-ink-2">{product.summary}</p>
          <div className="mt-9 border-t border-line pt-7">
            <SwatchGroup finishes={product.finishes} value={finish} onChange={setFinish} />
          </div>
          <dl className="mt-8 grid grid-cols-3 gap-4 border-y border-line py-5 text-[14px]">
            {(['w', 'd', 'h'] as const).map((k) => (
              <div key={k} className="flex flex-col">
                <dt className="order-2 text-[12px] text-muted">{{ w: 'Width', d: 'Depth', h: 'Height' }[k]}</dt>
                <dd className="font-serif text-[1.25rem] tabular-nums">{product.dimensions[k]} cm</dd>
              </div>
            ))}
          </dl>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <QtyStepper value={qty} onChange={setQty} label={`Quantity of ${product.name}`} />
            <Button
              size="md"
              className="flex-1"
              onClick={() => {
                quote.add({ slug: product.slug, finish, qty })
                toast(`${qty} × ${product.name} (${finish}) added to your quote list`)
                setQty(1)
              }}
            >
              Add to quote list
            </Button>
          </div>
          <p aria-live="polite" className="mt-4 min-h-5 text-[13px] text-muted">
            {inList ? (
              <>
                {inList.qty} in your list.{' '}
                <Link to="/quote" className="text-ink underline underline-offset-4">
                  View quote list
                </Link>
              </>
            ) : (
              `Lead time ${product.leadTime.toLowerCase()}. Delivered and placed by our own team.`
            )}
          </p>
          <Accordion
            className="mt-10"
            items={[
              { q: 'Details', a: product.details.join(' · ') },
              { q: 'Delivery and returns', a: 'White-glove delivery across the EU and UK, priced in your quote. Made-to-order pieces can be changed until production starts.' },
              { q: 'Care', a: 'Each piece comes with a care card for its materials. Wipe stone and timber with a damp cloth; boucle and linen covers can be professionally cleaned.' },
            ]}
          />
          <ButtonLink to="/consultation" variant="outline" className="mt-8 w-full">
            See it in the showroom
          </ButtonLink>
        </div>
      </section>

      {seenIn.length > 0 && (
        <section aria-labelledby="seen-title" className="bg-linen">
          <div className="container-page flex flex-col gap-6 py-14 sm:flex-row sm:items-center sm:justify-between">
            <h2 id="seen-title" className="font-serif text-[1.25rem]">
              Seen in {seenIn.map((p) => p.name).join(' and ')}
            </h2>
            <ArrowLink to={`/projects/${seenIn[0].slug}`}>View the project</ArrowLink>
          </div>
        </section>
      )}

      <section aria-labelledby="related-title" className="container-page py-24">
        <h2 id="related-title" className="font-display text-[clamp(1.75rem,1.3rem+1.4vw,2.5rem)]">
          Pairs well with
        </h2>
        <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4">
          {related.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      </section>
    </>
  )
}

import { useCallback, useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router'

import { Button } from '../components/Button'
import { Chip } from '../components/Chip'
import { EmptyState } from '../components/EmptyState'
import { SelectField } from '../components/Field'
import { PageHeader } from '../components/PageHeader'
import { ProductCard, ProductCardSkeleton } from '../components/ProductCard'
import { CATEGORIES, MATERIALS, PRODUCTS, SORTS, type Product, type Sort } from '../content'
import { useDocumentTitle } from '../lib/useDocumentTitle'

type Load = { state: 'loading' } | { state: 'error' } | { state: 'ready'; slugs: string[] }

/** Asks the Worker which pieces are on the floor; the catalogue copy stays local. */
function useAvailable() {
  const [load, setLoad] = useState<Load>({ state: 'loading' })
  const fetchList = useCallback(async () => {
    setLoad({ state: 'loading' })
    try {
      const res = await fetch('/api/products')
      if (!res.ok) throw new Error(String(res.status))
      const json = (await res.json()) as { products: { slug: string }[] }
      setLoad({ state: 'ready', slugs: json.products.map((p) => p.slug) })
    } catch {
      setLoad({ state: 'error' })
    }
  }, [])
  useEffect(() => {
    void fetchList()
  }, [fetchList])
  return { load, retry: fetchList }
}

const sorters: Record<Sort, (a: Product, b: Product) => number> = {
  featured: () => 0,
  'price-asc': (a, b) => a.price - b.price,
  'price-desc': (a, b) => b.price - a.price,
  name: (a, b) => a.name.localeCompare(b.name),
}

export function Collection() {
  useDocumentTitle('Collection')
  const [params, setParams] = useSearchParams()
  const category = params.get('category') ?? ''
  const material = params.get('material') ?? ''
  const sort = (SORTS.some((s) => s.value === params.get('sort')) ? params.get('sort') : 'featured') as Sort
  const { load, retry } = useAvailable()

  const set = (key: string, value: string) =>
    setParams(
      () => {
        // Read the live URL: the hook value can lag a fast second change.
        const next = new URLSearchParams(window.location.search)
        if (value) next.set(key, value)
        else next.delete(key)
        return next
      },
      { replace: true, preventScrollReset: true },
    )

  const available = useMemo(() => (load.state === 'ready' ? PRODUCTS.filter((p) => load.slugs.includes(p.slug)) : []), [load])
  const list = useMemo(
    () => available.filter((p) => (!category || p.category === category) && (!material || p.material === material)).sort(sorters[sort]),
    [available, category, material, sort],
  )
  const countFor = (c: string) => available.filter((p) => p.category === c && (!material || p.material === material)).length

  return (
    <>
      <PageHeader
        eyebrow="The showroom"
        title={['The {c}ollection']}
        lede="Furniture, lighting and objects from our Hamburg workshop and a small circle of makers. Add pieces to your quote list and we will price delivery to your door."
      />
      <section aria-label="Pieces" className="container-page pb-28">
        <div className="flex flex-col gap-6 border-y border-line py-5 lg:flex-row lg:items-end lg:justify-between">
          <div role="group" aria-label="Filter by category" className="flex flex-wrap gap-2">
            <Chip active={!category} onClick={() => set('category', '')} count={load.state === 'ready' ? available.filter((p) => !material || p.material === material).length : undefined}>
              All
            </Chip>
            {CATEGORIES.map((c) => (
              <Chip key={c} active={category === c} onClick={() => set('category', category === c ? '' : c)} count={load.state === 'ready' ? countFor(c) : undefined}>
                {c}
              </Chip>
            ))}
          </div>
          <div className="grid grid-cols-2 gap-6 sm:w-[26rem]">
            <SelectField label="Material" value={material} onChange={(e) => set('material', e.target.value)} options={MATERIALS} placeholder="Any material" />
            <SelectField
              label="Sort"
              value={sort}
              onChange={(e) => set('sort', e.target.value === 'featured' ? '' : e.target.value)}
              options={SORTS}
            />
          </div>
        </div>

        <p aria-live="polite" className="mt-6 text-[13px] text-muted">
          {load.state === 'loading' && 'Loading the collection…'}
          {load.state === 'ready' && `${list.length} ${list.length === 1 ? 'piece' : 'pieces'}`}
        </p>

        {load.state === 'loading' && (
          <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-12 sm:gap-x-6 lg:grid-cols-4">
            {Array.from({ length: 8 }, (_, i) => (
              <ProductCardSkeleton key={i} />
            ))}
          </div>
        )}
        {load.state === 'error' && (
          <div role="alert" className="mt-6 flex flex-col items-start gap-5 border border-danger/30 bg-linen p-8">
            <p className="font-serif text-[1.375rem]">We could not load the collection.</p>
            <p className="text-[15px] text-muted">Check your connection and try again.</p>
            <Button variant="outline" onClick={() => void retry()}>
              Try again
            </Button>
          </div>
        )}
        {load.state === 'ready' &&
          (list.length ? (
            <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-12 sm:gap-x-6 lg:grid-cols-4">
              {list.map((p) => (
                <ProductCard key={p.slug} product={p} />
              ))}
            </div>
          ) : (
            <EmptyState
              className="mt-6"
              title="Nothing in that combination"
              body="No pieces match these filters yet. Clear them, or ask us: most pieces can be made in another material."
              action={
                <Button variant="outline" onClick={() => setParams(new URLSearchParams(), { replace: true })}>
                  Clear filters
                </Button>
              }
            />
          ))}
      </section>
    </>
  )
}

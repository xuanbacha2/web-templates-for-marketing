import { Search, X } from 'lucide-react'
import { useMemo } from 'react'
import { useSearchParams } from 'react-router'

import { Button } from '../components/Button'
import { Chip } from '../components/Chip'
import { EmptyState, Notice, PageHeader, Photo, Stepper, Tag } from '../components/Display'
import { useToast } from '../components/Overlay'
import { DIETS, MENU, MENU_PAGE, type Diet, type Dish } from '../content'
import { money } from '../lib/format'
import { useStore } from '../lib/store'
import { useDocumentTitle } from '../lib/useDocumentTitle'

const dietLabel = (d: Diet) => DIETS.find((x) => x.id === d)!

/** One dish: name, description, diet tags, price and the takeaway control. */
export function DishRow({ dish }: { dish: Dish }) {
  const { bag, setQty } = useStore()
  const toast = useToast()
  const qty = bag.find((l) => l.id === dish.id)?.qty ?? 0
  return (
    <li className="grid grid-cols-[1fr_auto] gap-x-6 gap-y-3 border-b border-line py-5 sm:grid-cols-[1fr_auto_auto] sm:items-center">
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-2">
          <h3 className="text-[1.0625rem] font-semibold text-ink">{dish.name}</h3>
          {dish.signature && <Tag tone="rust">{MENU_PAGE.signature}</Tag>}
        </div>
        <p className="mt-1 text-[0.9375rem] text-ink-2">{dish.description}</p>
        {dish.diet.length > 0 && (
          <ul className="mt-2 flex flex-wrap gap-1.5" aria-label="Chế độ ăn">
            {dish.diet.map((d) => (
              <li key={d}>
                <Tag title={dietLabel(d).label}>
                  <span aria-hidden>{dietLabel(d).short}</span>
                  <span className="sr-only">{dietLabel(d).label}</span>
                </Tag>
              </li>
            ))}
          </ul>
        )}
      </div>
      <p className="text-right text-[1.0625rem] font-semibold whitespace-nowrap tabular-nums sm:order-last sm:min-w-28">{money(dish.price)}</p>
      <div className="col-span-2 sm:col-span-1">
        {!dish.takeaway ? (
          <span className="text-[0.8125rem] text-muted">{MENU_PAGE.dineInOnly}</span>
        ) : qty > 0 ? (
          <Stepper label={dish.name} value={qty} onChange={(v) => setQty(dish.id, v)} />
        ) : (
          <Button
            variant="outline"
            size="sm"
            aria-label={`${MENU_PAGE.addToBag}: ${dish.name}`}
            onClick={() => {
              setQty(dish.id, 1)
              toast(`Đã thêm ${dish.name} vào giỏ mang về`)
            }}
          >
            {MENU_PAGE.addToBag}
          </Button>
        )}
      </div>
    </li>
  )
}

export function MenuPage() {
  useDocumentTitle(MENU_PAGE.title)
  const [params, setParams] = useSearchParams()
  const q = params.get('q') ?? ''
  const diets = (params.get('diet') ?? '').split(',').filter((d): d is Diet => DIETS.some((x) => x.id === d))

  const update = (next: { q?: string; diet?: Diet[] }) =>
    setParams(
      (prev) => {
        const p = new URLSearchParams(prev)
        if (next.q !== undefined) {
          if (next.q) p.set('q', next.q)
          else p.delete('q')
        }
        if (next.diet !== undefined) {
          if (next.diet.length) p.set('diet', next.diet.join(','))
          else p.delete('diet')
        }
        return p
      },
      { replace: true, preventScrollReset: true },
    )

  const sections = useMemo(() => {
    const term = q.trim().toLowerCase()
    return MENU.map((c) => ({
      ...c,
      dishes: c.dishes.filter(
        (d) =>
          (!term || `${d.name} ${d.description}`.toLowerCase().includes(term)) &&
          // "Contains nuts" excludes; the others include.
          diets.every((f) => (f === 'n' ? !d.diet.includes('n') : d.diet.includes(f) || (f === 'v' && d.diet.includes('vg')))),
      ),
    })).filter((c) => c.dishes.length)
  }, [q, diets])

  const filtering = q || diets.length

  return (
    <>
      <PageHeader title={MENU_PAGE.title} intro={MENU_PAGE.intro} />

      <div className="container-page">
        <nav aria-label="Các nhóm thực đơn" className="scrollbar-none -mx-4 flex gap-2 overflow-x-auto border-y border-line px-4 py-3 md:-mx-5 md:px-5">
          {MENU.map((c) => (
            <a key={c.id} href={`#${c.id}`} className="round inline-flex h-10 shrink-0 items-center rounded-full px-4 text-sm font-medium text-ink-2 transition-colors hover:bg-sand hover:text-ink">
              {c.title}
              <span className="ml-1.5 text-muted tabular-nums">({c.dishes.length})</span>
            </a>
          ))}
        </nav>

        <div className="mt-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative w-full lg:max-w-sm">
            <label htmlFor="menu-search" className="sr-only">
              {MENU_PAGE.search}
            </label>
            <Search aria-hidden className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-muted" />
            <input
              id="menu-search"
              type="search"
              value={q}
              placeholder={MENU_PAGE.search}
              onChange={(e) => update({ q: e.target.value })}
              className="round h-12 w-full rounded-full border border-line-strong bg-paper pr-4 pl-11 text-[0.9375rem] placeholder:text-muted focus:outline-none focus-visible:border-ink focus-visible:shadow-[var(--shadow-focus)]"
            />
          </div>
          <div role="group" aria-label={MENU_PAGE.filters} className="flex flex-wrap items-center gap-2">
            {DIETS.map((d) => (
              <Chip key={d.id} pressed={diets.includes(d.id)} onClick={() => update({ diet: diets.includes(d.id) ? diets.filter((x) => x !== d.id) : [...diets, d.id] })}>
                {d.id === 'n' ? 'Không hạt / đậu' : d.label}
              </Chip>
            ))}
            {filtering ? (
              <Button variant="ghost" size="sm" onClick={() => update({ q: '', diet: [] })}>
                <X aria-hidden className="size-4" />
                {MENU_PAGE.clear}
              </Button>
            ) : null}
          </div>
        </div>

        <p className="sr-only" aria-live="polite">
          Hiển thị {sections.reduce((n, c) => n + c.dishes.length, 0)} món
        </p>

        {sections.length === 0 ? (
          <div className="mt-10">
            <EmptyState
              title={MENU_PAGE.empty}
              action={
                <Button variant="outline" size="sm" onClick={() => update({ q: '', diet: [] })}>
                  {MENU_PAGE.clear}
                </Button>
              }
            />
          </div>
        ) : (
          sections.map((c) => (
            <section key={c.id} id={c.id} aria-labelledby={`${c.id}-h`} className="mt-14 grid gap-6 md:mt-20 md:grid-cols-12 md:gap-5">
              <div className="md:col-span-4">
                <div className="md:sticky md:top-6">
                  <h2 id={`${c.id}-h`} className="caps text-headline">
                    {c.title}
                  </h2>
                  <p className="mt-2 max-w-xs text-[0.9375rem] text-ink-2">{c.note}</p>
                  <div className="mt-5 hidden grid-cols-2 gap-3 md:grid">
                    {c.photos.map((src) => (
                      <Photo key={src} src={src} alt="" className="aspect-square" />
                    ))}
                  </div>
                </div>
              </div>
              <ul className="border-t border-line md:col-span-8">
                {c.dishes.map((d) => (
                  <DishRow key={d.id} dish={d} />
                ))}
              </ul>
            </section>
          ))
        )}

        <Notice className="mt-14 max-w-2xl">{MENU_PAGE.allergy}</Notice>
      </div>
    </>
  )
}

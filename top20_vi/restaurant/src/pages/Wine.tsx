import { Bookmark, Search, X } from 'lucide-react'
import { useMemo } from 'react'
import { useSearchParams } from 'react-router'

import { Button } from '../components/Button'
import { Chip } from '../components/Chip'
import { EmptyState, Notice, PageHeader, Photo } from '../components/Display'
import { Checkbox, SelectField } from '../components/Field'
import { PHOTOS, WINES, WINE_PAGE, WINE_STYLES, type Wine, type WineStyle } from '../content'
import { cx } from '../lib/cx'
import { money } from '../lib/format'
import { useStore } from '../lib/store'
import { useDocumentTitle } from '../lib/useDocumentTitle'

function WineRow({ wine }: { wine: Wine }) {
  const { shortlist, toggleWine } = useStore()
  const saved = shortlist.includes(wine.id)
  return (
    <li className="grid grid-cols-[1fr_auto] items-start gap-x-4 gap-y-2 border-b border-line py-4 sm:grid-cols-[1fr_13.5rem_auto]">
      <div className="min-w-0">
        <h3 className="font-semibold">
          {wine.name} <span className="font-normal text-ink-2">{wine.producer}</span>
        </h3>
        <p className="text-sm text-muted">
          {wine.region}, {wine.vintage}
        </p>
        <p className="mt-1 text-sm text-ink-2">{wine.note}</p>
      </div>
      <dl className="col-start-1 flex gap-5 text-sm tabular-nums sm:col-start-2 sm:row-start-1 sm:justify-end">
        <div className="text-right">
          <dt className="text-xs text-muted">{WINE_PAGE.glass}</dt>
          <dd className="font-semibold whitespace-nowrap">{wine.glass ? money(wine.glass) : '–'}</dd>
        </div>
        <div className="text-right">
          <dt className="text-xs text-muted">{WINE_PAGE.bottle}</dt>
          <dd className="font-semibold whitespace-nowrap">{money(wine.bottle)}</dd>
        </div>
      </dl>
      <button
        type="button"
        aria-pressed={saved}
        aria-label={`${saved ? WINE_PAGE.saved : WINE_PAGE.save}: ${wine.name}, ${wine.producer}`}
        onClick={() => toggleWine(wine.id)}
        className={cx(
          'round col-start-2 row-start-1 flex size-10 items-center justify-center rounded-full transition-colors hover:bg-sand focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-rust sm:col-start-3',
          saved ? 'text-rust' : 'text-ink-2',
        )}
      >
        <Bookmark aria-hidden className={cx('size-5', saved && 'fill-current')} />
      </button>
    </li>
  )
}

export function WineList() {
  useDocumentTitle(WINE_PAGE.title)
  const { shortlist, toggleWine } = useStore()
  const [params, setParams] = useSearchParams()
  const q = params.get('q') ?? ''
  const styles = (params.get('style') ?? '').split(',').filter((s): s is WineStyle => WINE_STYLES.some((x) => x.id === s))
  const glass = params.get('glass') === '1'
  const sort = WINE_PAGE.sorts.some((s) => s.value === params.get('sort')) ? params.get('sort')! : 'style'

  // The functional form reads the latest URL, so quick successive taps don't undo each other.
  const set = (key: string, value: string) =>
    setParams(
      (prev) => {
        const p = new URLSearchParams(prev)
        if (value) p.set(key, value)
        else p.delete(key)
        return p
      },
      { replace: true, preventScrollReset: true },
    )

  const toggleStyle = (id: WineStyle) =>
    setParams(
      (prev) => {
        const p = new URLSearchParams(prev)
        const cur = (p.get('style') ?? '').split(',').filter(Boolean)
        const next = cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id]
        if (next.length) p.set('style', next.join(','))
        else p.delete('style')
        return p
      },
      { replace: true, preventScrollReset: true },
    )

  const list = useMemo(() => {
    const term = q.trim().toLowerCase()
    const out = WINES.filter(
      (w) =>
        (!styles.length || styles.includes(w.style)) &&
        (!glass || w.glass) &&
        (!term || `${w.name} ${w.producer} ${w.region} ${w.note}`.toLowerCase().includes(term)),
    )
    if (sort === 'price-asc') out.sort((a, b) => a.bottle - b.bottle)
    if (sort === 'price-desc') out.sort((a, b) => b.bottle - a.bottle)
    return out
  }, [q, styles, glass, sort])

  const groups = sort === 'style' ? WINE_STYLES.map((s) => ({ ...s, wines: list.filter((w) => w.style === s.id) })).filter((g) => g.wines.length) : [{ id: 'all', label: '', wines: list }]
  const saved = WINES.filter((w) => shortlist.includes(w.id))
  const filtering = q || styles.length || glass

  return (
    <>
      <PageHeader title={WINE_PAGE.title} intro={WINE_PAGE.intro} />
      <div className="container-page grid gap-10 lg:grid-cols-12 lg:gap-5">
        <div className="min-w-0 lg:col-span-8">
          <div className="flex flex-col gap-4">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
              <div className="relative flex-1">
                <label htmlFor="wine-search" className="sr-only">
                  {WINE_PAGE.search}
                </label>
                <Search aria-hidden className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-muted" />
                <input
                  id="wine-search"
                  type="search"
                  value={q}
                  placeholder={WINE_PAGE.search}
                  onChange={(e) => set('q', e.target.value)}
                  className="round h-12 w-full rounded-full border border-line-strong bg-paper pr-4 pl-11 text-[0.9375rem] placeholder:text-muted focus:outline-none focus-visible:border-ink focus-visible:shadow-[var(--shadow-focus)]"
                />
              </div>
              <SelectField
                label={WINE_PAGE.sortLabel}
                name="sort"
                value={sort}
                options={WINE_PAGE.sorts}
                onChange={(e) => set('sort', e.target.value === 'style' ? '' : e.target.value)}
                className="sm:w-56"
              />
            </div>
            <div role="group" aria-label="Lọc theo dòng rượu" className="flex flex-wrap items-center gap-2">
              {WINE_STYLES.map((s) => (
                <Chip key={s.id} pressed={styles.includes(s.id)} onClick={() => toggleStyle(s.id)}>
                  {s.label}
                </Chip>
              ))}
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <Checkbox name="glass" label={WINE_PAGE.byGlass} checked={glass} onChange={(v) => set('glass', v ? '1' : '')} />
              {filtering ? (
                <Button variant="ghost" size="sm" onClick={() => setParams(sort === 'style' ? {} : { sort }, { replace: true, preventScrollReset: true })}>
                  <X aria-hidden className="size-4" />
                  Xoá bộ lọc
                </Button>
              ) : null}
            </div>
          </div>
          <p className="sr-only" aria-live="polite">
            Hiển thị {list.length} chai rượu và trà
          </p>

          {list.length === 0 ? (
            <div className="mt-8">
              <EmptyState title={WINE_PAGE.empty} />
            </div>
          ) : (
            groups.map((g) => (
              <section key={g.id} aria-label={g.label || 'Danh sách rượu vang và trà'} className="mt-10">
                {g.label && (
                  <h2 className="caps flex items-baseline gap-2 text-xl">
                    {g.label} <span className="text-sm font-medium text-muted tabular-nums">({g.wines.length})</span>
                  </h2>
                )}
                <ul className={cx('border-t border-line', g.label && 'mt-3')}>
                  {g.wines.map((w) => (
                    <WineRow key={w.id} wine={w} />
                  ))}
                </ul>
              </section>
            ))
          )}
          <Notice className="mt-10">{WINE_PAGE.corkage}</Notice>
        </div>

        <aside aria-labelledby="shortlist-h" className="lg:col-span-4">
          <div className="space-y-5 lg:sticky lg:top-6">
            <Photo src={PHOTOS.wine} alt="Chai rượu vang trên kệ gỗ sồi bên cạnh ly vang đỏ và vang trắng" className="hidden aspect-[4/3] lg:block" />
            <div className="bg-paper p-5">
              <h2 id="shortlist-h" className="caps text-lg">
                {WINE_PAGE.shortlist} <span className="text-sm text-muted tabular-nums">({saved.length})</span>
              </h2>
              {saved.length === 0 ? (
                <p className="mt-2 text-sm text-ink-2">{WINE_PAGE.shortlistEmpty}</p>
              ) : (
                <ul className="mt-3 divide-y divide-line">
                  {saved.map((w) => (
                    <li key={w.id} className="flex items-center justify-between gap-3 py-2">
                      <span className="min-w-0 text-sm">
                        <span className="block font-semibold">{w.name}</span>
                        <span className="block text-muted">
                          {w.producer}, {money(w.bottle)}
                        </span>
                      </span>
                      <button
                        type="button"
                        onClick={() => toggleWine(w.id)}
                        aria-label={`Bỏ ${w.name} khỏi danh sách đã lưu`}
                        className="round flex size-10 shrink-0 items-center justify-center rounded-full text-ink-2 hover:bg-sand focus-visible:outline-2 focus-visible:outline-rust"
                      >
                        <X aria-hidden className="size-4" />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </aside>
      </div>
    </>
  )
}

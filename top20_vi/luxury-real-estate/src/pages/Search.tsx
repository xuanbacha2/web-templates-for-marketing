import { BellRing, Bookmark, List, Map as MapIcon, SearchX } from 'lucide-react'
import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react'
import { Link, useSearchParams } from 'react-router'

import { Button } from '../components/Button'
import { ListingCard } from '../components/Cards'
import { Checkbox, Field, FormMessage, Input, Select } from '../components/Field'
import { Header } from '../components/Header'
import { Container, EmptyState } from '../components/Layout'
import { MapView } from '../components/MapView'
import { Modal } from '../components/Modal'
import { SearchBar } from '../components/SearchBar'
import { Segmented } from '../components/Segmented'
import { useToast } from '../components/Toast'
import { MODES, SORTS, type Mode } from '../content'
import { postJson } from '../lib/api'
import { cx } from '../lib/cx'
import { plural } from '../lib/format'
import { DEFAULT_SEARCH, describeSearch, parseSearch, runSearch, searchHref, toParams, type Search as SearchState } from '../lib/search'
import { useStore } from '../lib/store'
import { useDocumentTitle } from '../lib/useDocumentTitle'
import { EMAIL_RE, type FieldErrors } from '../shared/validation'

export function Search() {
  const [params, setParams] = useSearchParams()
  const applied = useMemo(() => parseSearch(params), [params])
  const [draft, setDraft] = useState<SearchState>(applied)
  const [activeId, setActiveId] = useState<string | null>(null)
  const [view, setView] = useState<'list' | 'map'>('list')
  const [saveOpen, setSaveOpen] = useState(false)
  const { searches } = useStore()
  useDocumentTitle(applied.mode === 'rent' ? 'Rentals' : applied.mode === 'commercial' ? 'Bất động sản thương mại' : 'Listings')

  useEffect(() => setDraft(applied), [applied])

  const results = useMemo(() => runSearch(applied), [applied])
  const apply = (s: SearchState, replace = false) => setParams(toParams(s), { replace, preventScrollReset: true })
  const setMode = (mode: Mode) => apply({ ...applied, mode, price: 'any', type: 'any', rooms: mode === 'commercial' ? 'any' : applied.rooms })

  const listRef = useRef<HTMLDivElement>(null)
  const selectPin = (id: string | null) => {
    setActiveId(id)
    if (id && view === 'list') listRef.current?.querySelector(`[data-listing="${id}"]`)?.scrollIntoView({ block: 'nearest', behavior: 'smooth' })
  }

  return (
    <>
      <div className="bg-signal">
        <Header />
        <Container className="flex flex-wrap items-end justify-between gap-6 pt-10 pb-8 sm:pt-14">
          <h1 className="font-display text-display -ml-[0.06em] animate-rise">{applied.mode === 'rent' ? 'Rentals' : applied.mode === 'commercial' ? 'Thương mại' : 'Listings'}</h1>
          <Segmented label="Search for" options={MODES} value={applied.mode} onChange={setMode} />
        </Container>
      </div>
      <SearchBar value={draft} onChange={setDraft} onSubmit={() => apply(draft)} />

      <Container className="pt-6 pb-20">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-3 border-b border-line-strong pb-4">
          <p className="mr-auto text-[0.9375rem]" aria-live="polite">
            <strong className="font-semibold">{plural(results.length, 'property', 'properties')}</strong>
            <span className="text-muted"> for {describeSearch(applied)}</span>
          </p>
          <form
            role="search"
            aria-label="Lọc theo tên hoặc đường"
            onSubmit={(e) => e.preventDefault()}
            className="w-full sm:w-auto"
          >
            <label htmlFor="q" className="sr-only">
              Lọc theo tên hoặc đường
            </label>
            <Input id="q" type="search" placeholder="Street or neighbourhood" value={applied.q} onChange={(e) => apply({ ...applied, q: e.target.value }, true)} className="h-10 sm:w-56" />
          </form>
          <label htmlFor="sort" className="sr-only">
            Sort
          </label>
          <Select id="sort" value={applied.sort} onChange={(e) => apply({ ...applied, sort: e.target.value })} className="h-10 w-auto">
            {SORTS.map((s) => (
              <option key={s.id} value={s.id}>
                {s.label}
              </option>
            ))}
          </Select>
          <Button variant="outline" size="sm" onClick={() => setSaveOpen(true)}>
            <Bookmark className="size-4" aria-hidden />
            Save search
          </Button>
          <Segmented
            label="View"
            size="sm"
            className="lg:hidden"
            options={[
              { id: 'list', label: 'List' },
              { id: 'map', label: 'Map' },
            ]}
            value={view}
            onChange={setView}
          />
        </div>

        {searches.length > 0 && (
          <div className="flex flex-wrap items-center gap-2 border-b border-line py-3 text-sm">
            <span className="text-muted">Tìm kiếm đã lưu:</span>
            {searches.slice(0, 4).map((s) => (
              <Link key={s.id} to={searchHref(s.search)} className="inline-flex h-10 items-center gap-1.5 border border-line-strong px-3 hover:border-ink">
                {s.alert && <BellRing className="size-3.5" aria-label="Alerts on" />}
                {s.name}
              </Link>
            ))}
            <Link to="/saved" className="link-line ml-1 inline-flex h-10 items-center">
              Manage
            </Link>
          </div>
        )}

        <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1.18fr)_minmax(0,1fr)]">
          <div ref={listRef} className={cx(view === 'map' && 'hidden lg:block')}>
            {results.length ? (
              <ul className="grid gap-x-5 gap-y-10 sm:grid-cols-2">
                {results.map((l) => (
                  <li key={l.id} data-listing={l.id}>
                    <ListingCard l={l} active={l.id === activeId} onHover={setActiveId} />
                  </li>
                ))}
              </ul>
            ) : (
              <EmptyState
                icon={<SearchX className="size-8" aria-hidden />}
                title="No properties match"
                body="Try a wider price band, another neighbourhood or fewer rooms. Or save this search and we will email you when one comes up."
                action={
                  <div className="flex flex-wrap gap-3">
                    <Button variant="solid" size="sm" onClick={() => apply({ ...DEFAULT_SEARCH, mode: applied.mode })}>
                      Xoá bộ lọc
                    </Button>
                    <Button variant="outline" size="sm" onClick={() => setSaveOpen(true)}>
                      Lưu tìm kiếm này
                    </Button>
                  </div>
                }
              />
            )}
          </div>
          <div className={cx('lg:sticky lg:top-4 lg:self-start', view === 'list' && 'hidden lg:block')}>
            <MapView listings={results} activeId={activeId} onSelect={selectPin} className="aspect-[4/5] w-full sm:aspect-[4/3] lg:aspect-auto lg:h-[calc(100svh-2rem)] lg:max-h-[52rem]" />
            {view === 'map' && (
              <p className="mt-3 flex items-center gap-2 text-sm text-muted lg:hidden">
                <MapIcon className="size-4" aria-hidden /> Bấm vào giá để xem trước căn nhà.
                <button type="button" onClick={() => setView('list')} className="link-line ml-auto inline-flex min-h-10 items-center gap-1 text-ink">
                  <List className="size-4" aria-hidden /> Show list
                </button>
              </p>
            )}
          </div>
        </div>
      </Container>

      <SaveSearchDialog open={saveOpen} onClose={() => setSaveOpen(false)} search={applied} />
    </>
  )
}

export function SaveSearchDialog({ open, onClose, search }: { open: boolean; onClose: () => void; search: SearchState }) {
  const { addSearch } = useStore()
  const toast = useToast()
  const [name, setName] = useState('')
  const [alert, setAlert] = useState(true)
  const [email, setEmail] = useState('')
  const [errors, setErrors] = useState<FieldErrors>({})
  const [sending, setSending] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (open) {
      setName(describeSearch(search).slice(0, 60))
      setErrors({})
      setError('')
    }
  }, [open, search])

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    const errs: FieldErrors = {}
    if (name.trim().length < 2) errs.name = 'Đặt tên cho tìm kiếm.'
    if (alert && !EMAIL_RE.test(email.trim())) errs.email = 'Nhập email nhận thông báo.'
    setErrors(errs)
    if (Object.keys(errs).length) return
    if (alert) {
      setSending(true)
      const res = await postJson('/api/alerts', { name: name.trim(), email: email.trim(), search })
      setSending(false)
      if (!res.ok) {
        setErrors(res.fieldErrors ?? {})
        setError(res.error)
        return
      }
    }
    addSearch({ name: name.trim(), search, alert, email: alert ? email.trim() : undefined })
    toast(alert ? 'Đã lưu tìm kiếm. Căn mới phù hợp sẽ được gửi vào email của bạn.' : 'Đã lưu tìm kiếm')
    onClose()
  }

  return (
    <Modal open={open} onClose={onClose} title="Lưu tìm kiếm này" description={describeSearch(search)}>
      <form noValidate onSubmit={submit} className="space-y-5">
        {error && <FormMessage tone="error">{error}</FormMessage>}
        <Field label="Name" error={errors.name}>
          {(p) => <Input value={name} maxLength={60} onChange={(e) => setName(e.target.value)} data-autofocus {...p} />}
        </Field>
        <Checkbox label="Email me when new homes match" checked={alert} onChange={(e) => setAlert(e.target.checked)} />
        {alert && (
          <Field label="Email" error={errors.email}>
            {(p) => <Input type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} {...p} />}
          </Field>
        )}
        <div className="flex justify-end gap-3 pt-2">
          <Button variant="ghost" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" loading={sending}>
            Save search
          </Button>
        </div>
      </form>
    </Modal>
  )
}

import { Bell, BellOff, Heart, Search, Trash2 } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router'

import { Button, ButtonLink, IconButton } from '../components/Button'
import { ListingCard } from '../components/Cards'
import { Container, EmptyState, Section } from '../components/Layout'
import { Modal } from '../components/Modal'
import { PageHero } from '../components/PageHero'
import { useToast } from '../components/Toast'
import { LISTINGS, SAVED } from '../content'
import { formatDate, plural } from '../lib/format'
import { describeSearch, runSearch, searchHref } from '../lib/search'
import { useStore, type SavedSearch } from '../lib/store'
import { useDocumentTitle } from '../lib/useDocumentTitle'

export function Saved() {
  useDocumentTitle('Saved')
  const { homes, searches, enquiries, updateSearch, removeSearch, clearAll } = useStore()
  const toast = useToast()
  const [confirm, setConfirm] = useState<SavedSearch | 'all' | null>(null)
  const saved = homes.map((id) => LISTINGS.find((l) => l.id === id)).filter((l) => !!l)
  const empty = !saved.length && !searches.length && !enquiries.length

  return (
    <>
      <PageHero
        title={SAVED.title}
        lead={SAVED.lead}
        aside={
          !empty && (
            <Button variant="outline" size="sm" onClick={() => setConfirm('all')}>
              Clear everything
            </Button>
          )
        }
      />
      <Section className="pt-10 sm:pt-14">
        <Container className="space-y-16">
          <section aria-labelledby="saved-homes">
            <h2 id="saved-homes" className="mb-6 text-2xl font-medium tracking-[-0.03em]">
              Homes <span className="text-muted tabular">({saved.length})</span>
            </h2>
            {saved.length ? (
              <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
                {saved.map((l) => (
                  <ListingCard key={l.id} l={l} />
                ))}
              </div>
            ) : (
              <EmptyState icon={<Heart className="size-8" aria-hidden />} title="No saved homes" body={SAVED.homesEmpty} action={<ButtonLink to="/search">Browse listings</ButtonLink>} />
            )}
          </section>

          <section aria-labelledby="saved-searches">
            <h2 id="saved-searches" className="mb-6 text-2xl font-medium tracking-[-0.03em]">
              Searches <span className="text-muted tabular">({searches.length})</span>
            </h2>
            {searches.length ? (
              <ul className="border-t border-ink">
                {searches.map((s) => {
                  const n = runSearch(s.search).length
                  return (
                    <li key={s.id} className="flex flex-wrap items-center gap-x-6 gap-y-2 border-b border-line-strong py-4">
                      <div className="min-w-0 flex-1">
                        <Link to={searchHref(s.search)} className="link-line text-lg font-medium">
                          {s.name}
                        </Link>
                        <p className="text-sm text-muted">
                          {describeSearch(s.search)}. {plural(n, 'match', 'matches')} now. Saved {formatDate(s.createdAt)}.
                        </p>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        aria-pressed={s.alert}
                        onClick={() => {
                          updateSearch(s.id, { alert: !s.alert })
                          toast(s.alert ? 'Alerts off for this search' : s.email ? `Alerts on, to ${s.email}` : 'Alerts on')
                        }}
                      >
                        {s.alert ? <Bell className="size-4" aria-hidden /> : <BellOff className="size-4" aria-hidden />}
                        {s.alert ? 'Alerts on' : 'Alerts off'}
                      </Button>
                      <ButtonLink to={searchHref(s.search)} variant="outline" size="sm">
                        <Search className="size-4" aria-hidden /> Run
                      </ButtonLink>
                      <IconButton aria-label={`Delete ${s.name}`} size="sm" onClick={() => setConfirm(s)}>
                        <Trash2 className="size-4" />
                      </IconButton>
                    </li>
                  )
                })}
              </ul>
            ) : (
              <EmptyState icon={<Search className="size-8" aria-hidden />} title="No saved searches" body={SAVED.searchesEmpty} action={<ButtonLink to="/search">Start a search</ButtonLink>} />
            )}
          </section>

          <section aria-labelledby="saved-enquiries">
            <h2 id="saved-enquiries" className="mb-6 text-2xl font-medium tracking-[-0.03em]">
              {SAVED.enquiriesTitle}
            </h2>
            {enquiries.length ? (
              <ul className="border-t border-ink">
                {enquiries.map((e) => (
                  <li key={e.reference} className="grid gap-1 border-b border-line-strong py-4 sm:grid-cols-[10rem_1fr_auto] sm:gap-6">
                    <span className="text-sm font-medium tabular">{e.reference}</span>
                    <span>
                      {e.subject}
                      <span className="block text-sm text-muted">
                        To {e.to}
                        {e.when ? `, viewing ${e.when}` : ''}
                      </span>
                    </span>
                    <span className="text-sm text-muted">{formatDate(e.createdAt)}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-muted">{SAVED.enquiriesEmpty}</p>
            )}
          </section>
        </Container>
      </Section>

      <Modal
        open={!!confirm}
        onClose={() => setConfirm(null)}
        title={confirm === 'all' ? 'Clear everything saved?' : 'Delete this search?'}
        description={confirm === 'all' ? 'Saved homes, searches and your enquiry list will be removed from this device.' : confirm ? `“${confirm.name}” and its alerts will be removed.` : undefined}
      >
        <div className="flex justify-end gap-3">
          <Button variant="ghost" onClick={() => setConfirm(null)} data-autofocus>
            Keep
          </Button>
          <Button
            onClick={() => {
              if (confirm === 'all') {
                clearAll()
                toast('Cleared')
              } else if (confirm) {
                removeSearch(confirm.id)
                toast('Search deleted')
              }
              setConfirm(null)
            }}
          >
            {confirm === 'all' ? 'Clear everything' : 'Delete search'}
          </Button>
        </div>
      </Modal>
    </>
  )
}

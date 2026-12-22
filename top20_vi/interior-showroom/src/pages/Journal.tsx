import { useSearchParams } from 'react-router'

import { Chip } from '../components/Chip'
import { PageHeader } from '../components/PageHeader'
import { PostCard } from '../components/PostCard'
import { POSTS } from '../content'
import { useDocumentTitle } from '../lib/useDocumentTitle'

const CATS = ['Spaces', 'Materials', 'Studio'] as const

export function Journal() {
  useDocumentTitle('Journal')
  const [params, setParams] = useSearchParams()
  const cat = params.get('topic') ?? ''
  const list = POSTS.filter((p) => !cat || p.category === cat)
  const [lead, ...rest] = list
  const setCat = (c: string) => setParams(c ? { topic: c } : {}, { replace: true, preventScrollReset: true })
  return (
    <>
      <PageHeader
        eyebrow="Journal"
        title={['Notes from', 'the {S}tudio']}
        lede="Short essays on light, material and living with fewer, better things."
        aside={
          <div role="group" aria-label="Filter by topic" className="flex flex-wrap gap-2">
            <Chip active={!cat} onClick={() => setCat('')}>
              All
            </Chip>
            {CATS.map((c) => (
              <Chip key={c} active={cat === c} onClick={() => setCat(cat === c ? '' : c)}>
                {c}
              </Chip>
            ))}
          </div>
        }
      />
      <section aria-label="Articles" className="container-page pb-28">
        {lead && <PostCard post={lead} ratio="16 / 8" large className="border-t border-line pt-10" />}
        <div className="mt-16 grid gap-x-8 gap-y-16 md:grid-cols-2 lg:grid-cols-3">
          {rest.map((p) => (
            <PostCard key={p.slug} post={p} />
          ))}
        </div>
      </section>
    </>
  )
}

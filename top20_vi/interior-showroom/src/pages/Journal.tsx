import { useSearchParams } from 'react-router'

import { Chip } from '../components/Chip'
import { PageHeader } from '../components/PageHeader'
import { PostCard } from '../components/PostCard'
import { POSTS } from '../content'
import { useDocumentTitle } from '../lib/useDocumentTitle'

const CATS = ['Spaces', 'Materials', 'Studio'] as const

export function Journal() {
  useDocumentTitle('Tạp chí')
  const [params, setParams] = useSearchParams()
  const cat = params.get('topic') ?? ''
  const list = POSTS.filter((p) => !cat || p.category === cat)
  const [lead, ...rest] = list
  const setCat = (c: string) => setParams(c ? { topic: c } : {}, { replace: true, preventScrollReset: true })
  return (
    <>
      <PageHeader
        eyebrow="Tạp chí"
        title={['Notes from', 'the {S}tudio']}
        lede="Bài viết ngắn về ánh sáng, vật liệu và sống với ít món hơn nhưng kỹ hơn."
        aside={
          <div role="group" aria-label="Lọc theo chủ đề" className="flex flex-wrap gap-2">
            <Chip active={!cat} onClick={() => setCat('')}>
              Tất cả
            </Chip>
            {CATS.map((c) => (
              <Chip key={c} active={cat === c} onClick={() => setCat(cat === c ? '' : c)}>
                {c}
              </Chip>
            ))}
          </div>
        }
      />
      <section aria-label="Bài viết" className="container-page pb-28">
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

import { ArrowLeft } from 'lucide-react'
import { Link, useParams } from 'react-router'

import { Eyebrow } from '../components/Display'
import { Photo } from '../components/Photo'
import { PostCard } from '../components/PostCard'
import { POSTS } from '../content'
import { formatDate } from '../lib/format'
import { useDocumentTitle } from '../lib/useDocumentTitle'
import { NotFound } from './NotFound'

export function Article() {
  const { slug } = useParams()
  const post = POSTS.find((p) => p.slug === slug)
  useDocumentTitle(post?.title ?? 'Không tìm thấy')
  if (!post) return <NotFound />
  const more = POSTS.filter((p) => p.slug !== post.slug).slice(0, 2)
  return (
    <article>
      <header className="container-page max-w-4xl pt-10 pb-12 text-center lg:pt-16">
        <Link to="/journal" className="inline-flex min-h-11 items-center gap-2 label-track text-muted hover:text-ink">
          <ArrowLeft className="size-4" strokeWidth={1.5} aria-hidden /> Tạp chí
        </Link>
        <Eyebrow className="mt-8">
          {post.category} · <time dateTime={post.date}>{formatDate(post.date)}</time> · {post.minutes} min read
        </Eyebrow>
        <h1 className="mt-5 font-display text-[clamp(2.5rem,1.4rem+4vw,5.5rem)] text-balance">{post.title}</h1>
        <p className="mx-auto mt-6 max-w-xl text-[17px] leading-relaxed text-ink-2">{post.excerpt}</p>
      </header>
      <div className="container-page">
        <Photo src={post.image} alt="" ratio="16 / 8" loading="eager" />
      </div>
      <div className="container-page max-w-[44rem] py-20">
        {post.body.map((b, i) => (
          <div key={i} className="mt-8 first:mt-0">
            {b.heading && <h2 className="mb-3 font-serif text-[1.5rem] uppercase">{b.heading}</h2>}
            <p className={i === 0 ? 'text-[19px] leading-relaxed text-ink first-letter:float-left first-letter:mr-3 first-letter:font-script first-letter:text-[4.5rem] first-letter:leading-[0.9]' : 'text-[17px] leading-relaxed text-ink-2'}>{b.text}</p>
          </div>
        ))}
      </div>
      <section aria-labelledby="more-title" className="border-t border-line bg-linen">
        <div className="container-page py-20">
          <h2 id="more-title" className="font-display text-[clamp(1.75rem,1.3rem+1.4vw,2.5rem)]">
            Đọc tiếp
          </h2>
          <div className="mt-10 grid gap-10 md:grid-cols-2">
            {more.map((p) => (
              <PostCard key={p.slug} post={p} />
            ))}
          </div>
        </div>
      </section>
    </article>
  )
}

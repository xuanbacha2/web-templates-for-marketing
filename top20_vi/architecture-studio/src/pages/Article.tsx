import { ArrowLeft, Link2 } from 'lucide-react'
import { Link, useParams } from 'react-router'

import { BracketLabel } from '../components/BracketLink'
import { Button } from '../components/Button'
import { Tag } from '../components/Chip'
import { Photo } from '../components/Photo'
import { PostCard } from '../components/PostCard'
import { useToast } from '../components/Toast'
import { POSTS } from '../content'
import { formatDate } from '../lib/format'
import { useDocumentTitle } from '../lib/useDocumentTitle'
import { NotFound } from './NotFound'

export function Article() {
  const { slug } = useParams()
  const post = POSTS.find((p) => p.slug === slug)
  useDocumentTitle(post?.title ?? 'Không tìm thấy trang')
  const toast = useToast()
  if (!post) return <NotFound />
  const related = POSTS.filter((p) => p.slug !== post.slug).slice(0, 3)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href)
      toast('Đã chép link')
    } catch {
      toast('Chép địa chỉ trên thanh trình duyệt')
    }
  }
  return (
    <article>
      <header className="container-page pt-12 pb-10 md:pt-16">
        <Link to="/journal" className="link-underline inline-flex min-h-10 items-center gap-2 text-sm text-muted hover:text-ink">
          <ArrowLeft className="size-4" aria-hidden /> Journal
        </Link>
        <div className="mt-8 flex flex-wrap items-center gap-3 text-sm text-muted">
          <Tag tone={post.category === 'Award' ? 'signal' : 'outline'} size="sm">
            {post.category}
          </Tag>
          <time dateTime={post.date}>{formatDate(post.date)}</time>
          <span>{post.minutes} min read</span>
        </div>
        <h1 className="mt-6 max-w-5xl font-display text-[clamp(2.5rem,1.2rem+4.5vw,5.5rem)] leading-[0.92] text-balance">{post.title}</h1>
      </header>
      <div className="container-page">
        <Photo photo={post.photo} grade className="aspect-[21/9] rounded-[var(--radius-lg)]" />
      </div>
      <div className="container-page grid gap-10 py-16 lg:grid-cols-[1fr_2fr]">
        <aside className="flex flex-col items-start gap-4">
          <BracketLabel>Góc nghề Mộc Lan</BracketLabel>
          <Button variant="outline" size="sm" icon={<Link2 className="size-4" aria-hidden />} onClick={copy}>
            Chép link
          </Button>
        </aside>
        <div className="max-w-2xl">
          <p className="font-display text-[clamp(1.5rem,1.2rem+1vw,2.1rem)] leading-[1.15] tracking-[-0.035em] normal-case">{post.excerpt}</p>
          <div className="mt-8 space-y-6 text-[18px] leading-[1.7] text-ink-2">
            {post.body.map((b) => (
              <p key={b.slice(0, 24)}>{b}</p>
            ))}
          </div>
        </div>
      </div>
      <section aria-labelledby="more" className="border-t border-line">
        <div className="container-page py-16">
          <h2 id="more" className="font-display text-[clamp(2rem,1.5rem+1.5vw,3rem)]">
            Đọc thêm trong góc nghề
          </h2>
          <div className="mt-10 grid gap-x-6 gap-y-12 md:grid-cols-3">
            {related.map((p) => (
              <PostCard key={p.slug} post={p} />
            ))}
          </div>
        </div>
      </section>
    </article>
  )
}

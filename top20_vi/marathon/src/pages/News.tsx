import { ChevronLeft } from 'lucide-react'
import { Link, useParams } from 'react-router'

import { ButtonLink } from '../components/Button'
import { AnnouncementCard, NewsCard } from '../components/Cards'
import { EmptyState, SectionTitle } from '../components/Layout'
import { PageSheet, TopSheet } from '../components/TopSheet'
import { ANNOUNCEMENTS, NEWS } from '../content'
import { formatDate } from '../lib/format'
import { useDocumentTitle } from '../lib/useDocumentTitle'

export function NewsIndex() {
  useDocumentTitle('Tin tức đường chạy')
  return (
    <>
      <TopSheet>
        <div className="px-2 py-8 sm:py-10">
          <SectionTitle>Tin tức đường chạy</SectionTitle>
          <p className="mx-auto mt-2 max-w-lg text-center text-sm text-muted">Tường thuật mùa giải, nâng cấp cung đường Thủ Thiêm và thông báo mở cổng BIB.</p>
        </div>
        <ul className="grid gap-4 sm:grid-cols-3">
          {NEWS.map((n) => (
            <li key={n.slug}>
              <NewsCard to={`/news/${n.slug}`} image={n.image} alt={n.alt} label={n.label} title={n.title} />
              <h2 className="mt-3 px-1 font-semibold">
                <Link to={`/news/${n.slug}`} className="hover:text-iris-ink hover:underline">
                  {n.title}
                </Link>
              </h2>
              <p className="mt-1 px-1 text-[0.85rem] text-muted">{n.dek}</p>
            </li>
          ))}
        </ul>
      </TopSheet>
      <PageSheet className="space-y-4 p-4">
        <h2 className="sr-only">Thông báo mới</h2>
        {ANNOUNCEMENTS.map((a, i) => (
          <AnnouncementCard key={a.title} {...a} featured={i === 0} />
        ))}
      </PageSheet>
    </>
  )
}

export function NewsArticle() {
  const { slug } = useParams()
  const article = NEWS.find((n) => n.slug === slug)
  useDocumentTitle(article?.title ?? 'Không tìm thấy bài viết')
  if (!article)
    return (
      <TopSheet>
        <EmptyState className="my-6" title="Không tìm thấy bài viết này" body="Liên kết có thể đã thay đổi. Toàn bộ bài viết hiện nằm trong mục Tin tức." action={<ButtonLink to="/news">Xem tất cả tin tức</ButtonLink>} />
      </TopSheet>
    )
  const more = NEWS.filter((n) => n.slug !== article.slug)
  return (
    <>
      <TopSheet>
        <article className="grid gap-6 lg:grid-cols-[420px_1fr] lg:gap-10">
          <img src={article.image} alt={article.alt} className="aspect-[4/5] w-full rounded-[var(--radius-lg)] object-cover" />
          <div className="py-2 lg:py-8">
            <Link to="/news" className="inline-flex min-h-10 items-center gap-1 text-sm font-medium text-iris-ink hover:underline">
              <ChevronLeft aria-hidden className="size-4" /> Tất cả tin tức
            </Link>
            <p className="mt-4 text-[0.75rem] font-semibold tracking-[0.18em] text-iris-ink uppercase">
              {article.label} · <time dateTime={article.date}>{formatDate(article.date)}</time>
            </p>
            <h1 className="mt-3 text-[1.9rem] leading-[1.15] font-semibold sm:text-[2.5rem]">{article.title}</h1>
            <p className="mt-4 text-[1.05rem] leading-relaxed text-ink">{article.dek}</p>
            <div className="mt-6 max-w-2xl space-y-4 text-[0.95rem] leading-[1.75] text-muted">
              {article.body.map((p) => (
                <p key={p.slice(0, 20)}>{p}</p>
              ))}
            </div>
          </div>
        </article>
      </TopSheet>
      <PageSheet labelledBy="more-h" className="p-5 sm:p-8">
        <h2 id="more-h" className="text-[1.4rem] font-semibold">Bài viết khác</h2>
        <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:max-w-3xl">
          {more.map((n) => (
            <li key={n.slug}>
              <NewsCard to={`/news/${n.slug}`} image={n.image} alt={n.alt} label={n.label} title={n.title} className="aspect-[4/3]" />
            </li>
          ))}
        </ul>
      </PageSheet>
    </>
  )
}

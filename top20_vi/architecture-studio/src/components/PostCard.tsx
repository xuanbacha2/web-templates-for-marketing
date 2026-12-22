import { Link } from 'react-router'

import type { Post } from '../content'
import { cx } from '../lib/cx'
import { formatDate } from '../lib/format'
import { Tag } from './Chip'
import { Photo } from './Photo'

export function PostCard({ post, size = 'md', className }: { post: Post; size?: 'md' | 'lg'; className?: string }) {
  return (
    <article className={cx('group/post relative flex flex-col', size === 'lg' && 'lg:grid lg:grid-cols-[1.3fr_1fr] lg:items-end lg:gap-10', className)}>
      <Photo
        photo={post.photo}
        alt=""
        grade
        className={cx('rounded-[var(--radius-md)]', size === 'lg' ? 'aspect-[16/10]' : 'aspect-[4/3]')}
        imgClassName="transition-transform duration-[900ms] ease-[var(--ease-out-soft)] group-hover/post:scale-[1.04]"
      />
      <div className={cx('mt-5', size === 'lg' && 'lg:mt-0')}>
        <div className="flex items-center gap-3 text-[13px] text-muted">
          <Tag tone={post.category === 'Award' ? 'signal' : 'outline'} size="sm">
            {post.category}
          </Tag>
          <time dateTime={post.date}>{formatDate(post.date)}</time>
          <span>{post.minutes} min read</span>
        </div>
        <h3 className={cx('mt-3 font-display normal-case tracking-[-0.035em] text-balance', size === 'lg' ? 'text-[clamp(2rem,1.4rem+2vw,3.25rem)]' : 'text-[clamp(1.4rem,1.2rem+0.6vw,1.75rem)]')}>
          <Link to={`/journal/${post.slug}`} className="inline-flex min-h-10 items-center after:absolute after:inset-0 after:content-[''] group-hover/post:underline focus-visible:outline-none">
            {post.title}
          </Link>
        </h3>
        <p className="mt-3 text-[15px] leading-relaxed text-muted">{post.excerpt}</p>
      </div>
      <span aria-hidden className="pointer-events-none absolute -inset-2 rounded-[var(--radius-lg)] outline-2 outline-transparent group-has-[a:focus-visible]/post:outline-ink" />
    </article>
  )
}

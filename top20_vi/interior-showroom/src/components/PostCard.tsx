import { Link } from 'react-router'

import type { Post } from '../content'
import { cx } from '../lib/cx'
import { formatDate } from '../lib/format'
import { Photo } from './Photo'

export function PostCard({ post, ratio = '4 / 3', className, large }: { post: Post; ratio?: string; className?: string; large?: boolean }) {
  return (
    <article className={cx('group/po relative', className)}>
      <Photo src={post.image} alt="" ratio={ratio} imgClassName="transition-transform duration-[1.4s] ease-[var(--ease-out-soft)] group-hover/po:scale-[1.035]" />
      <p className="mt-5 label-track text-muted">
        {post.category} · <time dateTime={post.date}>{formatDate(post.date)}</time>
      </p>
      <h3 className={cx('mt-3 font-display', large ? 'text-[clamp(1.75rem,1.3rem+1.4vw,2.5rem)]' : 'text-[1.5rem]')}>
        <Link to={`/journal/${post.slug}`} className="stretched after:absolute after:inset-0 focus-visible:outline-none [&:focus-visible]:after:outline-2 [&:focus-visible]:after:outline-offset-4 [&:focus-visible]:after:outline-ink">
          {post.title}
        </Link>
      </h3>
      <p className="mt-3 max-w-prose text-[15px] text-muted">{post.excerpt}</p>
    </article>
  )
}

import { Heart } from 'lucide-react'

import { cx } from '../lib/cx'
import { toggleShortlist, useStore } from '../lib/store'
import { useToast } from './Toast'

export function ShortlistButton({ slug, name, className, force, withLabel }: { slug: string; name: string; className?: string; force?: string; withLabel?: boolean }) {
  const saved = useStore((s) => s.shortlist.includes(slug))
  const toast = useToast()
  return (
    <button
      type="button"
      aria-pressed={saved}
      aria-label={withLabel ? undefined : saved ? `Bỏ lưu ${name}` : `Lưu ${name} vào danh sách quan tâm`}
      data-force={force}
      onClick={() => {
        toggleShortlist(slug)
        toast(saved ? `Đã bỏ ${name} khỏi danh sách quan tâm` : `Đã lưu ${name} vào danh sách quan tâm`)
      }}
      className={cx(
        'inline-flex h-11 items-center justify-center gap-2 bg-shell/95 text-ink backdrop-blur transition-[background-color,transform] duration-200 hov:bg-shell press:scale-95',
        withLabel ? 'border border-line px-4 text-[15px] hov:border-ink' : 'w-11',
        className,
      )}
    >
      <Heart aria-hidden strokeWidth={1.6} className={cx('size-[18px] transition-colors', saved && 'fill-ink')} />
      {withLabel && (saved ? 'Đã lưu' : 'Lưu tàu')}
    </button>
  )
}

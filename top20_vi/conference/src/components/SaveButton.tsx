import { Bookmark, BookmarkCheck } from 'lucide-react'
import { motion } from 'motion/react'

import { cx } from '../lib/cx'
import { useStore } from '../lib/store'
import { useToast } from './Toast'

/** Adds or removes a session from "Lịch của tôi" (localStorage). */
export function SaveButton({ id, title, variant = 'icon', force }: { id: string; title: string; variant?: 'icon' | 'full'; force?: 'hover' | 'focus' }) {
  const { isSaved, toggleSaved } = useStore()
  const toast = useToast()
  const saved = isSaved(id)
  const onClick = () => {
    const now = toggleSaved(id)
    toast(now ? 'Added to Lịch của tôi' : 'Bỏd from Lịch của tôi')
  }
  const Icon = saved ? BookmarkCheck : Bookmark
  return (
    <button
      type="button"
      aria-pressed={saved}
      aria-label={variant === 'icon' ? `${saved ? 'Bỏ' : 'Save'} “${title}” ${saved ? 'from' : 'to'} Lịch của tôi` : undefined}
      data-force={force}
      onClick={onClick}
      className={cx(
        'inline-flex shrink-0 items-center justify-center gap-2 rounded-full border-2 font-semibold transition-colors duration-[var(--duration-fast)] active:scale-95 data-[force=focus]:outline-3 data-[force=focus]:outline-offset-3 data-[force=focus]:outline-cobalt',
        variant === 'icon' ? 'size-11' : 'h-11 px-5 text-sm',
        saved ? 'border-ink bg-lime text-ink' : 'border-ink/20 bg-paper text-ink hover:border-ink data-[force=hover]:border-ink',
      )}
    >
      <motion.span key={String(saved)} initial={{ scale: 0.4 }} animate={{ scale: 1 }} transition={{ type: 'spring', bounce: 0.6, duration: 0.4 }}>
        <Icon aria-hidden className="size-[18px]" />
      </motion.span>
      {variant === 'full' && <span>{saved ? 'Đã có trong lịch' : 'Thêm vào lịch của tôi'}</span>}
    </button>
  )
}

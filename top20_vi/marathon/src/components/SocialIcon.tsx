import { AtSign, Camera, Play, ThumbsUp } from 'lucide-react'

import { cx } from '../lib/cx'

// Generic glyphs (not platform logos) in a filled disc.
const ICONS = { instagram: Camera, facebook: ThumbsUp, twitter: AtSign, youtube: Play }

export function SocialIcon({ id, className, tone = 'iris' }: { id: keyof typeof ICONS; className?: string; tone?: 'iris' | 'white' }) {
  const Icon = ICONS[id]
  return (
    <span aria-hidden className={cx('grid size-[22px] place-items-center rounded-full', tone === 'iris' ? 'bg-iris text-white' : 'bg-white text-iris', className)}>
      <Icon className="size-3" strokeWidth={2.4} />
    </span>
  )
}

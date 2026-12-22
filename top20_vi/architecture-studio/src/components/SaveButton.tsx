import { Bookmark } from 'lucide-react'

import { useSaved } from '../lib/saved'
import { IconButton } from './Button'
import { useToast } from './Toast'

/** Pins a project to the visitor's saved list (kept in localStorage). */
export function SaveButton({ slug, name, tone = 'default', force }: { slug: string; name: string; tone?: 'default' | 'glass'; force?: 'hover' | 'focus' | 'pressed' }) {
  const { isSaved, toggle } = useSaved()
  const toast = useToast()
  const saved = isSaved(slug)
  return (
    <IconButton
      tone={tone}
      size="sm"
      force={force}
      aria-label={saved ? `Remove ${name} from saved` : `Save ${name}`}
      aria-pressed={saved}
      onClick={(e) => {
        e.preventDefault()
        e.stopPropagation()
        const added = toggle(slug)
        toast(added ? `${name} saved` : `${name} removed from saved`)
      }}
    >
      <Bookmark className="size-4" fill={saved ? 'currentColor' : 'none'} aria-hidden />
    </IconButton>
  )
}

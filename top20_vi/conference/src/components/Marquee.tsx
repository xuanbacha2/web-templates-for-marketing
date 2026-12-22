import { Asterisk } from 'lucide-react'

/** Endless ticker band. Pauses on hover; reduced motion stops it. */
export function Marquee({ items, tone = 'lime' }: { items: string[]; tone?: 'lime' | 'pink' }) {
  const row = [...items, ...items]
  return (
    <div className={`group overflow-hidden border-y-2 border-ink py-3 ${tone === 'lime' ? 'bg-lime' : 'bg-pink'}`}>
      <div className="flex w-max animate-marquee gap-8 group-hover:[animation-play-state:paused]" aria-hidden>
        {row.map((t, i) => (
          <span key={i} className="display flex items-center gap-8 text-[1.6rem] text-ink sm:text-[2rem]">
            {t}
            <Asterisk className="size-6" strokeWidth={3} />
          </span>
        ))}
      </div>
      <p className="sr-only">{items.join(', ')}</p>
    </div>
  )
}

import { Plus } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useId, useState, type ReactNode } from 'react'

import { cx } from '../lib/cx'

export function Accordion({ items, defaultOpen }: { items: { id: string; title: ReactNode; meta?: ReactNode; body: ReactNode }[]; defaultOpen?: string }) {
  const [open, setOpen] = useState<string | null>(defaultOpen ?? null)
  return (
    <div className="border-t border-ink">
      {items.map((it) => (
        <AccordionItem key={it.id} {...it} open={open === it.id} onToggle={() => setOpen(open === it.id ? null : it.id)} />
      ))}
    </div>
  )
}

function AccordionItem({ title, meta, body, open, onToggle }: { title: ReactNode; meta?: ReactNode; body: ReactNode; open: boolean; onToggle: () => void }) {
  const id = useId()
  return (
    <div className="border-b border-line-strong">
      <h3>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={`${id}-panel`}
          onClick={onToggle}
          className="flex min-h-16 w-full items-center gap-4 py-4 text-left"
        >
          <span className="flex-1 text-xl font-medium tracking-[-0.02em] sm:text-2xl">{title}</span>
          {meta && <span className="hidden text-sm text-muted sm:block">{meta}</span>}
          <Plus className={cx('size-5 shrink-0 transition-transform duration-300', open && 'rotate-45')} aria-hidden />
        </button>
      </h3>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={`${id}-panel`}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="pb-6">{body}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

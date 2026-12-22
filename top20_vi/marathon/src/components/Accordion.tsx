import { ChevronDown } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useId, useState, type ReactNode } from 'react'

import { cx } from '../lib/cx'

export type AccordionItem = { id: string; title: ReactNode; body: ReactNode }

/** FAQ-style disclosure list: white cards, iris disc on the open one. */
export function Accordion({ items, defaultOpen, single = true, className, force }: { items: AccordionItem[]; defaultOpen?: string[]; single?: boolean; className?: string; force?: 'hover' | 'focus' }) {
  const [open, setOpen] = useState<string[]>(defaultOpen ?? [])
  const base = useId()
  const toggle = (id: string) => setOpen((o) => (o.includes(id) ? o.filter((x) => x !== id) : single ? [id] : [...o, id]))
  return (
    <div className={cx('flex flex-col gap-3', className)}>
      {items.map((item, i) => {
        const isOpen = open.includes(item.id)
        const hid = `${base}-${i}-h`
        const pid = `${base}-${i}-p`
        return (
          <div key={item.id} className={cx('rounded-[var(--radius-sm)] bg-white shadow-[var(--shadow-card)] transition-shadow', isOpen && 'shadow-[var(--shadow-raise)]')}>
            <h3 className="m-0">
              <button
                id={hid}
                type="button"
                aria-expanded={isOpen}
                aria-controls={pid}
                data-force={i === 0 ? force : undefined}
                onClick={() => toggle(item.id)}
                className="group flex min-h-15 w-full items-center justify-between gap-4 rounded-[var(--radius-sm)] px-4 py-4 text-left text-[0.95rem] font-medium text-ink hover:text-iris-ink data-[force=hover]:text-iris-ink data-[force=focus]:outline-3 data-[force=focus]:outline-iris-deep sm:px-5"
              >
                {item.title}
                <span aria-hidden className={cx('grid size-6 shrink-0 place-items-center rounded-full border transition-[transform,background-color] duration-[var(--duration-base)] ease-[var(--ease-out-soft)]', isOpen ? 'rotate-180 border-iris bg-iris text-white' : 'border-[#9a9cb6] text-muted group-hover:border-iris')}>
                  <ChevronDown className="size-3.5" strokeWidth={2.5} />
                </span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div id={pid} role="region" aria-labelledby={hid} initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }} className="overflow-hidden">
                  <div className="px-4 pb-4 text-[0.85rem] leading-relaxed text-muted sm:px-5">{item.body}</div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )
      })}
    </div>
  )
}

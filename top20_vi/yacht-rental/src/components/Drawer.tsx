import { X } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useId, useRef, type ReactNode } from 'react'

import { useFocusTrap } from './useFocusTrap'

/** A full-height side sheet: the phone menu and the collection filters. */
export function Drawer({ open, onClose, title, children, footer, side = 'right' }: { open: boolean; onClose: () => void; title: string; children: ReactNode; footer?: ReactNode; side?: 'left' | 'right' }) {
  const ref = useRef<HTMLDivElement>(null)
  const titleId = useId()
  useFocusTrap(ref, open, onClose)
  const x = side === 'right' ? '100%' : '-100%'
  return (
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-[70]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <div aria-hidden className="absolute inset-0 bg-ink/45" onClick={onClose} />
          <motion.div
            ref={ref}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            className={`absolute inset-y-0 ${side === 'right' ? 'right-0' : 'left-0'} flex w-[min(420px,100%)] flex-col bg-paper shadow-float`}
            initial={{ x }}
            animate={{ x: 0 }}
            exit={{ x }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex h-[72px] shrink-0 items-center justify-between border-b border-line px-5">
              <h2 id={titleId} className="text-[18px] font-medium text-ink">
                {title}
              </h2>
              <button type="button" onClick={onClose} aria-label="Đóng" className="-mr-2 grid size-11 place-items-center text-muted hov:text-ink">
                <X aria-hidden className="size-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto px-5 py-6">{children}</div>
            {footer && <div className="shrink-0 border-t border-line bg-paper px-5 py-4">{footer}</div>}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

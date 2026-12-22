import { X } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useId, useRef, type ReactNode } from 'react'

import { cx } from '../lib/cx'
import { useFocusTrap } from './useFocusTrap'

export function Modal({ open, onClose, title, children, footer, wide }: { open: boolean; onClose: () => void; title: string; children: ReactNode; footer?: ReactNode; wide?: boolean }) {
  const ref = useRef<HTMLDivElement>(null)
  const titleId = useId()
  useFocusTrap(ref, open, onClose)
  return (
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-[80] grid place-items-center overflow-y-auto p-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <div aria-hidden className="fixed inset-0 bg-ink/55 backdrop-blur-[2px]" onClick={onClose} />
          <motion.div
            ref={ref}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            className={cx('relative w-full bg-shell p-6 shadow-float sm:p-8', wide ? 'max-w-[960px]' : 'max-w-[520px]')}
            initial={{ y: 16, opacity: 0.6 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 8, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex items-start justify-between gap-4">
              <h2 id={titleId} className="font-serif text-[30px] leading-tight text-ink">
                {title}
              </h2>
              <button type="button" onClick={onClose} aria-label="Đóng" className="-mt-1 -mr-2 grid size-10 shrink-0 place-items-center text-muted transition-colors hov:bg-paper hov:text-ink">
                <X aria-hidden className="size-5" />
              </button>
            </div>
            <div className="mt-4 text-[15px] leading-relaxed text-muted">{children}</div>
            {footer && <div className="mt-7 flex flex-wrap justify-end gap-3">{footer}</div>}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

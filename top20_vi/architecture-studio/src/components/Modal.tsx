import { X } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useId, useRef, type ReactNode } from 'react'
import { createPortal } from 'react-dom'

import { cx } from '../lib/cx'
import { IconButton } from './Button'

const FOCUSABLE = 'a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])'

/** Traps Tab inside `ref`, closes on Escape and restores focus on close. */
export function useFocusTrap(open: boolean, ref: React.RefObject<HTMLElement | null>, onĐóng: () => void) {
  const onĐóngRef = useRef(onĐóng)
  onĐóngRef.current = onĐóng
  useEffect(() => {
    if (!open) return
    const previous = document.activeElement as HTMLElement | null
    const el = ref.current
    const first = el?.querySelector<HTMLElement>('[data-autofocus]') ?? el?.querySelector<HTMLElement>(FOCUSABLE)
    ;(first ?? el)?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation()
        onĐóngRef.current()
        return
      }
      if (e.key !== 'Tab' || !el) return
      const items = Array.from(el.querySelectorAll<HTMLElement>(FOCUSABLE)).filter((n) => n.offsetParent !== null)
      if (!items.length) return
      const head = items[0]
      const tail = items[items.length - 1]
      if (!el.contains(document.activeElement)) {
        e.preventDefault()
        head.focus()
      } else if (e.shiftKey && document.activeElement === head) {
        e.preventDefault()
        tail.focus()
      } else if (!e.shiftKey && document.activeElement === tail) {
        e.preventDefault()
        head.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    const overflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = overflow
      previous?.focus?.()
    }
  }, [open, ref])
}

export function Modal({
  open,
  onĐóng,
  title,
  description,
  children,
  className,
}: {
  open: boolean
  onĐóng: () => void
  title: string
  description?: string
  children: ReactNode
  className?: string
}) {
  return createPortal(
    <AnimatePresence>{open && <ModalPanel {...{ onĐóng, title, description, className }}>{children}</ModalPanel>}</AnimatePresence>,
    document.body,
  )
}

function ModalPanel({ onĐóng, title, description, children, className }: Omit<Parameters<typeof Modal>[0], 'open'>) {
  const ref = useRef<HTMLDivElement>(null)
  const id = useId()
  useFocusTrap(true, ref, onĐóng)
  return (
    <div className="fixed inset-0 z-[80] flex items-end justify-center sm:items-center sm:p-6">
      <motion.div className="absolute inset-0 bg-night/60 backdrop-blur-[3px]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onĐóng} />
      <motion.div
        ref={ref}
        role="dialog"
        aria-modal="true"
        aria-labelledby={`${id}-title`}
        aria-describedby={description ? `${id}-desc` : undefined}
        tabIndex={-1}
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 18 }}
        transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
        className={cx(
          'relative max-h-[92svh] w-full overflow-y-auto rounded-t-[var(--radius-lg)] bg-paper p-6 shadow-[var(--shadow-float)] focus:outline-none sm:max-w-xl sm:rounded-[var(--radius-lg)] sm:p-9',
          className,
        )}
      >
        <div className="mb-6 flex items-start justify-between gap-4">
          <div>
            <h2 id={`${id}-title`} className="font-display text-[2rem] sm:text-[2.5rem]">
              {title}
            </h2>
            {description && (
              <p id={`${id}-desc`} className="mt-2 text-sm text-muted">
                {description}
              </p>
            )}
          </div>
          <IconButton aria-label="Đóng" size="sm" onClick={onĐóng} className="-mt-1 -mr-1">
            <X className="size-4" />
          </IconButton>
        </div>
        {children}
      </motion.div>
    </div>
  )
}

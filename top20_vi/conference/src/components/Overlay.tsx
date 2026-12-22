import { X } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useId, useRef, type ReactNode } from 'react'
import { createPortal } from 'react-dom'

import { cx } from '../lib/cx'
import { IconButton } from './Button'

const FOCUSABLE = 'a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])'

/** Traps Tab inside `ref`, closes on Escape, locks scroll and restores focus on close. */
export function useFocusTrap(open: boolean, ref: React.RefObject<HTMLElement | null>, onClose: () => void) {
  const onCloseRef = useRef(onClose)
  onCloseRef.current = onClose
  useEffect(() => {
    if (!open) return
    const previous = document.activeElement as HTMLElement | null
    const el = ref.current
    const first = el?.querySelector<HTMLElement>('[data-autofocus]') ?? el?.querySelector<HTMLElement>(FOCUSABLE)
    ;(first ?? el)?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation()
        onCloseRef.current()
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

type ModalProps = { open: boolean; onClose: () => void; title: string; description?: string; children: ReactNode; className?: string; dark?: boolean }

export function Modal(props: ModalProps) {
  return createPortal(<AnimatePresence>{props.open && <ModalPanel {...props} />}</AnimatePresence>, document.body)
}

function ModalPanel({ onClose, title, description, children, className, dark }: ModalProps) {
  const ref = useRef<HTMLDivElement>(null)
  const id = useId()
  useFocusTrap(true, ref, onClose)
  return (
    <div className="fixed inset-0 z-[80] flex items-end justify-center sm:items-center sm:p-6">
      <motion.div className="absolute inset-0 bg-midnight/70" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} />
      <motion.div
        ref={ref}
        role="dialog"
        aria-modal="true"
        aria-labelledby={`${id}-t`}
        aria-describedby={description ? `${id}-d` : undefined}
        tabIndex={-1}
        initial={{ opacity: 0, y: 30, rotate: -1 }}
        animate={{ opacity: 1, y: 0, rotate: 0 }}
        exit={{ opacity: 0, y: 20 }}
        transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
        className={cx(
          'relative max-h-[92svh] w-full overflow-y-auto rounded-t-[var(--radius-lg)] p-6 shadow-[var(--shadow-float)] focus:outline-none sm:max-w-xl sm:rounded-[var(--radius-lg)] sm:p-8',
          dark ? 'on-dark bg-midnight text-paper' : 'bg-paper text-ink',
          className,
        )}
      >
        <div className="mb-5 flex items-start justify-between gap-4">
          <div>
            <h2 id={`${id}-t`} className="display text-[2rem] sm:text-[2.6rem]">
              {title}
            </h2>
            {description && (
              <p id={`${id}-d`} className={cx('mt-2 text-sm', dark ? 'text-on-dark-muted' : 'text-muted')}>
                {description}
              </p>
            )}
          </div>
          <IconButton aria-label="Close" size="sm" tone={dark ? 'paper' : 'ink'} onClick={onClose} className="-mt-1 -mr-1">
            <X className="size-4" />
          </IconButton>
        </div>
        {children}
      </motion.div>
    </div>
  )
}

/** Full-height side sheet, used for the mobile menu. */
export function Drawer({ open, onClose, label, children }: { open: boolean; onClose: () => void; label: string; children: ReactNode }) {
  return createPortal(<AnimatePresence>{open && <DrawerPanel {...{ onClose, label }}>{children}</DrawerPanel>}</AnimatePresence>, document.body)
}

function DrawerPanel({ onClose, label, children }: { onClose: () => void; label: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  useFocusTrap(true, ref, onClose)
  return (
    <div className="fixed inset-0 z-[80]">
      <motion.div className="absolute inset-0 bg-midnight/60" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} />
      <motion.div
        ref={ref}
        role="dialog"
        aria-modal="true"
        aria-label={label}
        tabIndex={-1}
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
        className="on-dark grid-paper absolute inset-y-0 right-0 flex w-[min(100%,420px)] flex-col overflow-y-auto p-5 text-paper focus:outline-none"
      >
        <div className="flex justify-end">
          <IconButton aria-label="Close menu" tone="pink" onClick={onClose}>
            <X className="size-5" />
          </IconButton>
        </div>
        {children}
      </motion.div>
    </div>
  )
}

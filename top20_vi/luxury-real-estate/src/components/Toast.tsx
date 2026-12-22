import { CheckCircle2, X } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { createContext, useCallback, useContext, useRef, useState, type ReactNode } from 'react'

type Toast = { id: number; message: string }
const ToastContext = createContext<(message: string) => void>(() => {})

/** One quiet toast at a time, bottom left, announced politely. */
export function ToastProvider({ children }: { children: ReactNode }) {
  const [toast, setToast] = useState<Toast | null>(null)
  const timer = useRef<number | undefined>(undefined)
  const show = useCallback((message: string) => {
    window.clearTimeout(timer.current)
    setToast({ id: Date.now(), message })
    timer.current = window.setTimeout(() => setToast(null), 3800)
  }, [])
  return (
    <ToastContext.Provider value={show}>
      {children}
      <div aria-live="polite" className="pointer-events-none fixed bottom-4 left-4 z-[90] sm:bottom-6 sm:left-6">
        <AnimatePresence>
          {toast && (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              className="on-dark pointer-events-auto flex max-w-[calc(100vw-2rem)] items-center gap-3 bg-night py-2 pr-2 pl-4 text-white shadow-[var(--shadow-float)]"
            >
              <CheckCircle2 className="size-4 shrink-0 text-signal" aria-hidden />
              <span className="text-[0.9375rem]">{toast.message}</span>
              <button type="button" aria-label="Dismiss" onClick={() => setToast(null)} className="ml-1 inline-flex size-10 items-center justify-center hover:bg-white/10">
                <X className="size-4" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  )
}

export const useToast = () => useContext(ToastContext)

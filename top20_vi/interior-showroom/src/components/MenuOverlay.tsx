import { X } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useRef } from 'react'
import { createPortal } from 'react-dom'
import { Link, NavLink } from 'react-router'

import { IMG, NAV, SITE } from '../content'
import { cx } from '../lib/cx'
import { useQuote } from '../lib/quote'
import { Swashed } from './Display'
import { useFocusTrap } from './Modal'
import { Wordmark } from './Wordmark'

/** Full-screen espresso menu, opened by MENU in the header. */
export function MenuOverlay({ open, onClose }: { open: boolean; onClose: () => void }) {
  return createPortal(<AnimatePresence>{open && <Panel onClose={onClose} />}</AnimatePresence>, document.body)
}

const ITEMS = [{ to: '/', label: '{H}ome' }, ...NAV.map((n) => ({ to: n.to, label: `{${n.label[0]}}${n.label.slice(1)}` })), { to: '/quote', label: '{Q}uote list' }]

function Panel({ onClose }: { onClose: () => void }) {
  const ref = useRef<HTMLDivElement>(null)
  const { count } = useQuote()
  useFocusTrap(true, ref, onClose)
  return (
    <motion.div
      ref={ref}
      role="dialog"
      aria-modal="true"
      aria-label="Site menu"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="on-dark grain fixed inset-0 z-[70] flex flex-col overflow-y-auto bg-espresso text-cream"
    >
      <div className="relative z-10 border-b border-night-line">
        <div className="container-page flex h-[72px] items-center justify-between">
          <Wordmark tone="light" onClick={onClose} />
          <button type="button" onClick={onClose} className="inline-flex min-h-11 items-center gap-2 px-1 label-track">
            Close <X className="size-4" strokeWidth={1.5} aria-hidden />
          </button>
        </div>
      </div>
      <div className="container-page relative z-10 grid flex-1 gap-12 py-10 lg:grid-cols-[1.4fr_1fr] lg:py-14">
        <nav aria-label="Main">
          <ul className="flex flex-col">
            {ITEMS.map((n, i) => (
              <motion.li
                key={n.to}
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.08 + i * 0.045, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              >
                <NavLink
                  to={n.to}
                  end={n.to === '/'}
                  onClick={onClose}
                  className={({ isActive }) =>
                    cx(
                      'flex items-baseline gap-5 py-1.5 font-display text-[clamp(2.25rem,1.4rem+3.4vw,4.5rem)] transition-colors hover:text-white',
                      isActive ? 'text-white' : 'text-cream-muted',
                    )
                  }
                >
                  <span className="w-7 font-sans text-[12px] tracking-[0.1em] text-cream-muted tabular-nums">{String(i + 1).padStart(2, '0')}</span>
                  <Swashed text={n.label} />
                  {n.to === '/quote' && <span className="font-sans text-[15px] tracking-normal tabular-nums">({count})</span>}
                </NavLink>
              </motion.li>
            ))}
          </ul>
        </nav>
        <div className="flex flex-col gap-10 lg:justify-end">
          <img src={IMG.fireside} alt="" className="hidden aspect-[4/3] w-full max-w-md object-cover lg:block" />
          <div className="grid gap-8 sm:grid-cols-2">
            <div>
              <p className="label-track text-cream-muted">Showroom</p>
              <address className="mt-3 text-[15px] leading-relaxed not-italic">
                {SITE.address.map((l) => (
                  <span key={l} className="block">
                    {l}
                  </span>
                ))}
              </address>
            </div>
            <div>
              <p className="label-track text-cream-muted">Contact</p>
              <a href={`mailto:${SITE.email}`} className="link-underline mt-2 inline-flex min-h-10 items-center text-[15px]">
                {SITE.email}
              </a>
              <a href={`tel:${SITE.phone.replace(/\s/g, '')}`} className="link-underline flex min-h-10 items-center text-[15px]">
                {SITE.phone}
              </a>
            </div>
          </div>
          <Link to="/styleguide" onClick={onClose} className="link-underline inline-flex min-h-10 items-center self-start text-[14px] text-cream-muted hover:text-cream">
            Style guide
          </Link>
        </div>
      </div>
    </motion.div>
  )
}

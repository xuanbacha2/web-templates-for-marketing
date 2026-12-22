import { AnimatePresence, MotionConfig, motion } from 'motion/react'
import { useEffect } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router'

import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { ToastProvider } from './components/Toast'
import { StoreProvider } from './lib/store'
import { Agenda } from './pages/Agenda'
import { Checkout } from './pages/Checkout'
import { Faq } from './pages/Faq'
import { Home } from './pages/Home'
import { NotFound } from './pages/NotFound'
import { OrderPage, Orders } from './pages/Orders'
import { Recordings } from './pages/Recordings'
import { Schedule } from './pages/Schedule'
import { SessionPage } from './pages/Session'
import { SpeakerPage } from './pages/Speaker'
import { Speakers } from './pages/Speakers'
import { Sponsors } from './pages/Sponsors'
import { Styleguide } from './pages/Styleguide'
import { Tickets } from './pages/Tickets'
import { Venue } from './pages/Venue'

function ScrollManager() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1))
      if (el) return void setTimeout(() => el.scrollIntoView(), 50)
    }
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
  }, [pathname, hash])
  return null
}

function Pages() {
  const location = useLocation()
  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.main
        id="main"
        key={location.pathname}
        tabIndex={-1}
        className="flex-1 focus:outline-none"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
      >
        <Routes location={location}>
          <Route index element={<Home />} />
          <Route path="agenda" element={<Agenda />} />
          <Route path="agenda/:id" element={<SessionPage />} />
          <Route path="speakers" element={<Speakers />} />
          <Route path="speakers/:slug" element={<SpeakerPage />} />
          <Route path="schedule" element={<Schedule />} />
          <Route path="tickets" element={<Tickets />} />
          <Route path="checkout" element={<Checkout />} />
          <Route path="orders" element={<Orders />} />
          <Route path="orders/:ref" element={<OrderPage />} />
          <Route path="recordings" element={<Recordings />} />
          <Route path="venue" element={<Venue />} />
          <Route path="sponsors" element={<Sponsors />} />
          <Route path="faq" element={<Faq />} />
          <Route path="styleguide" element={<Styleguide />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </motion.main>
    </AnimatePresence>
  )
}

export function App() {
  return (
    <BrowserRouter>
      <MotionConfig reducedMotion="user">
        <StoreProvider>
          <ToastProvider>
            <ScrollManager />
            <div className="flex min-h-svh flex-col">
              <Header />
              <Pages />
              <Footer />
            </div>
          </ToastProvider>
        </StoreProvider>
      </MotionConfig>
    </BrowserRouter>
  )
}

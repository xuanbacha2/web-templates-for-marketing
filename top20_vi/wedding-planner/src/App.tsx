import { AnimatePresence, MotionConfig, motion } from 'motion/react'
import { useEffect } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router'

import { Footer } from './components/Footer'
import { Nav } from './components/Nav'
import { ToastProvider } from './components/Toast'
import { About } from './pages/About'
import { Budget } from './pages/Budget'
import { Checklist } from './pages/Checklist'
import { Consultation } from './pages/Consultation'
import { Guests } from './pages/Guests'
import { Home } from './pages/Home'
import { NotFound } from './pages/NotFound'
import { Planning } from './pages/Planning'
import { Services } from './pages/Services'
import { Styleguide } from './pages/Styleguide'
import { Venues } from './pages/Venues'
import { WeddingStory } from './pages/WeddingStory'
import { Weddings } from './pages/Weddings'

function ScrollToTop() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) {
      const t = setTimeout(() => document.getElementById(hash.slice(1))?.scrollIntoView(), 350)
      return () => clearTimeout(t)
    }
    if (!pathname.startsWith('/planning/') && pathname !== '/planning') window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
  }, [pathname, hash])
  return null
}

function Pages() {
  const location = useLocation()
  // Planning tabs share one layout, so switching tabs does not refade the page.
  const key = location.pathname.startsWith('/planning') ? '/planning' : location.pathname
  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.main
        id="main"
        tabIndex={-1}
        key={key}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
        className="flex-1 focus:outline-none"
      >
        <Routes location={location}>
          <Route index element={<Home />} />
          <Route path="services" element={<Services />} />
          <Route path="weddings" element={<Weddings />} />
          <Route path="weddings/:slug" element={<WeddingStory />} />
          <Route path="venues" element={<Venues />} />
          <Route path="planning" element={<Planning />}>
            <Route index element={<Budget />} />
            <Route path="guests" element={<Guests />} />
            <Route path="checklist" element={<Checklist />} />
          </Route>
          <Route path="about" element={<About />} />
          <Route path="consultation" element={<Consultation />} />
          <Route path="styleguide" element={<Styleguide />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </motion.main>
    </AnimatePresence>
  )
}

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <ToastProvider>
          <ScrollToTop />
          <a href="#main" className="sr-only z-[100] rounded-full bg-ink px-5 py-3 text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3">
            Bỏ qua tới nội dung chính
          </a>
          <div className="flex min-h-svh flex-col">
            <Nav />
            <Pages />
            <Footer />
          </div>
        </ToastProvider>
      </BrowserRouter>
    </MotionConfig>
  )
}

import { AnimatePresence, MotionConfig, motion } from 'motion/react'
import { useEffect } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router'

import { Footer } from './components/Footer'
import { ToastProvider } from './components/Toast'
import { StoreProvider } from './lib/store'
import { Charity } from './pages/Charity'
import { Checkout } from './pages/Checkout'
import { Confirmation } from './pages/Confirmation'
import { CoursePage } from './pages/Course'
import { Enter } from './pages/Enter'
import { Faq } from './pages/Faq'
import { Home } from './pages/Home'
import { NewsArticle, NewsIndex } from './pages/News'
import { NotFound } from './pages/NotFound'
import { ResultPage, Results } from './pages/Results'
import { Spectators } from './pages/Spectators'
import { Styleguide } from './pages/Styleguide'
import { Track } from './pages/Track'
import { Training } from './pages/Training'
import { Volunteer } from './pages/Volunteer'

function ScrollManager() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1))
      if (el) return void setTimeout(() => el.scrollIntoView(), 60)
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
        transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
      >
        <Routes location={location}>
          <Route index element={<Home />} />
          <Route path="enter" element={<Enter />} />
          <Route path="enter/checkout" element={<Checkout />} />
          <Route path="enter/confirmation/:ref" element={<Confirmation />} />
          <Route path="course" element={<CoursePage />} />
          <Route path="training" element={<Training />} />
          <Route path="results" element={<Results />} />
          <Route path="results/:bib" element={<ResultPage />} />
          <Route path="track" element={<Track />} />
          <Route path="spectators" element={<Spectators />} />
          <Route path="charity" element={<Charity />} />
          <Route path="volunteer" element={<Volunteer />} />
          <Route path="news" element={<NewsIndex />} />
          <Route path="news/:slug" element={<NewsArticle />} />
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
            <a href="#main" className="sr-only z-[100] rounded-full bg-ink px-4 py-2 text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3">
              Chuyển đến nội dung chính
            </a>
            <div className="flex min-h-svh flex-col">
              <Pages />
              <Footer />
            </div>
          </ToastProvider>
        </StoreProvider>
      </MotionConfig>
    </BrowserRouter>
  )
}

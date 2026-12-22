import { AnimatePresence, MotionConfig, motion } from 'motion/react'
import { useEffect } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router'

import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { ToastProvider } from './components/Toast'
import { QuoteProvider } from './lib/quote'
import { Article } from './pages/Article'
import { Collection } from './pages/Collection'
import { Consultation } from './pages/Consultation'
import { Home } from './pages/Home'
import { Journal } from './pages/Journal'
import { NotFound } from './pages/NotFound'
import { ProductPage } from './pages/Product'
import { ProjectPage } from './pages/Project'
import { Projects } from './pages/Projects'
import { Quote } from './pages/Quote'
import { Studio } from './pages/Studio'
import { Styleguide } from './pages/Styleguide'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
  }, [pathname])
  return null
}

function Pages() {
  const location = useLocation()
  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.main
        id="main"
        key={location.pathname}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
        className="flex-1 focus:outline-none"
        tabIndex={-1}
      >
        <Routes location={location}>
          <Route index element={<Home />} />
          <Route path="collection" element={<Collection />} />
          <Route path="collection/:slug" element={<ProductPage />} />
          <Route path="projects" element={<Projects />} />
          <Route path="projects/:slug" element={<ProjectPage />} />
          <Route path="studio" element={<Studio />} />
          <Route path="journal" element={<Journal />} />
          <Route path="journal/:slug" element={<Article />} />
          <Route path="consultation" element={<Consultation />} />
          <Route path="quote" element={<Quote />} />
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
        <QuoteProvider>
          <ToastProvider>
            <ScrollToTop />
            <a href="#main" className="sr-only z-[100] bg-espresso px-5 py-3 text-cream focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:inline-flex focus:min-h-11 focus:items-center">
              Bỏ qua tới nội dung
            </a>
            <div className="flex min-h-svh flex-col">
              <Header />
              <Pages />
              <Footer />
            </div>
          </ToastProvider>
        </QuoteProvider>
      </BrowserRouter>
    </MotionConfig>
  )
}

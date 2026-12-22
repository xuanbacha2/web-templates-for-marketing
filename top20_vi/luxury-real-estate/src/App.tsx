import { MotionConfig } from 'motion/react'
import { lazy, Suspense, useEffect } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router'

import { Footer } from './components/Footer'
import { ToastProvider } from './components/Toast'
import { StoreProvider } from './lib/store'
import { About } from './pages/About'
import { AgentProfile, Agents } from './pages/Agents'
import { DevelopmentDetail, Developments } from './pages/Developments'
import { Home } from './pages/Home'
import { Insights } from './pages/Insights'
import { NotFound } from './pages/NotFound'
import { Property } from './pages/Property'
import { Saved } from './pages/Saved'
import { Search } from './pages/Search'
import { Valuation } from './pages/Valuation'

// The style guide is a separate chunk so visitors never download it.
const Styleguide = lazy(() => import('./pages/Styleguide').then((m) => ({ default: m.Styleguide })))

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
  }, [pathname])
  return null
}

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <StoreProvider>
          <ToastProvider>
            <ScrollToTop />
            <a href="#main" className="sr-only z-[100] bg-ink px-4 py-3 text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3">
              Skip to content
            </a>
            <div className="flex min-h-svh flex-col">
              <main id="main" className="flex-1">
                <Routes>
                  <Route index element={<Home />} />
                  <Route path="search" element={<Search />} />
                  <Route path="property/:id" element={<Property />} />
                  <Route path="developments" element={<Developments />} />
                  <Route path="developments/:id" element={<DevelopmentDetail />} />
                  <Route path="agents" element={<Agents />} />
                  <Route path="agents/:id" element={<AgentProfile />} />
                  <Route path="valuation" element={<Valuation />} />
                  <Route path="insights" element={<Insights />} />
                  <Route path="saved" element={<Saved />} />
                  <Route path="about" element={<About />} />
                  <Route
                    path="styleguide"
                    element={
                      <Suspense fallback={<div className="skeleton m-10 h-[60svh]" aria-label="Loading style guide" />}>
                        <Styleguide />
                      </Suspense>
                    }
                  />
                  <Route path="*" element={<NotFound />} />
                </Routes>
              </main>
              <Footer />
            </div>
          </ToastProvider>
        </StoreProvider>
      </BrowserRouter>
    </MotionConfig>
  )
}

import type { ReactNode } from 'react'

import { About } from './pages/About'
import { Book } from './pages/Book'
import { Collection } from './pages/Collection'
import { Contact } from './pages/Contact'
import { DestinationDetail } from './pages/DestinationDetail'
import { Destinations } from './pages/Destinations'
import { Home } from './pages/Home'
import { NotFound } from './pages/NotFound'
import { Services } from './pages/Services'
import { Styleguide } from './pages/Styleguide'
import { Trips } from './pages/Trips'
import { YachtDetail } from './pages/YachtDetail'

export const routes: { path: string; element: ReactNode }[] = [
  { path: '/', element: <Home /> },
  { path: '/collection', element: <Collection /> },
  { path: '/collection/:slug', element: <YachtDetail /> },
  { path: '/book/:slug', element: <Book /> },
  { path: '/destinations', element: <Destinations /> },
  { path: '/destinations/:slug', element: <DestinationDetail /> },
  { path: '/services', element: <Services /> },
  { path: '/about', element: <About /> },
  { path: '/trips', element: <Trips /> },
  { path: '/contact', element: <Contact /> },
  { path: '/styleguide', element: <Styleguide /> },
  { path: '*', element: <NotFound /> },
]

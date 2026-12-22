import { Marquee } from '../components/Marquee'
import { MARQUEE } from '../data'
import { useDocumentTitle } from '../lib/useDocumentTitle'
import { ConsultCta } from '../sections/ConsultCta'
import { Hero } from '../sections/Hero'
import { Intro } from '../sections/Intro'
import { Moments } from '../sections/Moments'
import { Quotes } from '../sections/Quotes'
import { ServiceList } from '../sections/ServiceList'
import { StylesBanner } from '../sections/StylesBanner'
import { ToolsTeaser } from '../sections/ToolsTeaser'

export function Home() {
  useDocumentTitle()
  return (
    <>
      <Hero />
      <Intro />
      <ServiceList />
      <Marquee text={MARQUEE} />
      <StylesBanner />
      <Moments />
      <ToolsTeaser />
      <Quotes />
      <ConsultCta />
    </>
  )
}

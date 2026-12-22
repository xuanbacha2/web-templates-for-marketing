import { ArrowLink } from '../components/ArrowLink'
import { Display, Eyebrow } from '../components/Display'
import { Photo } from '../components/Photo'
import { IMG } from '../content'
import { useDocumentTitle } from '../lib/useDocumentTitle'

export function NotFound() {
  useDocumentTitle('Page not found')
  return (
    <section className="container-page grid gap-12 py-20 lg:grid-cols-2 lg:items-center lg:py-28">
      <div>
        <Eyebrow>Error 404</Eyebrow>
        <Display as="h1" lines={['An {e}mpty', 'room']} size="lg" className="mt-4" />
        <p className="mt-8 max-w-md text-[16px] text-ink-2">The page you were looking for has moved, or was never furnished. Try the collection, or start again from the front door.</p>
        <div className="mt-10 flex flex-wrap gap-x-10 gap-y-4">
          <ArrowLink to="/">Home</ArrowLink>
          <ArrowLink to="/collection">Collection</ArrowLink>
        </div>
      </div>
      <Photo src={IMG.shadow} alt="Window light falling across a plaster wall" ratio="1 / 1" className="max-w-lg lg:justify-self-end" />
    </section>
  )
}

import { ButtonLink } from '../components/Button'
import { Header } from '../components/Header'
import { Container } from '../components/Layout'
import { useDocumentTitle } from '../lib/useDocumentTitle'

export function NotFound() {
  useDocumentTitle('Page not found')
  return (
    <div className="bg-signal">
      <Header />
      <Container className="flex min-h-[70svh] flex-col justify-end pt-16 pb-16">
        <p className="text-lead">Error 404</p>
        <h1 className="font-display text-mega -ml-[0.06em] animate-rise">No address</h1>
        <p className="mt-6 max-w-lg text-lead">This page has moved or never existed. The listing may have sold. Try a search instead.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <ButtonLink to="/search" size="lg">
            Search listings
          </ButtonLink>
          <ButtonLink to="/" size="lg" variant="outline">
            Go home
          </ButtonLink>
        </div>
      </Container>
    </div>
  )
}

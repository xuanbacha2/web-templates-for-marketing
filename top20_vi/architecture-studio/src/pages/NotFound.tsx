import { ButtonArrow, ButtonLink } from '../components/Button'
import { BracketLabel, BracketLink } from '../components/BracketLink'
import { Photo } from '../components/Photo'
import { useDocumentTitle } from '../lib/useDocumentTitle'

export function NotFound() {
  useDocumentTitle('Page not found')
  return (
    <section className="container-page grid gap-12 py-16 md:py-24 lg:grid-cols-[1.1fr_1fr] lg:items-center">
      <div>
        <BracketLabel>Error 404</BracketLabel>
        <h1 className="mt-8 font-display text-[clamp(3rem,1.4rem+6vw,7rem)] leading-[0.88]">
          <span className="block">Nothing built</span>
          <span className="block text-ash">on this plot</span>
        </h1>
        <p className="mt-8 max-w-md text-[17px] leading-relaxed text-muted">The page you were looking for has moved or was never drawn. Try the work, or start from the beginning.</p>
        <div className="mt-10 flex flex-wrap items-center gap-6">
          <ButtonLink to="/" iconRight={<ButtonArrow />}>
            Back to home
          </ButtonLink>
          <BracketLink to="/work">See the work</BracketLink>
        </div>
      </div>
      <Photo photo="courtyard" grade className="aspect-[4/3] rounded-[var(--radius-lg)]" />
    </section>
  )
}

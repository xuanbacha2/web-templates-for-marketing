import { ButtonLink } from '../components/Button'
import { Container } from '../components/Container'
import { ScallopBadge } from '../components/ScallopBadge'
import { useDocumentTitle } from '../lib/useDocumentTitle'

/** 404, also used when a session, speaker or order id doesn't exist. */
export function NotFound({ what, back }: { what?: string; back?: { to: string; label: string } }) {
  useDocumentTitle(what ? `${what[0].toUpperCase()}${what.slice(1)} not found` : 'Không tìm thấy trang')
  return (
    <section className="on-dark grid-paper text-paper">
      <Container className="grid min-h-[70svh] place-items-center py-16 text-center">
        <div className="grid justify-items-center">
          <div className="relative">
            <h1 className="grain display text-[clamp(8rem,30vw,22rem)] leading-[0.8]">404</h1>
            <div className="absolute -top-6 -right-10 w-28 sm:-right-16 sm:w-40 [--rot:10deg] animate-pop-in">
              <ScallopBadge big="Oops" small="wrong room" spin={false} />
            </div>
          </div>
          <p className="mt-8 inline-block -rotate-1 bg-pink px-4 py-2 text-xl font-semibold text-ink">
            {what ? `We couldn’t find that ${what}.` : 'Trang này lạc mất ra khu hành lang rồi.'}
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <ButtonLink to={back?.to ?? '/'} variant="lime" size="lg" chevrons>
              {back?.label ?? 'Về trang chủ'}
            </ButtonLink>
            <ButtonLink to="/agenda" variant="light" size="lg">
              Xem lịch trình
            </ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  )
}

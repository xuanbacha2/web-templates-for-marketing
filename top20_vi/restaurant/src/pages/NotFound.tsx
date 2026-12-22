import { ButtonLink } from '../components/Button'
import { NOT_FOUND } from '../content'
import { useDocumentTitle } from '../lib/useDocumentTitle'

export function NotFound() {
  useDocumentTitle('Không tìm thấy trang')
  return (
    <section className="container-page flex flex-col items-start gap-6 py-20 md:py-32">
      <p className="wordmark text-[7rem] text-rust md:text-[14rem]">404</p>
      <h1 className="caps text-display max-w-[20ch] text-balance">{NOT_FOUND.title}</h1>
      <p className="max-w-md text-[0.9375rem] text-ink-2">{NOT_FOUND.body}</p>
      <div className="flex flex-wrap gap-3">
        <ButtonLink to="/">{NOT_FOUND.home}</ButtonLink>
        <ButtonLink to="/menu" variant="outline">
          {NOT_FOUND.menu}
        </ButtonLink>
      </div>
    </section>
  )
}

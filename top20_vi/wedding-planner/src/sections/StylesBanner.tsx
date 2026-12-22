import { ButtonLink } from '../components/Button'
import { Photo } from '../components/Photo'
import { STYLES_BANNER } from '../data'

export function StylesBanner() {
  return (
    <section aria-labelledby="styles-title" className="relative isolate overflow-hidden">
      <Photo name={STYLES_BANNER.image} alt="" className="absolute inset-0 -z-10" imgClassName="object-[50%_40%]" />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,rgb(20_18_14/0.55),rgb(20_18_14/0.35)_70%)]" aria-hidden />
      <div className="frame flex min-h-[560px] flex-col items-center justify-center gap-5 border-x-0 px-5 py-24 text-center text-white lg:min-h-[660px]">
        <h2 id="styles-title" className="display max-w-[680px] text-[clamp(42px,5vw,70px)] text-white [text-shadow:0_2px_24px_rgb(0_0_0/0.25)]">
          {STYLES_BANNER.title}
        </h2>
        <p className="max-w-md text-[15px] leading-relaxed text-white/95">{STYLES_BANNER.body}</p>
        <ButtonLink to="/weddings" variant="light" size="sm" className="on-dark mt-2">
          {STYLES_BANNER.cta}
        </ButtonLink>
      </div>
    </section>
  )
}

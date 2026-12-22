import { HERO } from '../data'
import { ButtonLink } from '../components/Button'
import { TiltPhoto } from '../components/TiltPhoto'
import { IMAGES } from '../lib/images'

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="frame grid border-b border-line md:grid-cols-2">
      <div className="flex flex-col justify-start gap-8 border-line px-5 pt-14 pb-12 sm:px-10 md:border-r md:pt-[120px] md:pb-24 lg:px-20">
        <h1 id="hero-title" className="display text-[clamp(52px,6vw,86px)] leading-[1.05] text-ink">
          {HERO.title.map((line, i) => (
            <span key={line} className="block animate-rise" style={{ animationDelay: `${i * 90}ms` }}>
              {line}
            </span>
          ))}
        </h1>
        <p className="max-w-[440px] animate-rise text-[16px] leading-[1.55] text-ink [animation-delay:300ms]">{HERO.body}</p>
        <div className="animate-rise [animation-delay:380ms]">
          <ButtonLink to="/consultation" size="lg" className="h-12 px-6">
            {HERO.cta}
          </ButtonLink>
        </div>
      </div>
      <div className="relative flex min-h-[440px] items-center justify-center overflow-hidden px-8 pt-6 pb-14 md:min-h-[700px] md:py-16">
        <div className="relative mt-10 w-[min(74%,410px)]">
          <TiltPhoto name={HERO.image} alt={HERO.imageAlt} tilt={10} priority className="aspect-[4/5] w-full" />
          <img
            src={IMAGES.yellowFlowers}
            alt=""
            aria-hidden
            className="pointer-events-none absolute -top-[15%] -left-[6%] w-[38%] origin-bottom animate-float [--tilt:-14deg]"
          />
        </div>
      </div>
    </section>
  )
}

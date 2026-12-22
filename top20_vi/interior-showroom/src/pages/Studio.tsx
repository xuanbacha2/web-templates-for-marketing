import { Approach } from '../components/Approach'
import { ArrowLink } from '../components/ArrowLink'
import { Display, Eyebrow } from '../components/Display'
import { Photo } from '../components/Photo'
import { Reveal } from '../components/Reveal'
import { IMG, STUDIO } from '../content'
import { useDocumentTitle } from '../lib/useDocumentTitle'

export function Studio() {
  useDocumentTitle('Studio')
  return (
    <>
      <section className="container-page grid gap-12 pt-16 pb-24 lg:grid-cols-[1.1fr_1fr] lg:gap-20 lg:pt-24 lg:pb-32">
        <div>
          <Eyebrow>{STUDIO.eyebrow}</Eyebrow>
          <Display as="h1" lines={STUDIO.title} size="lg" className="mt-4" />
          <p className="mt-9 max-w-lg text-[16px] leading-relaxed text-ink-2">{STUDIO.intro}</p>
          <ArrowLink to="/consultation" className="mt-10">
            Work with us
          </ArrowLink>
        </div>
        <div className="grid grid-cols-[1fr_1.5fr] items-end gap-3">
          <Photo src={IMG.linen} alt="Linen, river stones and a carved wooden spoon from the material library" ratio="3 / 4" />
          <Photo src={IMG.showroom} alt="The showroom floor" ratio="4 / 5" />
        </div>
      </section>

      <section aria-labelledby="values-title" className="bg-linen">
        <div className="container-page py-24">
          <h2 id="values-title" className="sr-only">
            What we believe
          </h2>
          <ol className="grid gap-12 md:grid-cols-3">
            {STUDIO.values.map((v, i) => (
              <li key={v.title}>
                <Reveal delay={i * 0.08} className="border-t border-line-strong pt-6">
                  <span className="text-[12px] text-muted tabular-nums">0{i + 1}</span>
                  <h3 className="mt-4 font-serif text-[1.5rem] uppercase">{v.title}</h3>
                  <p className="mt-3 max-w-sm text-[15px] text-ink-2">{v.body}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <Approach showScrollHint={false} />

      <section aria-labelledby="services-title" className="container-page py-24 lg:py-32">
        <Eyebrow>Services</Eyebrow>
        <Display id="services-title" lines={['How we {w}ork']} size="md" className="mt-4" />
        <div className="mt-14 grid gap-px border border-line bg-line md:grid-cols-3">
          {STUDIO.services.map((s) => (
            <article key={s.title} className="flex flex-col bg-paper p-8">
              <h3 className="font-serif text-[1.5rem] uppercase">{s.title}</h3>
              <p className="mt-3 flex-1 text-[15px] text-ink-2">{s.body}</p>
              <p className="mt-8 label-track text-muted">{s.from}</p>
            </article>
          ))}
        </div>
      </section>

      <section aria-labelledby="team-title" className="container-page pb-28">
        <h2 id="team-title" className="font-display text-[clamp(1.75rem,1.3rem+1.4vw,2.5rem)]">
          The people
        </h2>
        <ul className="mt-10 grid grid-cols-2 gap-6 lg:grid-cols-4">
          {STUDIO.team.map((t) => (
            <li key={t.name} className="border-t border-line pt-5">
              <div aria-hidden className="grid aspect-square place-items-center bg-sand font-display text-[3rem] text-oak-deep">
                {t.name
                  .split(' ')
                  .map((w) => w[0])
                  .join('')}
              </div>
              <p className="mt-4 font-serif text-[1.125rem]">{t.name}</p>
              <p className="text-[13px] text-muted">{t.role}</p>
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}

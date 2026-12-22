import { PageHeader } from '../components/PageHeader'
import { ProjectCard } from '../components/ProjectCard'
import { Reveal } from '../components/Reveal'
import { PROJECTS } from '../content'
import { cx } from '../lib/cx'
import { useDocumentTitle } from '../lib/useDocumentTitle'

export function Projects() {
  useDocumentTitle('Projects')
  return (
    <>
      <PageHeader
        eyebrow="Selected work"
        title={['Rooms we', 'have {s}haped']}
        lede="Houses, flats and lofts across northern Europe, each designed around its light and furnished largely from our own workshop."
      />
      <section aria-label="Projects" className="container-page grid gap-x-10 gap-y-20 pb-28 md:grid-cols-2">
        {PROJECTS.map((p, i) => (
          <Reveal key={p.slug} className={cx(i % 2 === 1 && 'md:mt-32')}>
            <ProjectCard project={p} ratio={i % 2 ? '4 / 5' : '5 / 4'} index={i} />
            <p className="mt-4 max-w-md text-[15px] text-ink-2">{p.summary}</p>
          </Reveal>
        ))}
      </section>
    </>
  )
}

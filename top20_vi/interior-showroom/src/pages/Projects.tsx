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
        eyebrow="Dự án tiêu biểu"
        title={['Những căn nhà', 'have {s}haped']}
        lede="Nhà vườn, căn hộ và penthouse tại TP.HCM, mỗi căn làm theo đúng ánh sáng riêng và phần lớn nội thất từ xưởng Nhà Xinh."
      />
      <section aria-label="Dự án" className="container-page grid gap-x-10 gap-y-20 pb-28 md:grid-cols-2">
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

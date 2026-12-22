import { Link } from 'react-router'

import type { Project } from '../content'
import { cx } from '../lib/cx'
import { Photo } from './Photo'

export function ProjectCard({ project, ratio = '4 / 5', className, index }: { project: Project; ratio?: string; className?: string; index?: number }) {
  return (
    <article className={cx('group/pj relative', className)}>
      <Photo
        src={project.cover}
        alt={`${project.name}, ${project.location}`}
        ratio={ratio}
        imgClassName="transition-transform duration-[1.4s] ease-[var(--ease-out-soft)] group-hover/pj:scale-[1.035]"
      />
      <div className="mt-5 flex items-baseline justify-between gap-6 border-b border-line pb-4">
        <h3 className="font-display text-[clamp(1.375rem,1.1rem+0.9vw,1.875rem)]">
          <Link to={`/projects/${project.slug}`} className="stretched after:absolute after:inset-0 focus-visible:outline-none [&:focus-visible]:after:outline-2 [&:focus-visible]:after:outline-offset-4 [&:focus-visible]:after:outline-ink">
            {project.name}
          </Link>
        </h3>
        {index !== undefined && <span className="text-[13px] text-muted tabular-nums">{String(index + 1).padStart(2, '0')}</span>}
      </div>
      <p className="mt-3 flex flex-wrap gap-x-3 text-[13px] text-muted">
        <span>{project.location}</span>
        <span aria-hidden>·</span>
        <span>{project.type}</span>
        <span aria-hidden>·</span>
        <span>{project.year}</span>
      </p>
    </article>
  )
}

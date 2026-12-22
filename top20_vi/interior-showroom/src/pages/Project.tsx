import { ArrowLeft, ArrowRight, Expand } from 'lucide-react'
import { useState } from 'react'
import { Link, useParams } from 'react-router'

import { ArrowLink } from '../components/ArrowLink'
import { IconButton } from '../components/Button'
import { Eyebrow } from '../components/Display'
import { Modal } from '../components/Modal'
import { Photo } from '../components/Photo'
import { ProductCard } from '../components/ProductCard'
import { PRODUCTS, PROJECTS } from '../content'
import { useDocumentTitle } from '../lib/useDocumentTitle'
import { NotFound } from './NotFound'

export function ProjectPage() {
  const { slug } = useParams()
  const index = PROJECTS.findIndex((p) => p.slug === slug)
  if (index < 0) return <NotFound />
  return <ProjectView key={slug} index={index} />
}

function ProjectView({ index }: { index: number }) {
  const project = PROJECTS[index]
  const next = PROJECTS[(index + 1) % PROJECTS.length]
  useDocumentTitle(project.name)
  const [shown, setShown] = useState<number | null>(null)
  const pieces = PRODUCTS.filter((p) => project.pieces.includes(p.slug))
  const move = (d: number) => setShown((s) => (s === null ? s : (s + d + project.gallery.length) % project.gallery.length))

  return (
    <>
      <section className="on-dark relative isolate flex min-h-[70svh] items-end overflow-hidden bg-espresso text-cream">
        <img src={project.cover} alt="" className="absolute inset-0 -z-10 size-full object-cover opacity-80" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-espresso/90 via-espresso/30 to-transparent" />
        <div className="container-page pt-40 pb-14">
          <Link to="/projects" className="inline-flex min-h-11 items-center gap-2 label-track text-cream-muted hover:text-cream">
            <ArrowLeft className="size-4" strokeWidth={1.5} aria-hidden /> Tất cả projects
          </Link>
          <h1 className="mt-4 font-display text-[clamp(2.75rem,1.4rem+4.8vw,6.5rem)]">{project.name}</h1>
          <p className="mt-4 text-[15px] text-cream">
            {project.location} · {project.year}
          </p>
        </div>
      </section>

      <section className="container-page grid gap-12 py-20 lg:grid-cols-[1fr_1.6fr] lg:gap-24 lg:py-28">
        <dl className="grid grid-cols-2 content-start gap-x-6 gap-y-7 text-[15px]">
          {[
            ['Type', project.type],
            ['Area', `${project.area} m²`],
            ['Year', String(project.year)],
            ['Location', project.location],
          ].map(([k, v]) => (
            <div key={k} className="flex flex-col gap-1.5 border-t border-line pt-3">
              <dt className="label-track text-muted">{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
          <div className="col-span-2 flex flex-col gap-1.5 border-t border-line pt-3">
            <dt className="label-track text-muted">Hạng mục</dt>
            <dd>{project.scope.join(', ')}</dd>
          </div>
        </dl>
        <div>
          <p className="font-serif text-[clamp(1.5rem,1.2rem+1vw,2.125rem)] leading-snug text-pretty">{project.summary}</p>
          {project.story.map((t) => (
            <p key={t} className="mt-6 max-w-2xl text-[16px] leading-relaxed text-ink-2">
              {t}
            </p>
          ))}
        </div>
      </section>

      <section aria-label="Thư viện ảnh" className="container-page grid gap-3 pb-24 sm:grid-cols-[1.4fr_1fr]">
        {project.gallery.map((src, i) => (
          <button
            key={src}
            type="button"
            onClick={() => setShown(i)}
            aria-label={`Open image ${i + 1} of ${project.gallery.length}`}
            className={`group/g relative block overflow-hidden ${i === 0 ? 'sm:row-span-2' : ''}`}
          >
            <Photo src={src} alt="" ratio={i === 0 ? '4 / 5' : '4 / 3'} className="h-full" imgClassName="transition-transform duration-[1.2s] group-hover/g:scale-[1.03]" />
            <span className="absolute right-3 bottom-3 grid size-10 place-items-center rounded-full bg-paper/90 text-ink opacity-0 transition-opacity group-hover/g:opacity-100 group-focus-visible/g:opacity-100">
              <Expand className="size-4" strokeWidth={1.5} aria-hidden />
            </span>
          </button>
        ))}
      </section>

      <Modal open={shown !== null} onClose={() => setShown(null)} title={project.name} description={shown !== null ? `Image ${shown + 1} of ${project.gallery.length}` : undefined} className="sm:max-w-4xl">
        {shown !== null && (
          <div>
            <img src={project.gallery[shown]} alt={`${project.name}, image ${shown + 1}`} className="max-h-[65svh] w-full object-contain" />
            <div className="mt-5 flex justify-between">
              <IconButton aria-label="Ảnh trước" onClick={() => move(-1)}>
                <ArrowLeft className="size-4" strokeWidth={1.5} />
              </IconButton>
              <IconButton aria-label="Ảnh sau" onClick={() => move(1)}>
                <ArrowRight className="size-4" strokeWidth={1.5} />
              </IconButton>
            </div>
          </div>
        )}
      </Modal>

      {pieces.length > 0 && (
        <section aria-labelledby="pieces-title" className="bg-linen">
          <div className="container-page py-24">
            <Eyebrow>Trong dự án này</Eyebrow>
            <h2 id="pieces-title" className="mt-4 font-display text-[clamp(1.75rem,1.3rem+1.4vw,2.5rem)]">
              Món trong dự án
            </h2>
            <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4">
              {pieces.map((p) => (
                <ProductCard key={p.slug} product={p} />
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="container-page flex flex-col gap-6 py-20 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <Eyebrow>Dự án sau</Eyebrow>
          <p className="mt-3 font-display text-[clamp(2rem,1.4rem+2vw,3.5rem)]">{next.name}</p>
        </div>
        <ArrowLink to={`/projects/${next.slug}`}>Xem dự án</ArrowLink>
      </section>
    </>
  )
}

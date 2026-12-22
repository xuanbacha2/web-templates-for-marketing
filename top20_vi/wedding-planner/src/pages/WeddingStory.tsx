import { ArrowLeft, ArrowRight } from 'lucide-react'
import { useState } from 'react'
import { Link, useParams } from 'react-router'

import { ButtonLink, IconButton } from '../components/Button'
import { Modal } from '../components/Modal'
import { Photo } from '../components/Photo'
import { WEDDINGS } from '../data'
import { useDocumentTitle } from '../lib/useDocumentTitle'
import { NotFound } from './NotFound'

export function WeddingStory() {
  const { slug } = useParams()
  const w = WEDDINGS.find((x) => x.slug === slug)
  useDocumentTitle(w ? `${w.couple} tại ${w.venue}` : 'Không tìm thấy')
  const [open, setOpen] = useState<number | null>(null)
  if (!w) return <NotFound />
  const idx = WEDDINGS.indexOf(w)
  const next = WEDDINGS[(idx + 1) % WEDDINGS.length]
  const go = (d: number) => setOpen((o) => (o === null ? o : (o + d + w.gallery.length) % w.gallery.length))
  return (
    <>
      <header className="frame grid border-b border-line md:grid-cols-2">
        <div className="flex flex-col gap-6 border-line px-5 pt-10 pb-12 sm:px-10 md:border-r md:pt-16 lg:px-20">
          <Link to="/weddings" className="inline-flex min-h-10 w-fit items-center gap-2 text-[14px] text-ink hov:underline hov:underline-offset-4">
            <ArrowLeft className="size-4" aria-hidden /> Tất cả đám cưới
          </Link>
          <p className="eyebrow">
            Tiệc {w.style.toLowerCase()} · {w.season}
          </p>
          <h1 className="display animate-rise text-[clamp(50px,6.5vw,92px)]">{w.couple}</h1>
          <p className="max-w-md text-[17px] leading-relaxed text-body">{w.summary}</p>
          <dl className="mt-2 grid max-w-md grid-cols-3 gap-4 border-t border-line pt-5 text-[14px]">
            <div>
              <dt className="text-muted">Địa điểm</dt>
              <dd className="text-ink">{w.venue}</dd>
            </div>
            <div>
              <dt className="text-muted">Khu vực</dt>
              <dd className="text-ink">{w.region}</dd>
            </div>
            <div>
              <dt className="text-muted">Quy mô</dt>
              <dd className="text-ink">{w.guests} khách</dd>
            </div>
          </dl>
        </div>
        <div className="flex items-center justify-center px-8 py-14">
          <Photo name={w.cover} alt={`${w.couple} tại ${w.venue}`} loading="eager" className="aspect-[4/5] w-[min(80%,420px)] rotate-[5deg] rounded-[6px] shadow-photo" />
        </div>
      </header>

      <section aria-label="Câu chuyện ngày cưới" className="frame grid gap-12 px-5 py-16 sm:px-10 lg:grid-cols-[1.3fr_1fr] lg:px-20 lg:py-24">
        <div className="flex max-w-2xl flex-col gap-5 text-[17px] leading-[1.7] text-body">
          {w.story.map((p) => (
            <p key={p}>{p}</p>
          ))}
          <blockquote className="display mt-6 border-l-2 border-ink pl-6 text-[34px] leading-[1.2] text-ink">“{w.quote}”</blockquote>
        </div>
        <aside className="flex flex-col gap-8">
          <div>
            <h2 className="mb-3 text-[13px] font-medium text-muted">Bảng màu buổi tiệc</h2>
            <ul className="flex gap-2">
              {w.palette.map((c) => (
                <li key={c} className="round size-12 rounded-full border border-line" style={{ background: c }}>
                  <span className="sr-only">{c}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="mb-3 text-[13px] font-medium text-muted">Ekip đồng hành</h2>
            <dl className="flex flex-col border-t border-line">
              {w.suppliers.map((s) => (
                <div key={s.role} className="flex justify-between gap-4 border-b border-line py-3 text-[15px]">
                  <dt className="text-muted">{s.role}</dt>
                  <dd className="text-ink">{s.name}</dd>
                </div>
              ))}
            </dl>
          </div>
        </aside>
      </section>

      <section aria-labelledby="g-title" className="border-t border-line bg-paper">
        <div className="frame px-5 py-16 sm:px-10 lg:px-20">
          <h2 id="g-title" className="display mb-8 text-[44px]">
            Ảnh trong ngày cưới
          </h2>
          <ul className="grid grid-cols-2 gap-3 md:grid-cols-4">
            {w.gallery.map((g, i) => (
              <li key={g + i} className={i === 0 ? 'col-span-2 row-span-2' : ''}>
                <button type="button" onClick={() => setOpen(i)} className="group block size-full overflow-hidden rounded-[4px]" aria-label={`Mở ảnh ${i + 1} trên ${w.gallery.length}`}>
                  <Photo name={g} alt="" className="aspect-square size-full" imgClassName="transition-transform duration-700 group-hov:scale-[1.04]" />
                </button>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-t border-line">
        <div className="frame flex flex-col items-start justify-between gap-6 px-5 py-14 sm:px-10 md:flex-row md:items-center lg:px-20">
          <div>
            <p className="eyebrow">Câu chuyện tiếp theo</p>
            <Link to={`/weddings/${next.slug}`} className="display text-[46px] text-ink hov:underline hov:decoration-1 hov:underline-offset-8">
              {next.couple}
            </Link>
          </div>
          <ButtonLink to={`/consultation?interest=${encodeURIComponent('Tổ chức trọn gói')}`} arrow>
            Muốn tổ chức tiệc tương tự
          </ButtonLink>
        </div>
      </section>

      <Modal open={open !== null} onClose={() => setOpen(null)} title={`${w.couple}, ảnh ${(open ?? 0) + 1} / ${w.gallery.length}`} size="lg" hideTitle>
        {open !== null && (
          <div className="relative bg-ink">
            <Photo name={w.gallery[open]} alt={`${w.couple}, ảnh ${open + 1}`} className="h-[min(80svh,760px)] w-full" imgClassName="object-contain" />
            <div className="absolute inset-x-0 bottom-0 flex items-center justify-between p-4">
              <IconButton tone="light" aria-label="Ảnh trước" onClick={() => go(-1)}>
                <ArrowLeft className="size-4" aria-hidden />
              </IconButton>
              <span className="round rounded-full bg-black/60 px-3 py-1 text-[13px] text-white">
                {open + 1} / {w.gallery.length}
              </span>
              <IconButton tone="light" aria-label="Ảnh kế tiếp" onClick={() => go(1)}>
                <ArrowRight className="size-4" aria-hidden />
              </IconButton>
            </div>
          </div>
        )}
      </Modal>
    </>
  )
}

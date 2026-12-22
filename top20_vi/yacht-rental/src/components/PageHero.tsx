import type { ReactNode } from 'react'

import type { ImageKey } from '../content'
import { cx } from '../lib/cx'
import { Eyebrow } from './Eyebrow'
import { Frame } from './Frame'
import { Nav } from './Nav'
import { Photo } from './Photo'

/** Nav plus a page title inside the framed panel; with `image`, the panel sits on a photo as on the home page. */
export function PageHero({ eyebrow, title, lede, image, children, compact }: { eyebrow?: string; title: ReactNode; lede?: ReactNode; image?: ImageKey; children?: ReactNode; compact?: boolean }) {
  return (
    <section className={cx('relative', image && 'lg:pt-[72px]')}>
      {image && (
        <div aria-hidden className="absolute inset-0 hidden overflow-hidden lg:block">
          <Photo name={image} alt="" eager className="scale-110 blur-[6px] brightness-[0.82]" />
        </div>
      )}
      <Frame>
        <Nav />
        <div className={cx('px-4 text-center sm:px-[22px]', compact ? 'pt-12 pb-12 lg:pt-14' : 'pt-14 pb-16 lg:pt-[72px] lg:pb-20')}>
          {eyebrow && <Eyebrow className="justify-center">{eyebrow}</Eyebrow>}
          <h1 className="mx-auto mt-5 max-w-[980px] font-serif text-display font-normal tracking-[-0.015em] text-balance text-ink">{title}</h1>
          {lede && <p className="mx-auto mt-5 max-w-[640px] text-[17px] leading-relaxed text-ink-2">{lede}</p>}
          {children}
        </div>
      </Frame>
      {image && (
        <div className="relative mx-auto h-[220px] w-full overflow-hidden sm:h-[320px] lg:w-[calc(100%-144px)] lg:max-w-[1296px]">
          <Photo name={image} alt="" eager />
        </div>
      )}
    </section>
  )
}

import { PHOTOS } from '../content'
import { cx } from '../lib/cx'

export type PhotoKey = keyof typeof PHOTOS

/** Every content photograph renders through PHOTOS, so swapping is one edit. */
export function Photo({ name, className, eager, sizes }: { name: PhotoKey; className?: string; eager?: boolean; sizes?: string }) {
  const p = PHOTOS[name]
  return <img src={p.src} alt={p.alt} loading={eager ? 'eager' : 'lazy'} decoding="async" sizes={sizes} className={cx('object-cover', className)} />
}

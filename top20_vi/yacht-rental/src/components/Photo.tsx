import { images, type ImageKey } from '../content'
import { cx } from '../lib/cx'

/** Every photo on the site goes through the `images` map in content.ts. */
export function Photo({ name, alt, className, eager, priority, sizes }: { name: ImageKey; alt: string; className?: string; eager?: boolean; priority?: boolean; sizes?: string }) {
  return (
    <img
      src={images[name]}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      fetchPriority={priority ? 'high' : undefined}
      sizes={sizes}
      className={cx('block size-full object-cover', className)}
    />
  )
}

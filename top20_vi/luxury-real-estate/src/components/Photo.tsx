import { useState } from 'react'

import { IMAGES, type ImageKey } from '../content'
import { cx } from '../lib/cx'

/** Every photograph goes through IMAGES; this draws one with a shimmer until it loads. */
export function Photo({
  image,
  className,
  imgClassName,
  sizes,
  eager,
  alt,
}: {
  image: ImageKey
  className?: string
  imgClassName?: string
  sizes?: string
  eager?: boolean
  alt?: string
}) {
  const [loaded, setLoaded] = useState(false)
  const img = IMAGES[image]
  return (
    <div className={cx('relative overflow-hidden bg-stone', !loaded && 'skeleton', className)}>
      <img
        src={img.src}
        alt={alt ?? img.alt}
        sizes={sizes}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        onLoad={() => setLoaded(true)}
        ref={(el) => {
          if (el?.complete && el.naturalWidth) setLoaded(true)
        }}
        className={cx('size-full object-cover transition-opacity duration-500', loaded ? 'opacity-100' : 'opacity-0', imgClassName)}
      />
    </div>
  )
}

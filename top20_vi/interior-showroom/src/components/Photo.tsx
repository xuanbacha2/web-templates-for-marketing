import { useState, type ImgHTMLAttributes } from 'react'

import { cx } from '../lib/cx'

/** An image that shows a soft shimmer until it has loaded. */
export function Photo({
  className,
  imgClassName,
  ratio,
  alt,
  ...rest
}: ImgHTMLAttributes<HTMLImageElement> & { ratio?: string; imgClassName?: string; alt: string }) {
  const [loaded, setLoaded] = useState(false)
  return (
    <div className={cx('relative overflow-hidden bg-sand', !loaded && 'skeleton', className)} style={ratio ? { aspectRatio: ratio } : undefined}>
      <img
        alt={alt}
        loading="lazy"
        decoding="async"
        onLoad={() => setLoaded(true)}
        ref={(el) => {
          if (el?.complete && el.naturalWidth) setLoaded(true)
        }}
        className={cx('size-full object-cover transition-opacity duration-[var(--duration-slow)]', loaded ? 'opacity-100' : 'opacity-0', imgClassName)}
        {...rest}
      />
    </div>
  )
}

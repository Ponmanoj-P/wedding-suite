import { useState, type CSSProperties } from 'react'
import type { Photo } from '../../types'
import { photoSrcSet, photoUrl } from '../../lib/images'

interface SmartImageProps {
  photo: Photo
  /** Crop ratio (w/h). Omit to keep the photo's natural ratio. */
  crop?: number
  sizes?: string
  className?: string
  imgClassName?: string
  priority?: boolean
  style?: CSSProperties
  /** Fill the parent instead of reserving aspect-ratio space. */
  fill?: boolean
  maxWidth?: number
}

/**
 * Responsive, lazy-loaded image with a soft fade-in and a warm placeholder.
 * Reserves layout space via aspect-ratio to avoid layout shift.
 */
export function SmartImage({
  photo,
  crop,
  sizes = '100vw',
  className = '',
  imgClassName = '',
  priority = false,
  style,
  fill = false,
  maxWidth,
}: SmartImageProps) {
  const [loaded, setLoaded] = useState(false)
  const [failed, setFailed] = useState(false)
  const ratio = crop ?? photo.ratio

  return (
    <div
      className={`relative overflow-hidden bg-linen ${fill ? 'h-full w-full' : ''} ${className}`}
      style={fill ? style : { aspectRatio: String(ratio), ...style }}
    >
      {!loaded && !failed && (
        <div aria-hidden className="absolute inset-0 animate-pulse bg-gradient-to-br from-linen via-cream to-linen" />
      )}
      {failed ? (
        <div className="absolute inset-0 grid place-items-center p-4 text-center text-xs text-stone">
          Image unavailable
        </div>
      ) : (
        <img
          src={photoUrl(photo.id, { width: 1080, crop })}
          srcSet={photoSrcSet(photo, crop, maxWidth)}
          sizes={sizes}
          alt={photo.alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          fetchPriority={priority ? 'high' : 'auto'}
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ease-out ${
            loaded ? 'opacity-100' : 'opacity-0'
          } ${imgClassName}`}
          style={{ objectPosition: photo.focus ?? '50% 50%' }}
        />
      )}
    </div>
  )
}

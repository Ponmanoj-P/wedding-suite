import type { Photo } from '../types'

const BASE = 'https://images.unsplash.com/photo-'
const WIDTHS = [480, 768, 1080, 1440, 1920, 2400]

interface UrlOptions {
  width: number
  /** Optional crop aspect ratio (width / height). */
  crop?: number
  quality?: number
}

/** Build an optimised Unsplash CDN url (auto WebP/AVIF, resized, cropped). */
export function photoUrl(id: string, { width, crop, quality = 72 }: UrlOptions): string {
  const params = new URLSearchParams({
    auto: 'format',
    fit: 'crop',
    w: String(width),
    q: String(quality),
  })
  if (crop) params.set('h', String(Math.round(width / crop)))
  return `${BASE}${id}?${params.toString()}`
}

/** Responsive srcset for a photo, optionally cropped to a fixed ratio. */
export function photoSrcSet(photo: Photo, crop?: number, maxWidth = 2400): string {
  return WIDTHS.filter((w) => w <= maxWidth)
    .map((w) => `${photoUrl(photo.id, { width: w, crop })} ${w}w`)
    .join(', ')
}

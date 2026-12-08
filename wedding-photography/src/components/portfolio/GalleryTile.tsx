import { motion } from 'framer-motion'
import type { Photo } from '../../types'
import { Expand, Play } from '../ui/Icons'
import { SmartImage } from '../ui/SmartImage'

interface GalleryTileProps {
  photo: Photo
  caption?: string
  meta?: string
  isFilm?: boolean
  crop?: number
  sizes?: string
  onOpen: () => void
  className?: string
}

/** A gallery frame with a restrained hover: slow zoom, warm veil and caption lift. */
export function GalleryTile({ photo, caption, meta, isFilm, crop, sizes, onOpen, className = '' }: GalleryTileProps) {
  return (
    <motion.button
      type="button"
      onClick={onOpen}
      aria-label={`Open image: ${caption ?? photo.alt}`}
      className={`group relative block w-full cursor-zoom-in overflow-hidden text-left ${className}`}
      whileTap={{ scale: 0.99 }}
    >
      <SmartImage
        photo={photo}
        crop={crop}
        sizes={sizes}
        imgClassName="transition-transform duration-[1.6s] ease-[var(--ease-cine)] group-hover:scale-[1.045]"
      />
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/0 to-ink/0 opacity-0 transition-opacity duration-700 group-hover:opacity-100 group-focus-visible:opacity-100"
      />
      {isFilm && (
        <span className="label pointer-events-none absolute left-3 top-3 flex items-center gap-2 bg-ink/55 px-2.5 py-1.5 text-[0.58rem] text-ivory backdrop-blur-sm">
          <Play size={11} /> Film still
        </span>
      )}
      <span className="pointer-events-none absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-ivory/90 text-ink opacity-0 transition-all duration-500 group-hover:opacity-100 group-focus-visible:opacity-100">
        <Expand size={15} />
      </span>
      {(caption || meta) && (
        <span className="pointer-events-none absolute inset-x-0 bottom-0 translate-y-3 p-4 text-ivory opacity-0 transition-all duration-700 ease-[var(--ease-cine)] group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 md:p-5">
          {caption && <span className="block font-serif text-xl italic leading-tight">{caption}</span>}
          {meta && <span className="label mt-1.5 block text-[0.58rem] text-ivory/70">{meta}</span>}
        </span>
      )}
    </motion.button>
  )
}

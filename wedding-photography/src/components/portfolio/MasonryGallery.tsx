import { motion } from 'framer-motion'
import { useMemo, useState } from 'react'
import { categoryLabel } from '../../data/portfolio'
import { easeCine } from '../../lib/motion'
import type { Photo, PortfolioItem } from '../../types'
import { GalleryTile } from './GalleryTile'
import { Lightbox, type LightboxItem } from './Lightbox'

interface MasonryGalleryProps {
  /** Either portfolio items (with captions) or plain photos (story galleries). */
  items: (PortfolioItem | Photo)[]
  columns?: 2 | 3
  /** Unique key that changes when the visible set changes, to replay the entrance. */
  animationKey?: string
}

const isPortfolioItem = (i: PortfolioItem | Photo): i is PortfolioItem => 'category' in i

/** Editorial masonry layout (CSS columns) with a fullscreen lightbox. */
export function MasonryGallery({ items, columns = 3, animationKey }: MasonryGalleryProps) {
  const [open, setOpen] = useState<number | null>(null)

  const lightboxItems: LightboxItem[] = useMemo(
    () =>
      items.map((i) =>
        isPortfolioItem(i)
          ? {
              photo: i,
              caption: i.caption,
              meta: `${categoryLabel(i.category)} · ${i.location}`,
              badge: i.isFilmStill ? 'Film still' : undefined,
              href: i.storySlug ? `/stories/${i.storySlug}` : undefined,
            }
          : { photo: i, caption: i.alt },
      ),
    [items],
  )

  const colClass = columns === 2 ? 'columns-1 sm:columns-2' : 'columns-1 sm:columns-2 lg:columns-3'
  const sizes = columns === 2 ? '(min-width: 640px) 50vw, 100vw' : '(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw'

  return (
    <>
      <div key={animationKey} className={`${colClass} gap-4 md:gap-6`}>
        {items.map((item, i) => {
          const pi = isPortfolioItem(item) ? item : undefined
          return (
            <motion.div
              key={item.id + i}
              className="mb-4 break-inside-avoid md:mb-6"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '0px 0px -8% 0px' }}
              transition={{ duration: 0.9, ease: easeCine, delay: (i % 3) * 0.08 }}
            >
              <GalleryTile
                photo={item}
                caption={pi?.caption}
                meta={pi ? `${categoryLabel(pi.category)} · ${pi.location}` : undefined}
                isFilm={pi?.isFilmStill}
                sizes={sizes}
                onOpen={() => setOpen(i)}
              />
            </motion.div>
          )
        })}
      </div>
      <Lightbox items={lightboxItems} index={open} onClose={() => setOpen(null)} onChange={setOpen} />
    </>
  )
}

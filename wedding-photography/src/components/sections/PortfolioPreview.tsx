import { motion } from 'framer-motion'
import { useState } from 'react'
import { categoryLabel, featuredPortfolio } from '../../data/portfolio'
import { easeCine, inView } from '../../lib/motion'
import { GalleryTile } from '../portfolio/GalleryTile'
import { Lightbox } from '../portfolio/Lightbox'
import { ButtonLink } from '../ui/Button'
import { SectionHeading } from '../ui/SectionHeading'

/**
 * Editorial 12-column layout for six hand-picked frames.
 * Each slot sets its own span and crop for a magazine-like rhythm.
 */
const slots = [
  { cls: 'md:col-span-7', crop: 3 / 2 },
  { cls: 'md:col-span-5 md:mt-24', crop: 4 / 5 },
  { cls: 'md:col-span-4', crop: 4 / 5 },
  { cls: 'md:col-span-4 md:mt-16', crop: 4 / 5 },
  { cls: 'md:col-span-4 md:-mt-8', crop: 4 / 5 },
  { cls: 'md:col-span-6 md:col-start-4', crop: 16 / 10 },
]

export function PortfolioPreview() {
  const [open, setOpen] = useState<number | null>(null)
  const items = featuredPortfolio

  return (
    <section aria-labelledby="portfolio-preview" className="bg-cream/60 py-24 md:py-36">
      <div className="container-x">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="Selected Work"
            title={
              <span id="portfolio-preview">
                Frames we keep <em className="text-clay">coming back to</em>
              </span>
            }
            intro="A few favourites from recent seasons — from palace courtyards to mountain lakes."
          />
          <ButtonLink to="/portfolio" variant="outline" arrow className="self-start md:self-auto">
            View Full Portfolio
          </ButtonLink>
        </div>

        <div className="mt-14 grid grid-cols-2 gap-3 sm:gap-5 md:mt-20 md:grid-cols-12 md:gap-6">
          {items.map((item, i) => (
            <motion.div
              key={item.id}
              className={`${slots[i].cls} ${i === 0 || i === 5 ? 'col-span-2' : 'col-span-1'}`}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={inView}
              transition={{ duration: 1, ease: easeCine, delay: (i % 3) * 0.1 }}
            >
              <GalleryTile
                photo={item}
                crop={slots[i].crop}
                caption={item.caption}
                meta={`${categoryLabel(item.category)} · ${item.location}`}
                isFilm={item.isFilmStill}
                sizes="(min-width: 768px) 50vw, 100vw"
                onOpen={() => setOpen(i)}
              />
            </motion.div>
          ))}
        </div>
      </div>

      <Lightbox
        items={items.map((i) => ({
          photo: i,
          caption: i.caption,
          meta: `${categoryLabel(i.category)} · ${i.location}`,
          badge: i.isFilmStill ? 'Film still' : undefined,
          href: i.storySlug ? `/stories/${i.storySlug}` : undefined,
        }))}
        index={open}
        onClose={() => setOpen(null)}
        onChange={setOpen}
      />
    </section>
  )
}

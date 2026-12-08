import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { formatStoryDate } from '../../data/stories'
import { easeCine, inView } from '../../lib/motion'
import type { WeddingStory } from '../../types'
import { SmartImage } from '../ui/SmartImage'

interface StoryCardProps {
  story: WeddingStory
  index?: number
  variant?: 'feature' | 'standard'
}

export function StoryCard({ story, index = 0, variant = 'standard' }: StoryCardProps) {
  const feature = variant === 'feature'

  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={inView}
      transition={{ duration: 1, ease: easeCine, delay: (index % 2) * 0.12 }}
      className="group"
    >
      <Link
        to={`/stories/${story.slug}`}
        className={`block ${feature ? 'grid items-center gap-8 md:grid-cols-12 md:gap-12' : ''}`}
        aria-label={`${story.couple} — ${story.title}`}
      >
        <div className={`relative overflow-hidden ${feature ? 'md:col-span-8' : ''}`}>
          <SmartImage
            photo={story.cover}
            crop={feature ? 16 / 10 : 4 / 5}
            sizes={feature ? '(min-width: 768px) 66vw, 100vw' : '(min-width: 768px) 33vw, 100vw'}
            imgClassName="transition-transform duration-[1.8s] ease-[var(--ease-cine)] group-hover:scale-[1.04]"
          />
          <span
            aria-hidden
            className="absolute inset-0 bg-ink/0 transition-colors duration-700 group-hover:bg-ink/15"
          />
          <span className="label absolute bottom-4 left-4 bg-ivory/90 px-3 py-2 text-[0.58rem] text-ink backdrop-blur-sm">
            {story.location.split(',')[0]}
          </span>
        </div>

        <div className={feature ? 'md:col-span-4' : 'mt-6'}>
          <p className="label text-clay">{formatStoryDate(story.date)}</p>
          <h3
            className={`mt-3 leading-[1.08] text-ink transition-colors duration-500 group-hover:text-clay ${
              feature ? 'text-4xl md:text-5xl' : 'text-3xl'
            }`}
          >
            {story.couple}
          </h3>
          <p className={`mt-2 font-serif italic text-stone ${feature ? 'text-xl' : 'text-lg'}`}>{story.title}</p>
          {feature && <p className="mt-5 leading-relaxed text-stone">{story.excerpt}</p>}
          <span className="label mt-6 inline-flex items-center gap-3 text-ink">
            Read the story
            <span aria-hidden className="transition-transform duration-500 group-hover:translate-x-1.5">
              →
            </span>
          </span>
        </div>
      </Link>
    </motion.article>
  )
}

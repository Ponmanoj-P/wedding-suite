import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import type { Service } from '../../types'
import { SmartImage } from '../ui/SmartImage'

/** Compact image card used in the home services carousel. */
export function ServiceCard({ service, index }: { service: Service; index: number }) {
  return (
    <motion.article whileHover="hover" className="group relative h-full">
      <Link to={`/services#${service.id}`} className="flex h-full flex-col" aria-label={service.title}>
        <div className="relative overflow-hidden">
          <SmartImage
            photo={service.image}
            crop={3 / 4}
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 45vw, 80vw"
            imgClassName="transition-transform duration-[1.6s] ease-[var(--ease-cine)] group-hover:scale-[1.05]"
          />
          <span className="label absolute left-4 top-4 text-ivory drop-shadow">{String(index + 1).padStart(2, '0')}</span>
        </div>
        <div className="flex flex-1 flex-col border-b border-charcoal/10 pb-6 pt-6">
          <p className="label text-[0.6rem] text-clay">{service.tagline}</p>
          <h3 className="mt-3 text-[1.75rem] leading-tight text-ink">{service.title}</h3>
          <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-stone">{service.description}</p>
          <span className="label mt-auto inline-flex items-center gap-3 pt-6 text-ink">
            Discover
            <motion.span aria-hidden variants={{ hover: { x: 6 } }} transition={{ duration: 0.4 }}>
              →
            </motion.span>
          </span>
        </div>
      </Link>
    </motion.article>
  )
}

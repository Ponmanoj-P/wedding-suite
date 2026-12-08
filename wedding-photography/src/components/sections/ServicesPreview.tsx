import { motion } from 'framer-motion'
import { useRef } from 'react'
import { services } from '../../data/services'
import { easeCine, inView } from '../../lib/motion'
import { ButtonLink } from '../ui/Button'
import { ArrowLeft, ArrowRight } from '../ui/Icons'
import { SectionHeading } from '../ui/SectionHeading'
import { ServiceCard } from './ServiceCard'

/** Horizontally scrolling services rail — swipe on touch, arrows on desktop. */
export function ServicesPreview() {
  const rail = useRef<HTMLDivElement>(null)
  const scrollBy = (dir: 1 | -1) => {
    const el = rail.current
    if (!el) return
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: 'smooth' })
  }

  return (
    <section aria-labelledby="services-preview" className="overflow-hidden bg-cream/60 py-24 md:py-36">
      <div className="container-x">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="Services"
            title={<span id="services-preview">Coverage shaped around your celebration</span>}
            intro="Photography, film and heirloom albums — combined and tailored for each wedding after we’ve talked. No fixed packages, no pressure."
          />
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => scrollBy(-1)}
              aria-label="Scroll services left"
              className="hidden h-12 w-12 place-items-center rounded-full ring-1 ring-charcoal/20 transition hover:bg-ink hover:text-ivory md:grid"
            >
              <ArrowLeft />
            </button>
            <button
              type="button"
              onClick={() => scrollBy(1)}
              aria-label="Scroll services right"
              className="hidden h-12 w-12 place-items-center rounded-full ring-1 ring-charcoal/20 transition hover:bg-ink hover:text-ivory md:grid"
            >
              <ArrowRight />
            </button>
            <ButtonLink to="/services" variant="outline" arrow className="md:ml-3">
              All Services
            </ButtonLink>
          </div>
        </div>
      </div>

      <div
        ref={rail}
        className="no-scrollbar mt-14 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth md:mt-20 md:gap-8"
        style={{ paddingInline: 'max(1.25rem, calc((100vw - 88rem) / 2 + 4rem))', scrollPaddingInline: '1.25rem' }}
      >
        {services.map((s, i) => (
          <motion.div
            key={s.id}
            className="w-[78vw] shrink-0 snap-start sm:w-[44vw] lg:w-[25vw] xl:w-[22rem]"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={inView}
            transition={{ duration: 0.9, ease: easeCine, delay: Math.min(i, 4) * 0.08 }}
          >
            <ServiceCard service={s} index={i} />
          </motion.div>
        ))}
        <div aria-hidden className="w-1 shrink-0" />
      </div>
    </section>
  )
}

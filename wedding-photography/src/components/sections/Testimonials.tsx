import { AnimatePresence, motion, useReducedMotion, type PanInfo } from 'framer-motion'
import { useCallback, useEffect, useState } from 'react'
import { photos } from '../../data/photos'
import { testimonials, testimonialsAreSamples } from '../../data/testimonials'
import { easeCine } from '../../lib/motion'
import { ArrowLeft, ArrowRight, Star } from '../ui/Icons'
import { SectionHeading } from '../ui/SectionHeading'
import { SmartImage } from '../ui/SmartImage'

const AUTOPLAY_MS = 8000

export function Testimonials() {
  const [[index, dir], setState] = useState<[number, number]>([0, 0])
  const [paused, setPaused] = useState(false)
  const reduce = useReducedMotion()
  const count = testimonials.length
  const t = testimonials[index]

  const go = useCallback(
    (step: number) => setState(([i]) => [(i + step + count) % count, step]),
    [count],
  )

  useEffect(() => {
    if (paused || reduce) return
    const id = window.setTimeout(() => go(1), AUTOPLAY_MS)
    return () => window.clearTimeout(id)
  }, [index, paused, reduce, go])

  const onDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.x < -60) go(1)
    else if (info.offset.x > 60) go(-1)
  }

  return (
    <section aria-labelledby="testimonials" className="relative overflow-hidden py-24 md:py-36">
      <div className="container-x grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="relative hidden lg:col-span-4 lg:block">
          <SmartImage photo={photos.foreheadKiss} crop={3 / 4} sizes="30vw" />
          <span aria-hidden className="absolute -bottom-6 -right-6 -z-10 h-full w-full border border-sand/50" />
        </div>

        <div className="lg:col-span-8 lg:pl-6">
          <SectionHeading
            eyebrow="Kind Words"
            title={<span id="testimonials">From our couples</span>}
          />

          <div
            className="relative mt-10 md:mt-14"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocus={() => setPaused(true)}
            onBlur={() => setPaused(false)}
            role="region"
            aria-roledescription="carousel"
            aria-label="Client testimonials"
          >
            <span aria-hidden className="pointer-events-none absolute -left-2 -top-14 font-serif text-[9rem] leading-none text-champagne/50 md:-left-6 md:-top-20 md:text-[12rem]">
              “
            </span>

            <div className="relative min-h-[19rem] sm:min-h-[16rem] md:min-h-[15rem]">
              <AnimatePresence mode="wait" custom={dir} initial={false}>
                <motion.figure
                  key={t.id}
                  custom={dir}
                  variants={{
                    enter: (d: number) => ({ opacity: 0, x: d >= 0 ? 40 : -40 }),
                    center: { opacity: 1, x: 0 },
                    exit: (d: number) => ({ opacity: 0, x: d >= 0 ? -40 : 40 }),
                  }}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.7, ease: easeCine }}
                  drag="x"
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.35}
                  onDragEnd={onDragEnd}
                  className="relative cursor-grab touch-pan-y active:cursor-grabbing"
                  aria-roledescription="slide"
                  aria-label={`${index + 1} of ${count}`}
                >
                  {t.rating && (
                    <div className="flex gap-1 text-sand" aria-label={`Rated ${t.rating} out of 5`} role="img">
                      {Array.from({ length: 5 }, (_, i) => (
                        <Star key={i} size={14} filled={i < t.rating!} />
                      ))}
                    </div>
                  )}
                  <blockquote className="mt-6 font-serif text-[1.55rem] leading-[1.35] text-ink sm:text-3xl md:text-[2.1rem]">
                    {t.quote}
                  </blockquote>
                  <figcaption className="mt-8 flex flex-wrap items-baseline gap-x-4 gap-y-1">
                    <span className="label text-ink">{t.name}</span>
                    <span className="text-sm text-stone">
                      {t.event} · {t.location}
                    </span>
                  </figcaption>
                </motion.figure>
              </AnimatePresence>
            </div>

            <div className="mt-10 flex items-center justify-between gap-6 border-t border-charcoal/10 pt-6">
              <div className="flex items-center gap-2">
                {testimonials.map((item, i) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setState([i, i > index ? 1 : -1])}
                    aria-label={`Show testimonial ${i + 1}`}
                    aria-current={i === index}
                    className="grid h-8 w-8 place-items-center"
                  >
                    <span
                      className={`block h-1.5 rounded-full transition-all duration-500 ${
                        i === index ? 'w-6 bg-ink' : 'w-1.5 bg-charcoal/25 hover:bg-charcoal/50'
                      }`}
                    />
                  </button>
                ))}
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => go(-1)}
                  aria-label="Previous testimonial"
                  className="grid h-12 w-12 place-items-center rounded-full ring-1 ring-charcoal/20 transition hover:bg-ink hover:text-ivory"
                >
                  <ArrowLeft />
                </button>
                <button
                  type="button"
                  onClick={() => go(1)}
                  aria-label="Next testimonial"
                  className="grid h-12 w-12 place-items-center rounded-full ring-1 ring-charcoal/20 transition hover:bg-ink hover:text-ivory"
                >
                  <ArrowRight />
                </button>
              </div>
            </div>

            {testimonialsAreSamples && (
              <p className="mt-6 text-xs italic text-stone/80">
                Demo content: these testimonials are fictional samples for illustration and are not reviews from real clients.
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

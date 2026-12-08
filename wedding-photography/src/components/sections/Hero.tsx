import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { photos } from '../../data/photos'
import { studio } from '../../data/studio'
import { easeCine } from '../../lib/motion'
import { ButtonLink } from '../ui/Button'
import { SmartImage } from '../ui/SmartImage'

const slides = [
  { photo: photos.goldenKiss, caption: 'Clara & Julien', place: 'Nashik Valley' },
  { photo: photos.bouquetGlow, caption: 'In the garden', place: 'Kodaikanal' },
  { photo: photos.hilltopWalk, caption: 'Maya & Arjun', place: 'Spiti Valley' },
]

const SLIDE_MS = 7000
const headline = ['Every Love Story', 'Deserves to Be', 'Remembered.']

export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '22%'])
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '40%'])
  const contentOpacity = useTransform(scrollYProgress, [0, 0.55], [1, 0])

  useEffect(() => {
    if (reduce || paused) return
    const t = window.setTimeout(() => setIndex((i) => (i + 1) % slides.length), SLIDE_MS)
    return () => window.clearTimeout(t)
  }, [index, reduce, paused])

  const slide = slides[index]

  return (
    <section
      ref={ref}
      aria-label="Introduction"
      className="grain relative isolate h-[100svh] min-h-[600px] overflow-hidden bg-ink text-ivory"
    >
      {/* Image layer */}
      <motion.div className="absolute inset-0 -z-20" style={{ y: reduce ? 0 : imageY }}>
        <motion.div
          className="absolute inset-0"
          initial={{ scale: reduce ? 1 : 1.18 }}
          animate={{ scale: 1 }}
          transition={{ duration: 3.2, ease: easeCine }}
        >
          <AnimatePresence initial={false}>
            <motion.div
              key={index}
              className="absolute inset-0"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.8, ease: 'easeInOut' }}
            >
              <motion.div
                className="h-full w-full"
                initial={{ scale: 1.08 }}
                animate={{ scale: reduce ? 1.08 : 1 }}
                transition={{ duration: SLIDE_MS / 1000 + 2, ease: 'linear' }}
              >
                <SmartImage photo={slide.photo} fill priority={index === 0} sizes="100vw" maxWidth={2400} />
              </motion.div>
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </motion.div>

      {/* Tonal grade for legibility */}
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-ink/90 via-ink/25 to-ink/45" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-ink/55 via-transparent to-transparent" />

      {/* Cinematic letterbox reveal */}
      {!reduce && (
        <>
          <motion.div
            aria-hidden
            className="absolute inset-x-0 top-0 z-20 bg-ink"
            initial={{ height: '50%' }}
            animate={{ height: '0%' }}
            transition={{ duration: 1.6, ease: easeCine, delay: 0.15 }}
          />
          <motion.div
            aria-hidden
            className="absolute inset-x-0 bottom-0 z-20 bg-ink"
            initial={{ height: '50%' }}
            animate={{ height: '0%' }}
            transition={{ duration: 1.6, ease: easeCine, delay: 0.15 }}
          />
        </>
      )}

      {/* Content */}
      <motion.div
        style={{ y: reduce ? 0 : contentY, opacity: reduce ? 1 : contentOpacity }}
        className="container-x relative flex h-full flex-col justify-end pb-28 pt-32 md:pb-32"
      >
        <motion.p
          className="label flex items-center gap-4 text-champagne"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.2, ease: easeCine }}
        >
          <span aria-hidden className="h-px w-10 bg-current opacity-60" />
          {studio.descriptor}
        </motion.p>

        <h1 className="mt-6 max-w-[16ch] text-[2.9rem] leading-[1.02] sm:text-[4.2rem] lg:text-[5.4rem] xl:text-[6rem]">
          <span className="sr-only">{studio.tagline}</span>
          {headline.map((line, i) => (
            <span key={line} aria-hidden className="block overflow-hidden pb-[0.08em]">
              <motion.span
                className={`block ${i === 2 ? 'italic text-champagne/95' : ''}`}
                initial={{ y: reduce ? 0 : '110%', opacity: reduce ? 0 : 1 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{ duration: 1.3, delay: 1.25 + i * 0.13, ease: easeCine }}
              >
                {line}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.p
          className="mt-7 max-w-md text-base leading-relaxed text-ivory/80 sm:text-lg"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 1.75, ease: easeCine }}
        >
          {studio.intro}
        </motion.p>

        <motion.div
          className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 1.95, ease: easeCine }}
        >
          <ButtonLink to="/stories" variant="light" arrow className="w-full sm:w-auto">
            Explore Our Stories
          </ButtonLink>
          <ButtonLink to="/contact#enquire" variant="ghost-light" className="w-full sm:w-auto">
            Enquire Now
          </ButtonLink>
        </motion.div>
      </motion.div>

      {/* Slide meta + controls */}
      <motion.div
        className="absolute inset-x-0 bottom-0 z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2, delay: 2.3 }}
      >
        <div className="container-x flex items-end justify-between gap-6 pb-7 md:pb-9">
          <div className="hidden items-center gap-3 text-ivory/60 md:flex" aria-hidden>
            <span className="label">Scroll</span>
            <span className="relative block h-px w-14 overflow-hidden bg-ivory/20">
              <motion.span
                className="absolute inset-y-0 left-0 w-1/2 bg-ivory/80"
                animate={reduce ? undefined : { x: ['-100%', '200%'] }}
                transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
              />
            </span>
          </div>

          <div
            className="ml-auto flex items-center gap-5"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
          >
            <AnimatePresence mode="wait">
              <motion.p
                key={index}
                className="hidden text-right text-sm text-ivory/70 sm:block"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.6 }}
              >
                <span className="font-serif text-base italic text-ivory">{slide.caption}</span>
                <span className="mx-2 opacity-40">—</span>
                {slide.place}
              </motion.p>
            </AnimatePresence>
            <div className="flex items-center gap-2" role="group" aria-label="Hero slides">
              {slides.map((s, i) => (
                <button
                  key={s.photo.id}
                  type="button"
                  onClick={() => setIndex(i)}
                  aria-label={`Show slide ${i + 1}: ${s.caption}`}
                  aria-current={i === index}
                  className="group relative grid h-8 w-10 place-items-center"
                >
                  <span className="relative block h-px w-full overflow-hidden bg-ivory/25">
                    {i === index && (
                      <motion.span
                        key={`${index}-${paused}`}
                        className="absolute inset-y-0 left-0 bg-ivory"
                        initial={{ width: reduce || paused ? '100%' : '0%' }}
                        animate={{ width: '100%' }}
                        transition={{ duration: reduce || paused ? 0 : SLIDE_MS / 1000, ease: 'linear' }}
                      />
                    )}
                  </span>
                </button>
              ))}
            </div>
            <span className="label tabular-nums text-ivory/60" aria-hidden>
              0{index + 1} / 0{slides.length}
            </span>
          </div>
        </div>
      </motion.div>
    </section>
  )
}

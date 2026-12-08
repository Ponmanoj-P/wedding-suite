import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { useRef, type ReactNode } from 'react'
import type { Photo } from '../../types'
import { easeCine } from '../../lib/motion'
import { SmartImage } from './SmartImage'

interface PageHeaderProps {
  eyebrow: string
  title: ReactNode
  intro?: ReactNode
  photo: Photo
  children?: ReactNode
  tall?: boolean
}

/** Cinematic image banner used at the top of inner pages. */
export function PageHeader({ eyebrow, title, intro, photo, children, tall = false }: PageHeaderProps) {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '18%'])
  const fadeOut = useTransform(scrollYProgress, [0, 0.7], [1, 0])

  return (
    <header
      ref={ref}
      className={`grain relative isolate flex items-end overflow-hidden bg-ink text-ivory ${
        tall ? 'min-h-[88svh]' : 'min-h-[68svh] md:min-h-[74svh]'
      }`}
    >
      <motion.div
        className="absolute inset-0 -z-10"
        style={{ y: reduce ? 0 : y }}
        initial={{ scale: reduce ? 1 : 1.12, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 2.2, ease: easeCine }}
      >
        <SmartImage photo={photo} fill priority sizes="100vw" />
      </motion.div>
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-ink/85 via-ink/35 to-ink/40" />

      <motion.div style={{ opacity: reduce ? 1 : fadeOut }} className="container-x pb-14 pt-36 md:pb-20">
        <motion.p
          className="label flex items-center gap-4 text-champagne"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.5, ease: easeCine }}
        >
          <span aria-hidden className="h-px w-8 bg-current opacity-60" />
          {eyebrow}
        </motion.p>
        <motion.h1
          className="mt-5 max-w-4xl text-[2.6rem] leading-[1.04] sm:text-6xl lg:text-7xl"
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 0.65, ease: easeCine }}
        >
          {title}
        </motion.h1>
        {intro && (
          <motion.p
            className="mt-6 max-w-xl text-base leading-relaxed text-ivory/80 sm:text-lg"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.85, ease: easeCine }}
          >
            {intro}
          </motion.p>
        )}
        {children && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.05 }}
            className="mt-8"
          >
            {children}
          </motion.div>
        )}
      </motion.div>
    </header>
  )
}

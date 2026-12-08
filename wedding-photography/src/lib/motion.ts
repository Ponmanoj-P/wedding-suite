import type { Transition, Variants } from 'framer-motion'

export const easeCine = [0.22, 1, 0.36, 1] as const

export const slow: Transition = { duration: 1.1, ease: easeCine }

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: easeCine } },
}

export const fade: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 1, ease: easeCine } },
}

export const stagger = (gap = 0.12, delay = 0): Variants => ({
  hidden: {},
  show: { transition: { staggerChildren: gap, delayChildren: delay } },
})

/** Shared viewport settings for scroll-triggered reveals. */
export const inView = { once: true, margin: '0px 0px -12% 0px' } as const

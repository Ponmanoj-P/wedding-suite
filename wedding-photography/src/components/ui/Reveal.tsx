import { motion, type HTMLMotionProps } from 'framer-motion'
import { fadeUp, inView, stagger } from '../../lib/motion'

type RevealProps = HTMLMotionProps<'div'> & { delay?: number }

/** Fades and lifts its children into view once, when scrolled into the viewport. */
export function Reveal({ children, delay = 0, ...rest }: RevealProps) {
  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={inView}
      variants={{
        hidden: fadeUp.hidden,
        show: { ...(fadeUp.show as object), transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1], delay } },
      }}
      {...rest}
    >
      {children}
    </motion.div>
  )
}

/** Staggers direct <RevealItem> children into view. */
export function RevealGroup({ children, gap = 0.12, ...rest }: HTMLMotionProps<'div'> & { gap?: number }) {
  return (
    <motion.div initial="hidden" whileInView="show" viewport={inView} variants={stagger(gap)} {...rest}>
      {children}
    </motion.div>
  )
}

export function RevealItem({ children, ...rest }: HTMLMotionProps<'div'>) {
  return (
    <motion.div variants={fadeUp} {...rest}>
      {children}
    </motion.div>
  )
}

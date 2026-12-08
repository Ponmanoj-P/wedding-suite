import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import type { Photo } from '../../types'
import { SmartImage } from './SmartImage'

interface ParallaxImageProps {
  photo: Photo
  crop?: number
  sizes?: string
  className?: string
  /** Travel distance as a percentage of height. */
  strength?: number
  /** Fill the parent's height instead of reserving aspect-ratio space. */
  fill?: boolean
}

/** Image that drifts gently against the scroll direction. */
export function ParallaxImage({ photo, crop, sizes, className = '', strength = 10, fill = false }: ParallaxImageProps) {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [`-${strength}%`, `${strength}%`])

  return (
    <div
      ref={ref}
      className={`relative overflow-hidden bg-linen ${fill ? 'h-full' : ''} ${className}`}
      style={fill ? undefined : { aspectRatio: String(crop ?? photo.ratio) }}
    >
      <motion.div
        className="absolute inset-x-0"
        style={{ y: reduce ? 0 : y, top: `-${strength}%`, bottom: `-${strength}%` }}
      >
        <SmartImage photo={photo} sizes={sizes} fill className="h-full" />
      </motion.div>
    </div>
  )
}

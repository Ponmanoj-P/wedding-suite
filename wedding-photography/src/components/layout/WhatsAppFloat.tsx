import { motion, useMotionValueEvent, useScroll } from 'framer-motion'
import { useState } from 'react'
import { whatsappHref } from '../../data/studio'
import { WhatsApp } from '../ui/Icons'

/** Floating WhatsApp shortcut — appears once the visitor starts scrolling. */
export function WhatsAppFloat() {
  const { scrollY } = useScroll()
  const [visible, setVisible] = useState(false)
  useMotionValueEvent(scrollY, 'change', (y) => setVisible(y > 500))

  return (
    <motion.a
      href={whatsappHref()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with the studio on WhatsApp"
      initial={false}
      animate={{ opacity: visible ? 1 : 0, y: visible ? 0 : 16, pointerEvents: visible ? 'auto' : 'none' }}
      whileHover={{ scale: 1.06 }}
      whileTap={{ scale: 0.96 }}
      transition={{ duration: 0.5 }}
      className="fixed bottom-5 right-5 z-30 grid h-14 w-14 place-items-center rounded-full bg-ink text-ivory shadow-[0_10px_30px_-10px_rgba(26,24,21,0.6)] ring-1 ring-ivory/10 md:bottom-8 md:right-8"
    >
      <WhatsApp size={24} />
    </motion.a>
  )
}

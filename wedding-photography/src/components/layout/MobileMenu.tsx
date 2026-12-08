import { motion } from 'framer-motion'
import { useEffect, useRef } from 'react'
import { NavLink } from 'react-router-dom'
import { photos } from '../../data/photos'
import { navigation, studio, whatsappHref } from '../../data/studio'
import { useLockBodyScroll } from '../../hooks/useLockBodyScroll'
import { easeCine } from '../../lib/motion'
import { ButtonLink } from '../ui/Button'
import { SmartImage } from '../ui/SmartImage'

export function MobileMenu({ onClose }: { onClose: () => void }) {
  const firstLink = useRef<HTMLAnchorElement>(null)
  useLockBodyScroll(true)

  useEffect(() => {
    firstLink.current?.focus({ preventScroll: true })
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  return (
    <motion.div
      id="mobile-menu"
      role="dialog"
      aria-modal="true"
      aria-label="Site menu"
      className="fixed inset-0 z-40 flex flex-col overflow-y-auto bg-ink text-ivory lg:hidden"
      initial={{ clipPath: 'inset(0 0 100% 0)' }}
      animate={{ clipPath: 'inset(0 0 0% 0)' }}
      exit={{ clipPath: 'inset(0 0 100% 0)' }}
      transition={{ duration: 0.8, ease: easeCine }}
    >
      <div aria-hidden className="absolute inset-0 -z-10 opacity-25">
        <SmartImage photo={photos.bouquetGlow} fill sizes="100vw" />
        <div className="absolute inset-0 bg-gradient-to-b from-ink via-ink/80 to-ink" />
      </div>

      <nav aria-label="Mobile" className="container-x flex flex-1 flex-col justify-center pb-10 pt-28">
        <ul className="space-y-1">
          {navigation.map((item, i) => (
            <motion.li
              key={item.to}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10, transition: { duration: 0.2 } }}
              transition={{ duration: 0.7, delay: 0.25 + i * 0.06, ease: easeCine }}
            >
              <NavLink
                ref={i === 0 ? firstLink : undefined}
                to={item.to}
                end={item.to === '/'}
                onClick={onClose}
                className={({ isActive }) =>
                  `group flex items-baseline gap-4 py-1.5 font-serif text-[2.6rem] leading-tight transition-colors sm:text-6xl ${
                    isActive ? 'text-champagne' : 'text-ivory hover:text-champagne'
                  }`
                }
              >
                <span className="label w-6 text-[0.6rem] text-ivory/40">0{i + 1}</span>
                <span className="italic">{item.label}</span>
              </NavLink>
            </motion.li>
          ))}
        </ul>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="mt-12 space-y-8"
        >
          <div className="flex flex-col gap-3 sm:flex-row">
            <ButtonLink to="/contact#enquire" variant="light" arrow className="w-full sm:w-auto">
              Enquire Now
            </ButtonLink>
            <ButtonLink to={whatsappHref()} variant="ghost-light" className="w-full sm:w-auto">
              WhatsApp Us
            </ButtonLink>
          </div>
          <div className="hairline text-ivory" />
          <div className="grid grid-cols-2 gap-6 text-sm text-ivory/70">
            <div>
              <p className="label mb-2 text-ivory/40">Write</p>
              <a href={`mailto:${studio.contact.email}`} className="break-all hover:text-ivory">
                {studio.contact.email}
              </a>
            </div>
            <div>
              <p className="label mb-2 text-ivory/40">Follow</p>
              <ul className="space-y-1">
                {studio.social.slice(0, 2).map((s) => (
                  <li key={s.label}>
                    <a href={s.href} target="_blank" rel="noopener noreferrer" className="hover:text-ivory">
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>
      </nav>
    </motion.div>
  )
}

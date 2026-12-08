import { AnimatePresence, motion } from 'framer-motion'
import { useEffect } from 'react'
import { useLocation, useOutlet } from 'react-router-dom'
import { Footer } from './Footer'
import { Navbar } from './Navbar'
import { WhatsAppFloat } from './WhatsAppFloat'

function scrollToHash(hash: string) {
  document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

export function Layout() {
  const location = useLocation()
  const outlet = useOutlet()

  // Same-page hash links (e.g. "Enquire Now" while already on /contact).
  // Waits for the incoming page to finish its transition before scrolling.
  useEffect(() => {
    if (!location.hash) return
    const t = window.setTimeout(() => scrollToHash(location.hash), 550)
    return () => window.clearTimeout(t)
  }, [location.hash, location.key])

  return (
    <>
      <a
        href="#main"
        className="label fixed left-4 top-4 z-[60] -translate-y-24 bg-ivory px-4 py-3 text-ink focus:translate-y-0"
      >
        Skip to content
      </a>
      <Navbar />
      <AnimatePresence
        mode="wait"
        initial={false}
        onExitComplete={() => {
          // Old page has faded out: reset scroll before the new one fades in.
          if (!window.location.hash) window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior })
        }}
      >
        <motion.main
          id="main"
          key={location.pathname}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, transition: { duration: 0.6, ease: 'easeOut' } }}
          exit={{ opacity: 0, transition: { duration: 0.3, ease: 'easeIn' } }}
        >
          {outlet}
        </motion.main>
      </AnimatePresence>
      <Footer />
      <WhatsAppFloat />
    </>
  )
}

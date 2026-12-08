import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion'
import { useEffect, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { navigation } from '../../data/studio'
import { easeCine } from '../../lib/motion'
import { ButtonLink } from '../ui/Button'
import { Logo } from './Logo'
import { MobileMenu } from './MobileMenu'

export function Navbar() {
  const { scrollY } = useScroll()
  const [solid, setSolid] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [open, setOpen] = useState(false)
  const location = useLocation()

  useMotionValueEvent(scrollY, 'change', (y) => {
    const prev = scrollY.getPrevious() ?? 0
    setSolid(y > 60)
    setHidden(y > 480 && y > prev && !open)
  })

  // Close the menu on navigation; re-evaluate the bar on route change.
  useEffect(() => {
    setOpen(false)
    setHidden(false)
    setSolid(window.scrollY > 60)
  }, [location.pathname])

  const light = !solid || open

  return (
    <>
      <motion.header
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: hidden ? '-100%' : 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: easeCine }}
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,backdrop-filter,box-shadow] duration-700 ${
          solid && !open ? 'bg-ivory/88 shadow-[0_1px_0_rgba(43,39,35,0.08)] backdrop-blur-md' : 'bg-transparent'
        }`}
      >
        {!solid && (
          <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-ink/45 to-transparent" />
        )}
        <nav aria-label="Primary" className="container-x flex h-20 items-center justify-between md:h-24">
          <Logo tone={light ? 'light' : 'dark'} onClick={() => setOpen(false)} />

          <ul className="hidden items-center gap-9 lg:flex">
            {navigation.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `label group relative py-2 transition-colors duration-500 ${
                      light ? 'text-ivory/85 hover:text-ivory' : 'text-charcoal/75 hover:text-ink'
                    } ${isActive ? (light ? '!text-ivory' : '!text-ink') : ''}`
                  }
                >
                  {({ isActive }) => (
                    <>
                      {item.label}
                      <span
                        aria-hidden
                        className={`absolute -bottom-0.5 left-0 h-px w-full origin-left bg-current transition-transform duration-500 ease-[var(--ease-cine)] ${
                          isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                        }`}
                      />
                    </>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-3">
            <div className="hidden sm:block">
              <ButtonLink
                to="/contact#enquire"
                variant={light ? 'ghost-light' : 'solid'}
                className="!px-5 !py-3"
              >
                Enquire Now
              </ButtonLink>
            </div>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
              className={`relative -mr-2 grid h-12 w-12 place-items-center lg:hidden ${light ? 'text-ivory' : 'text-ink'}`}
            >
              <span className="relative block h-3 w-7">
                <motion.span
                  className="absolute left-0 top-0 h-px w-full bg-current"
                  animate={open ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
                  transition={{ duration: 0.5, ease: easeCine }}
                />
                <motion.span
                  className="absolute bottom-0 right-0 h-px bg-current"
                  animate={open ? { rotate: -45, y: -5, width: '100%' } : { rotate: 0, y: 0, width: '65%' }}
                  transition={{ duration: 0.5, ease: easeCine }}
                />
              </span>
            </button>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>{open && <MobileMenu onClose={() => setOpen(false)} />}</AnimatePresence>
    </>
  )
}

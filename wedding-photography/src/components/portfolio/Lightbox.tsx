import { AnimatePresence, motion, type PanInfo } from 'framer-motion'
import { useCallback, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { useLockBodyScroll } from '../../hooks/useLockBodyScroll'
import { photoSrcSet, photoUrl } from '../../lib/images'
import { easeCine } from '../../lib/motion'
import type { Photo } from '../../types'
import { ArrowLeft, ArrowRight, Close } from '../ui/Icons'

export interface LightboxItem {
  photo: Photo
  caption?: string
  meta?: string
  badge?: string
  href?: string
  hrefLabel?: string
}

interface LightboxProps {
  items: LightboxItem[]
  index: number | null
  onClose: () => void
  onChange: (index: number) => void
}

const SWIPE_DISTANCE = 70
const SWIPE_VELOCITY = 450

export function Lightbox({ items, index, onClose, onChange }: LightboxProps) {
  return (
    <AnimatePresence>
      {index !== null && items[index] && (
        <LightboxDialog items={items} index={index} onClose={onClose} onChange={onChange} />
      )}
    </AnimatePresence>
  )
}

function LightboxDialog({ items, index, onClose, onChange }: LightboxProps & { index: number }) {
  const [direction, setDirection] = useState(0)
  const [loaded, setLoaded] = useState<Record<string, boolean>>({})
  const dialogRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const item = items[index]
  const count = items.length
  useLockBodyScroll(true)

  const go = useCallback(
    (step: number) => {
      setDirection(step)
      onChange((index + step + count) % count)
    },
    [index, count, onChange],
  )

  // Focus management + keyboard controls
  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null
    closeRef.current?.focus({ preventScroll: true })
    return () => previouslyFocused?.focus({ preventScroll: true })
  }, [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      else if (e.key === 'ArrowRight') go(1)
      else if (e.key === 'ArrowLeft') go(-1)
      else if (e.key === 'Tab' && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll<HTMLElement>('button, a[href]')
        const first = focusables[0]
        const last = focusables[focusables.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [go, onClose])

  // Preload neighbours for instant navigation
  useEffect(() => {
    if (count < 2) return
    ;[1, -1].forEach((step) => {
      const n = items[(index + step + count) % count]
      const img = new Image()
      img.src = photoUrl(n.photo.id, { width: 1440 })
    })
  }, [index, items, count])

  const onDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.x < -SWIPE_DISTANCE || info.velocity.x < -SWIPE_VELOCITY) go(1)
    else if (info.offset.x > SWIPE_DISTANCE || info.velocity.x > SWIPE_VELOCITY) go(-1)
  }

  const isLoaded = loaded[item.photo.id]

  return (
    <motion.div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={`Image ${index + 1} of ${count}: ${item.caption ?? item.photo.alt}`}
      className="fixed inset-0 z-[70] flex flex-col bg-ink/[0.97] text-ivory"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
    >
      {/* Top bar */}
      <div className="flex items-center justify-between px-4 py-4 md:px-8 md:py-6">
        <p className="label tabular-nums text-ivory/60" aria-live="polite">
          {String(index + 1).padStart(2, '0')} <span className="mx-1 opacity-50">/</span>{' '}
          {String(count).padStart(2, '0')}
        </p>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          className="group -mr-2 flex items-center gap-3 p-2 text-ivory/80 transition-colors hover:text-ivory"
          aria-label="Close gallery"
        >
          <span className="label hidden sm:inline">Close</span>
          <Close size={24} className="transition-transform duration-500 group-hover:rotate-90" />
        </button>
      </div>

      {/* Stage */}
      <div className="relative flex min-h-0 flex-1 items-center justify-center overflow-hidden px-0 md:px-24">
        <AnimatePresence initial={false} custom={direction} mode="popLayout">
          <motion.div
            key={item.photo.id + index}
            custom={direction}
            variants={{
              enter: (d: number) => ({ opacity: 0, x: d === 0 ? 0 : d > 0 ? 80 : -80, scale: d === 0 ? 0.96 : 1 }),
              center: { opacity: 1, x: 0, scale: 1 },
              exit: (d: number) => ({ opacity: 0, x: d > 0 ? -80 : 80 }),
            }}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.6, ease: easeCine }}
            drag={count > 1 ? 'x' : false}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.5}
            onDragEnd={onDragEnd}
            className="relative flex h-full w-full touch-pan-y items-center justify-center"
          >
            {!isLoaded && (
              <span
                aria-hidden
                className="absolute h-8 w-8 animate-spin rounded-full border border-ivory/20 border-t-ivory/70"
              />
            )}
            <img
              src={photoUrl(item.photo.id, { width: 1440 })}
              srcSet={photoSrcSet(item.photo, undefined, 2400)}
              sizes="(min-width: 768px) 85vw, 100vw"
              alt={item.photo.alt}
              draggable={false}
              onLoad={() => setLoaded((l) => ({ ...l, [item.photo.id]: true }))}
              className={`max-h-full max-w-full select-none object-contain transition-opacity duration-700 ${
                isLoaded ? 'opacity-100' : 'opacity-0'
              }`}
              style={{ aspectRatio: String(item.photo.ratio) }}
            />
          </motion.div>
        </AnimatePresence>

        {count > 1 && (
          <>
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Previous image"
              className="absolute left-2 top-1/2 hidden h-14 w-14 -translate-y-1/2 place-items-center rounded-full text-ivory/70 ring-1 ring-ivory/15 transition hover:bg-ivory hover:text-ink md:left-8 md:grid"
            >
              <ArrowLeft size={22} />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Next image"
              className="absolute right-2 top-1/2 hidden h-14 w-14 -translate-y-1/2 place-items-center rounded-full text-ivory/70 ring-1 ring-ivory/15 transition hover:bg-ivory hover:text-ink md:right-8 md:grid"
            >
              <ArrowRight size={22} />
            </button>
          </>
        )}
      </div>

      {/* Caption */}
      <div className="flex min-h-24 items-center justify-between gap-4 px-4 py-5 md:px-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="min-w-0"
          >
            {item.badge && <p className="label mb-1 text-[0.6rem] text-champagne">{item.badge}</p>}
            <p className="truncate font-serif text-xl italic md:text-2xl">{item.caption ?? item.photo.alt}</p>
            {item.meta && <p className="mt-1 text-sm text-ivory/55">{item.meta}</p>}
          </motion.div>
        </AnimatePresence>
        <div className="flex shrink-0 items-center gap-2">
          {item.href && (
            <Link
              to={item.href}
              onClick={onClose}
              className="label hidden border-b border-ivory/40 pb-1 text-ivory/80 hover:text-ivory sm:inline"
            >
              {item.hrefLabel ?? 'View story'}
            </Link>
          )}
          {count > 1 && (
            <div className="flex md:hidden">
              <button type="button" onClick={() => go(-1)} aria-label="Previous image" className="grid h-12 w-12 place-items-center">
                <ArrowLeft size={22} />
              </button>
              <button type="button" onClick={() => go(1)} aria-label="Next image" className="grid h-12 w-12 place-items-center">
                <ArrowRight size={22} />
              </button>
            </div>
          )}
        </div>
      </div>
      <p className="sr-only">Use the left and right arrow keys, or swipe, to move between images.</p>
    </motion.div>
  )
}

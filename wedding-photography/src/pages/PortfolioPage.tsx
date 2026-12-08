import { AnimatePresence, motion } from 'framer-motion'
import { useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { CategoryFilter, type FilterValue } from '../components/portfolio/CategoryFilter'
import { MasonryGallery } from '../components/portfolio/MasonryGallery'
import { EnquiryBand } from '../components/sections/EnquiryBand'
import { Button } from '../components/ui/Button'
import { PageHeader } from '../components/ui/PageHeader'
import { photos } from '../data/photos'
import { categories, portfolio } from '../data/portfolio'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

const isCategory = (v: string | null): v is FilterValue =>
  v === 'all' || categories.some((c) => c.id === v)

export default function PortfolioPage() {
  useDocumentTitle('Portfolio')
  const [params, setParams] = useSearchParams()
  const raw = params.get('category')
  const active: FilterValue = isCategory(raw) ? raw : 'all'

  const setActive = (v: FilterValue) => {
    setParams(v === 'all' ? {} : { category: v }, { replace: true, preventScrollReset: true })
  }

  const counts = useMemo(() => {
    const c = { all: portfolio.length } as Record<FilterValue, number>
    categories.forEach((cat) => (c[cat.id] = portfolio.filter((p) => p.category === cat.id).length))
    return c
  }, [])

  const items = useMemo(
    () => (active === 'all' ? portfolio : portfolio.filter((p) => p.category === active)),
    [active],
  )
  const meta = categories.find((c) => c.id === active)

  return (
    <>
      <PageHeader
        eyebrow="Portfolio"
        title={
          <>
            An archive of <em className="text-champagne">feeling</em>
          </>
        }
        intro="Weddings, portraits and films from across India and beyond. Select a collection, then open any frame to view it full screen."
        photo={photos.wildflowerSunset}
      />

      <section className="py-16 md:py-24" aria-label="Portfolio gallery">
        <div className="container-x">
          <div className="sticky top-0 z-20 -mx-5 bg-ivory/90 px-5 py-3 backdrop-blur-md md:static md:mx-0 md:bg-transparent md:px-0 md:py-0 md:backdrop-blur-none">
            <CategoryFilter categories={categories} value={active} counts={counts} onChange={setActive} />
          </div>

          <AnimatePresence mode="wait">
            <motion.p
              key={active}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="mx-auto mt-8 max-w-md text-center font-serif text-xl italic text-stone md:mt-10"
            >
              {meta ? meta.description : 'Every collection, together.'}
            </motion.p>
          </AnimatePresence>

          <div className="mt-10 md:mt-14">
            {items.length > 0 ? (
              <MasonryGallery items={items} animationKey={active} />
            ) : (
              <div className="mx-auto max-w-md py-24 text-center">
                <p className="font-serif text-3xl text-ink">Nothing here just yet</p>
                <p className="mt-3 text-stone">This collection is being curated. In the meantime, explore all of our work.</p>
                <div className="mt-8">
                  <Button variant="outline" onClick={() => setActive('all')}>
                    Show all work
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      <EnquiryBand photo={photos.hilltopWalk} />
    </>
  )
}

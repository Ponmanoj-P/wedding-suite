import { EnquiryBand } from '../components/sections/EnquiryBand'
import { StoryCard } from '../components/sections/StoryCard'
import { PageHeader } from '../components/ui/PageHeader'
import { SectionHeading } from '../components/ui/SectionHeading'
import { photos } from '../data/photos'
import { stories } from '../data/stories'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

export default function StoriesPage() {
  useDocumentTitle('Wedding Stories')
  const [lead, ...rest] = stories

  return (
    <>
      <PageHeader
        eyebrow="Wedding Stories"
        title={
          <>
            Every wedding, <em className="text-champagne">its own film</em>
          </>
        }
        intro="Full galleries and the stories behind them — palace celebrations, vineyard lunches and sunrise elopements."
        photo={photos.bouquetGlow}
      />

      <section className="py-24 md:py-32" aria-label="Featured story">
        <div className="container-x">
          <StoryCard story={lead} variant="feature" />
        </div>
      </section>

      <section className="pb-24 md:pb-36" aria-labelledby="more-stories">
        <div className="container-x">
          <SectionHeading eyebrow="More Stories" title={<span id="more-stories">Recently told</span>} />
          <div className="mt-14 grid gap-14 sm:grid-cols-2 md:gap-8 lg:grid-cols-3">
            {rest.map((s, i) => (
              <div key={s.slug} className={i === 1 ? 'lg:mt-20' : ''}>
                <StoryCard story={s} index={i} />
              </div>
            ))}
          </div>
          <p className="mt-16 text-center text-xs italic text-stone/80">
            Stories shown are sample content: couples and details are fictional.
          </p>
        </div>
      </section>

      <EnquiryBand photo={photos.vineyardStroll} />
    </>
  )
}

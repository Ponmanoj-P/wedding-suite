import { motion } from 'framer-motion'
import { useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Lightbox } from '../components/portfolio/Lightbox'
import { MasonryGallery } from '../components/portfolio/MasonryGallery'
import { GalleryTile } from '../components/portfolio/GalleryTile'
import { EnquiryBand } from '../components/sections/EnquiryBand'
import { StoryCard } from '../components/sections/StoryCard'
import { ButtonLink } from '../components/ui/Button'
import { PageHeader } from '../components/ui/PageHeader'
import { Reveal, RevealGroup, RevealItem } from '../components/ui/Reveal'
import { SmartImage } from '../components/ui/SmartImage'
import { photos } from '../data/photos'
import { categoryLabel, portfolio } from '../data/portfolio'
import { formatStoryDate, getStory, stories } from '../data/stories'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { easeCine } from '../lib/motion'
import NotFoundPage from './NotFoundPage'

export default function StoryDetailPage() {
  const { slug } = useParams()
  const story = getStory(slug)
  useDocumentTitle(story ? `${story.couple} — ${story.title}` : 'Story not found')
  const [openRelated, setOpenRelated] = useState<number | null>(null)

  const related = useMemo(() => {
    if (!story) return []
    const inGallery = new Set([story.cover.id, ...story.gallery.map((g) => g.id)])
    const own = portfolio.filter((p) => p.storySlug === story.slug && !inGallery.has(p.id))
    const others = portfolio.filter((p) => p.storySlug !== story.slug && !inGallery.has(p.id))
    return [...own, ...others].slice(0, 4)
  }, [story])

  if (!story) return <NotFoundPage message="We couldn’t find that wedding story." />

  const idx = stories.findIndex((s) => s.slug === story.slug)
  const next = stories[(idx + 1) % stories.length]
  const [hero, ...gallery] = story.gallery

  return (
    <article>
      <PageHeader eyebrow={`${formatStoryDate(story.date)} · ${story.location}`} title={story.couple} photo={story.cover} tall>
        <p className="font-serif text-2xl italic text-ivory/85 md:text-3xl">{story.title}</p>
      </PageHeader>

      {/* Details strip */}
      <section aria-label="Wedding details" className="border-b border-charcoal/10">
        <dl className="container-x grid grid-cols-2 gap-x-6 gap-y-8 py-10 md:grid-cols-5 md:py-12">
          {[
            { label: 'Date', value: formatStoryDate(story.date) },
            { label: 'Location', value: story.location },
            { label: 'Venue', value: story.venue },
            ...story.details.slice(0, 2),
          ].map((d) => (
            <div key={d.label}>
              <dt className="label text-[0.6rem] text-stone">{d.label}</dt>
              <dd className="mt-2 font-serif text-lg leading-snug text-ink md:text-xl">{d.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Introduction */}
      <section className="py-20 md:py-32" aria-labelledby="story-intro">
        <div className="container-x grid gap-14 lg:grid-cols-12">
          <RevealGroup className="lg:col-span-5">
            <RevealItem>
              <p className="label text-clay">The Story</p>
            </RevealItem>
            <RevealItem>
              <h2 id="story-intro" className="mt-5 text-4xl leading-[1.1] text-ink md:text-5xl">
                {story.excerpt}
              </h2>
            </RevealItem>
          </RevealGroup>
          <RevealGroup className="space-y-6 text-lg leading-relaxed text-stone lg:col-span-6 lg:col-start-7">
            {story.introduction.map((p, i) => (
              <RevealItem key={p.slice(0, 16)}>
                <p
                  className={
                    i === 0
                      ? 'first-letter:float-left first-letter:mr-3 first-letter:font-serif first-letter:text-7xl first-letter:leading-[0.8] first-letter:text-ink'
                      : ''
                  }
                >
                  {p}
                </p>
              </RevealItem>
            ))}
            <RevealItem>
              <div className="flex flex-wrap gap-2 pt-4">
                {story.services.map((s) => (
                  <span key={s} className="label border border-charcoal/15 px-3 py-2 text-[0.58rem] text-charcoal">
                    {s}
                  </span>
                ))}
              </div>
            </RevealItem>
          </RevealGroup>
        </div>
      </section>

      {/* Lead image */}
      <Reveal className="container-x">
        <SmartImage photo={hero} crop={hero.ratio < 1 ? 4 / 5 : 16 / 9} sizes="100vw" className="mx-auto max-w-5xl" />
      </Reveal>

      {/* Pull quote */}
      {story.pullQuote && (
        <section className="py-20 md:py-32" aria-label="From the couple">
          <motion.figure
            className="container-x mx-auto max-w-4xl text-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.1, ease: easeCine }}
          >
            <blockquote className="font-serif text-3xl italic leading-snug text-ink md:text-5xl">
              “{story.pullQuote}”
            </blockquote>
            <figcaption className="label mt-8 text-clay">— {story.couple}</figcaption>
          </motion.figure>
        </section>
      )}

      {/* Curated gallery */}
      <section className="pb-20 md:pb-32" aria-labelledby="gallery-heading">
        <div className="container-x">
          <div className="mb-10 flex items-end justify-between gap-6 md:mb-14">
            <h2 id="gallery-heading" className="text-4xl text-ink md:text-5xl">
              The <em className="text-clay">gallery</em>
            </h2>
            <p className="label text-stone">{story.gallery.length} frames</p>
          </div>
          <MasonryGallery items={gallery} columns={2} />
        </div>
      </section>

      {/* Related images */}
      {related.length > 0 && (
        <section className="bg-cream/60 py-20 md:py-28" aria-labelledby="related-heading">
          <div className="container-x">
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <h2 id="related-heading" className="text-4xl text-ink md:text-5xl">
                Related <em className="text-clay">frames</em>
              </h2>
              <ButtonLink to="/portfolio" variant="text" arrow>
                Explore the portfolio
              </ButtonLink>
            </div>
            <div className="mt-10 grid grid-cols-2 gap-3 md:mt-14 md:grid-cols-4 md:gap-6">
              {related.map((r, i) => (
                <GalleryTile
                  key={r.id}
                  photo={r}
                  crop={4 / 5}
                  caption={r.caption}
                  meta={`${categoryLabel(r.category)} · ${r.location}`}
                  isFilm={r.isFilmStill}
                  sizes="(min-width: 768px) 25vw, 50vw"
                  onOpen={() => setOpenRelated(i)}
                />
              ))}
            </div>
          </div>
          <Lightbox
            items={related.map((r) => ({
              photo: r,
              caption: r.caption,
              meta: `${categoryLabel(r.category)} · ${r.location}`,
              href: r.storySlug && r.storySlug !== story.slug ? `/stories/${r.storySlug}` : undefined,
            }))}
            index={openRelated}
            onClose={() => setOpenRelated(null)}
            onChange={setOpenRelated}
          />
        </section>
      )}

      {/* Enquiry CTA */}
      <EnquiryBand
        photo={story.cover.id === photos.lakeReflection.id ? photos.cliffSilhouette : photos.lakeReflection}
        eyebrow="Inspired by this story?"
        title="Let’s create yours together"
        body="Tell us about your celebration and we’ll share our availability and how we’d approach your day."
      />

      {/* Next story */}
      <section className="py-20 md:py-28" aria-label="Next story">
        <div className="container-x">
          <p className="label mb-8 text-center text-stone">Next Story</p>
          <div className="mx-auto max-w-4xl">
            <StoryCard story={next} variant="feature" />
          </div>
          <div className="mt-14 text-center">
            <Link to="/stories" className="label border-b border-charcoal/30 pb-1 text-charcoal hover:border-ink hover:text-ink">
              Back to all stories
            </Link>
          </div>
        </div>
      </section>
    </article>
  )
}

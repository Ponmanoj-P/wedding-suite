import { stories } from '../../data/stories'
import { ButtonLink } from '../ui/Button'
import { SectionHeading } from '../ui/SectionHeading'
import { StoryCard } from './StoryCard'

export function FeaturedStories() {
  const [lead, ...rest] = stories

  return (
    <section aria-labelledby="featured-stories" className="py-24 md:py-36">
      <div className="container-x">
        <SectionHeading
          eyebrow="Wedding Stories"
          title={<span id="featured-stories">Love stories, told in full</span>}
          intro="Step inside a few of the celebrations we’ve had the privilege to document — each one as different as the couple at its heart."
        />

        <div className="mt-14 md:mt-20">
          <StoryCard story={lead} variant="feature" />
        </div>

        <div className="mt-16 grid gap-14 sm:grid-cols-2 md:mt-24 md:gap-8 lg:grid-cols-3">
          {rest.map((s, i) => (
            <div key={s.slug} className={i === 1 ? 'lg:mt-20' : ''}>
              <StoryCard story={s} index={i} />
            </div>
          ))}
        </div>

        <div className="mt-16 flex justify-center md:mt-20">
          <ButtonLink to="/stories" variant="outline" arrow>
            All Stories
          </ButtonLink>
        </div>
      </div>
    </section>
  )
}

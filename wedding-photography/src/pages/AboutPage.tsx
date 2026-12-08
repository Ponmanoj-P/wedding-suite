import { EnquiryBand } from '../components/sections/EnquiryBand'
import { Testimonials } from '../components/sections/Testimonials'
import { WhyChooseUs } from '../components/sections/WhyChooseUs'
import { PageHeader } from '../components/ui/PageHeader'
import { ParallaxImage } from '../components/ui/ParallaxImage'
import { Reveal, RevealGroup, RevealItem } from '../components/ui/Reveal'
import { SectionHeading } from '../components/ui/SectionHeading'
import { photos } from '../data/photos'
import { aboutImages, approach, philosophy, studio, team } from '../data/studio'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

export default function AboutPage() {
  useDocumentTitle('About')
  return (
    <>
      <PageHeader
        eyebrow="About the Studio"
        title={
          <>
            A small studio with <em className="text-champagne">a long memory</em>
          </>
        }
        intro={studio.shortBio}
        photo={photos.monochromeCouple}
      />

      {/* Introduction */}
      <section className="py-24 md:py-36" aria-labelledby="intro">
        <div className="container-x grid gap-14 lg:grid-cols-12">
          <RevealGroup className="lg:col-span-5">
            <RevealItem>
              <p className="label text-clay">Est. {studio.established} · Mumbai</p>
            </RevealItem>
            <RevealItem>
              <h2 id="intro" className="mt-5 text-4xl leading-[1.1] text-ink md:text-5xl">
                {philosophy.heading}
              </h2>
            </RevealItem>
          </RevealGroup>
          <RevealGroup className="space-y-6 text-lg leading-relaxed text-stone lg:col-span-6 lg:col-start-7">
            {philosophy.body.map((p) => (
              <RevealItem key={p.slice(0, 16)}>
                <p>{p}</p>
              </RevealItem>
            ))}
            <RevealItem>
              <p>
                Today we are a team of four — photographers, a filmmaker and a colourist — travelling across India and
                beyond for couples who value honesty over spectacle.
              </p>
            </RevealItem>
          </RevealGroup>
        </div>

        <div className="container-x mt-20 grid grid-cols-12 gap-4 md:mt-28 md:gap-6">
          <Reveal className="col-span-12 md:col-span-7">
            <ParallaxImage photo={aboutImages.intro} crop={3 / 2} sizes="(min-width: 768px) 58vw, 100vw" />
          </Reveal>
          <Reveal delay={0.15} className="col-span-6 md:col-span-3 md:mt-24">
            <ParallaxImage photo={aboutImages.philosophy} crop={3 / 4} sizes="25vw" strength={6} />
          </Reveal>
          <Reveal delay={0.25} className="col-span-6 md:col-span-2 md:mt-56">
            <ParallaxImage photo={photos.hennaHold} crop={3 / 4} sizes="20vw" strength={6} />
          </Reveal>
        </div>
      </section>

      {/* Creative approach */}
      <section className="bg-cream/60 py-24 md:py-36" aria-labelledby="approach">
        <div className="container-x">
          <SectionHeading
            eyebrow="Our Approach"
            title={<span id="approach">Documentary at heart, editorial by eye</span>}
            intro="We blend unobtrusive storytelling with a few minutes of gentle direction — just enough to make portraits that feel effortless."
          />
          <RevealGroup className="mt-16 grid gap-10 md:grid-cols-3 md:gap-12">
            {approach.map((a, i) => (
              <RevealItem key={a.title} className="border-t border-charcoal/15 pt-8">
                <span className="font-serif text-5xl italic text-sand">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="mt-5 text-3xl text-ink">{a.title}</h3>
                <p className="mt-4 leading-relaxed text-stone">{a.body}</p>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* Team */}
      <section className="py-24 md:py-36" aria-labelledby="team">
        <div className="container-x grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="The Team"
              title={<span id="team">The people behind the lens</span>}
              intro="A close-knit crew who have worked side by side for years — so the day runs quietly, and nothing is missed."
            />
            <Reveal delay={0.2} className="mt-12">
              <ParallaxImage photo={aboutImages.team} crop={4 / 5} sizes="(min-width: 1024px) 38vw, 100vw" className="max-w-md" />
              <p className="mt-3 text-xs italic text-stone">Behind the scenes on a wedding film.</p>
            </Reveal>
          </div>
          <RevealGroup className="grid content-start gap-x-10 gap-y-12 sm:grid-cols-2 lg:col-span-6 lg:col-start-7 lg:pt-24">
            {team.map((m) => (
              <RevealItem key={m.name}>
                <div className="grid h-20 w-20 place-items-center rounded-full bg-linen font-serif text-2xl italic text-umber">
                  {m.initials}
                </div>
                <h3 className="mt-6 text-3xl text-ink">{m.name}</h3>
                <p className="label mt-2 text-[0.62rem] text-clay">{m.role}</p>
                <p className="mt-4 leading-relaxed text-stone">{m.bio}</p>
              </RevealItem>
            ))}
            <RevealItem className="sm:col-span-2">
              <p className="text-xs italic text-stone/80">Team members shown are fictional sample profiles.</p>
            </RevealItem>
          </RevealGroup>
        </div>
      </section>

      <WhyChooseUs />
      <Testimonials />
      <EnquiryBand photo={photos.cliffSilhouette} />
    </>
  )
}

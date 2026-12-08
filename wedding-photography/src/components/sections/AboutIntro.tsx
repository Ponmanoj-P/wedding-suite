import { aboutImages, philosophy, studio } from '../../data/studio'
import { ButtonLink } from '../ui/Button'
import { ParallaxImage } from '../ui/ParallaxImage'
import { Reveal, RevealGroup, RevealItem } from '../ui/Reveal'

export function AboutIntro() {
  return (
    <section aria-labelledby="about-intro" className="relative overflow-hidden py-24 md:py-36">
      <div className="container-x grid items-center gap-16 lg:grid-cols-12 lg:gap-10">
        {/* Imagery */}
        <div className="relative lg:col-span-6 lg:pr-10">
          <Reveal>
            <ParallaxImage
              photo={aboutImages.intro}
              crop={4 / 5}
              sizes="(min-width: 1024px) 45vw, 90vw"
              className="w-[82%] sm:w-[70%] lg:w-[82%]"
            />
          </Reveal>
          <Reveal delay={0.2} className="absolute -bottom-10 right-0 w-[46%] border-[10px] border-ivory sm:w-[40%] lg:-right-2 lg:w-[44%]">
            <ParallaxImage photo={aboutImages.secondary} crop={3 / 4} sizes="(min-width: 1024px) 20vw, 45vw" strength={6} />
          </Reveal>
          <p
            aria-hidden
            className="label absolute -left-1 top-6 hidden origin-top-left -rotate-90 -translate-x-full text-stone xl:block"
          >
            Since {studio.established}
          </p>
        </div>

        {/* Copy */}
        <RevealGroup className="lg:col-span-6 lg:pl-6">
          <RevealItem>
            <p className="label flex items-center gap-4 text-clay">
              <span aria-hidden className="h-px w-8 bg-current opacity-60" />
              The Studio
            </p>
          </RevealItem>
          <RevealItem>
            <h2 id="about-intro" className="mt-5 text-[2.15rem] leading-[1.1] text-ink sm:text-5xl lg:text-[3.2rem]">
              {philosophy.heading}
            </h2>
          </RevealItem>
          {philosophy.body.map((p) => (
            <RevealItem key={p.slice(0, 20)}>
              <p className="mt-6 max-w-xl leading-relaxed text-stone md:text-lg">{p}</p>
            </RevealItem>
          ))}
          <RevealItem>
            <dl className="mt-12 grid max-w-lg grid-cols-3 gap-6 border-t border-charcoal/10 pt-8">
              {studio.stats.map((s) => (
                <div key={s.label}>
                  <dt className="sr-only">{s.label}</dt>
                  <dd className="font-serif text-4xl text-ink md:text-5xl">{s.value}</dd>
                  <dd className="mt-2 text-xs leading-snug text-stone md:text-sm">{s.label}</dd>
                </div>
              ))}
            </dl>
          </RevealItem>
          <RevealItem className="mt-10">
            <ButtonLink to="/about" variant="text" arrow>
              Meet the studio
            </ButtonLink>
          </RevealItem>
        </RevealGroup>
      </div>
    </section>
  )
}

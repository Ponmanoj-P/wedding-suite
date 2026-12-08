import { motion } from 'framer-motion'
import { fadeUp } from '../../lib/motion'
import { photos } from '../../data/photos'
import { whyChooseUs } from '../../data/studio'
import { ParallaxImage } from '../ui/ParallaxImage'
import { Reveal, RevealGroup } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

export function WhyChooseUs() {
  return (
    <section aria-labelledby="why-us" className="relative overflow-hidden bg-ink py-24 text-ivory md:py-36">
      <div className="container-x grid gap-16 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <SectionHeading
            tone="light"
            eyebrow="Why Aurelle"
            title={
              <span id="why-us">
                Calm hands, <em className="text-champagne">honest</em> photographs
              </span>
            }
            intro="Couples choose us for the feeling of being looked after — and for images that still feel true decades from now."
          />
          <Reveal delay={0.2} className="mt-12 hidden lg:block">
            <ParallaxImage photo={photos.sheerFabric} crop={4 / 5} sizes="35vw" className="w-[85%]" />
          </Reveal>
        </div>

        <RevealGroup className="lg:col-span-7 lg:pt-4" gap={0.1}>
          <ol>
            {whyChooseUs.map((p, i) => (
              <motion.li
                  key={p.title}
                  variants={fadeUp}
                  className="group grid grid-cols-[3rem_1fr] gap-4 border-t border-ivory/12 py-8 transition-colors duration-500 hover:border-champagne/60 md:grid-cols-[5rem_1fr] md:py-10">
                  <span className="font-serif text-2xl italic text-champagne/80 md:text-3xl">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <h3 className="text-2xl leading-tight transition-transform duration-700 ease-[var(--ease-cine)] group-hover:translate-x-1 md:text-[2rem]">
                      {p.title}
                    </h3>
                    <p className="mt-3 max-w-lg leading-relaxed text-ivory/65">{p.body}</p>
                  </div>
              </motion.li>
            ))}
          </ol>
        </RevealGroup>
      </div>
    </section>
  )
}

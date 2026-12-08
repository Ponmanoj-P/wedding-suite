import { motion } from 'framer-motion'
import { EnquiryBand } from '../components/sections/EnquiryBand'
import { ButtonLink } from '../components/ui/Button'
import { Check } from '../components/ui/Icons'
import { PageHeader } from '../components/ui/PageHeader'
import { ParallaxImage } from '../components/ui/ParallaxImage'
import { RevealGroup, RevealItem } from '../components/ui/Reveal'
import { SectionHeading } from '../components/ui/SectionHeading'
import { photos } from '../data/photos'
import { services } from '../data/services'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { easeCine, inView } from '../lib/motion'

const process = [
  { title: 'Enquire', body: 'Share your date, venue and the events you’re planning.' },
  { title: 'Conversation', body: 'A relaxed call to hear your story and talk through coverage.' },
  { title: 'Tailored proposal', body: 'A collection designed around your celebration — no fixed packages.' },
  { title: 'The day & beyond', body: 'We document, edit by hand and deliver your gallery, film and album.' },
]

export default function ServicesPage() {
  useDocumentTitle('Services')
  return (
    <>
      <PageHeader
        eyebrow="Services"
        title={
          <>
            Photography, film <em className="text-champagne">& heirlooms</em>
          </>
        }
        intro="Every collection is tailored after we’ve talked — combine the services below to suit your celebration."
        photo={photos.ritual}
      />

      {/* Index */}
      <nav aria-label="Services" className="border-b border-charcoal/10">
        <ul className="container-x no-scrollbar flex gap-6 overflow-x-auto py-5 md:flex-wrap md:justify-center md:gap-10">
          {services.map((s) => (
            <li key={s.id} className="shrink-0">
              <a href={`#${s.id}`} className="label text-stone transition-colors hover:text-ink">
                {s.title}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <section className="py-20 md:py-32" aria-label="Service details">
        <div className="container-x space-y-24 md:space-y-36">
          {services.map((s, i) => {
            const flip = i % 2 === 1
            return (
              <article
                key={s.id}
                id={s.id}
                aria-labelledby={`${s.id}-title`}
                className="grid scroll-mt-28 items-center gap-10 md:grid-cols-12 md:gap-12"
              >
                <motion.div
                  className={`md:col-span-6 ${flip ? 'md:order-2 md:col-start-7' : ''}`}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={inView}
                  transition={{ duration: 1, ease: easeCine }}
                >
                  <ParallaxImage photo={s.image} crop={5 / 4} sizes="(min-width: 768px) 50vw, 100vw" strength={7} />
                </motion.div>
                <RevealGroup className={`md:col-span-5 ${flip ? 'md:order-1 md:col-start-1' : 'md:col-start-8'}`}>
                  <RevealItem>
                    <p className="label flex items-center gap-4 text-clay">
                      <span className="font-serif text-lg normal-case italic tracking-normal">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      {s.tagline}
                    </p>
                  </RevealItem>
                  <RevealItem>
                    <h2 id={`${s.id}-title`} className="mt-4 text-4xl leading-[1.08] text-ink md:text-5xl">
                      {s.title}
                    </h2>
                  </RevealItem>
                  <RevealItem>
                    <p className="mt-5 leading-relaxed text-stone md:text-lg">{s.description}</p>
                  </RevealItem>
                  <RevealItem>
                    <ul className="mt-8 space-y-3 border-t border-charcoal/10 pt-6">
                      {s.includes.map((inc) => (
                        <li key={inc} className="flex items-start gap-3 text-charcoal">
                          <Check size={16} className="mt-1 shrink-0 text-clay" />
                          {inc}
                        </li>
                      ))}
                    </ul>
                  </RevealItem>
                  <RevealItem className="mt-8">
                    <ButtonLink to="/contact#enquire" variant="text" arrow>
                      Enquire about {s.title.toLowerCase()}
                    </ButtonLink>
                  </RevealItem>
                </RevealGroup>
              </article>
            )
          })}
        </div>
      </section>

      {/* Process */}
      <section className="bg-ink py-24 text-ivory md:py-32" aria-labelledby="process">
        <div className="container-x">
          <SectionHeading
            tone="light"
            eyebrow="How it works"
            title={<span id="process">From first hello to final album</span>}
            intro="Investment depends on your dates, events and the coverage you choose. We’ll share a tailored proposal once we understand your celebration."
          />
          <RevealGroup className="mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {process.map((p, i) => (
              <RevealItem key={p.title} className="border-t border-ivory/15 pt-6">
                <span className="font-serif text-4xl italic text-champagne/80">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="mt-4 text-2xl">{p.title}</h3>
                <p className="mt-3 leading-relaxed text-ivory/65">{p.body}</p>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      <EnquiryBand photo={photos.goldenKiss} />
    </>
  )
}

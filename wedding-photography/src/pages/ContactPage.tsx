import { ContactSection } from '../components/contact/ContactSection'
import { PageHeader } from '../components/ui/PageHeader'
import { RevealGroup, RevealItem } from '../components/ui/Reveal'
import { SectionHeading } from '../components/ui/SectionHeading'
import { photos } from '../data/photos'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

const faqs = [
  {
    q: 'How far in advance should we book?',
    a: 'Most couples reach out 8–14 months ahead, especially for peak season dates between October and February. Shorter timelines are always worth asking about.',
  },
  {
    q: 'Do you travel for weddings?',
    a: 'Yes — we photograph across India and internationally. Travel and accommodation are planned together and included transparently in your proposal.',
  },
  {
    q: 'How do you price your work?',
    a: 'Every celebration is different, so we tailor each collection after a conversation about your events, guest count and the coverage you’d like.',
  },
  {
    q: 'When will we receive our photographs?',
    a: 'A sneak peek arrives within a week. The full, hand-edited gallery and film follow in 8–12 weeks, with albums designed after you’ve chosen your favourites.',
  },
]

export default function ContactPage() {
  useDocumentTitle('Contact')
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title={
          <>
            We’d love to <em className="text-champagne">hear from you</em>
          </>
        }
        intro="Whether your date is set or you’re just beginning to dream, tell us a little about your celebration."
        photo={photos.handsFocus}
      />

      <ContactSection />

      <section className="bg-cream/60 py-24 md:py-32" aria-labelledby="faq">
        <div className="container-x grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading eyebrow="Good to know" title={<span id="faq">Frequently asked</span>} />
          </div>
          <RevealGroup className="lg:col-span-7 lg:col-start-6">
            {faqs.map((f) => (
              <RevealItem key={f.q}>
                <details className="group border-t border-charcoal/15 py-6 last:border-b [&_summary::-webkit-details-marker]:hidden">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-serif text-2xl text-ink">
                    {f.q}
                    <span
                      aria-hidden
                      className="grid h-8 w-8 shrink-0 place-items-center rounded-full ring-1 ring-charcoal/20 transition-transform duration-500 group-open:rotate-45"
                    >
                      +
                    </span>
                  </summary>
                  <p className="mt-4 max-w-2xl leading-relaxed text-stone">{f.a}</p>
                </details>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>
    </>
  )
}

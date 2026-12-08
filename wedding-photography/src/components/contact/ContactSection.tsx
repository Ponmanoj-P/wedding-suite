import { studio, whatsappHref } from '../../data/studio'
import { ButtonLink } from '../ui/Button'
import { WhatsApp } from '../ui/Icons'
import { RevealGroup, RevealItem } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'
import { EnquiryForm } from './EnquiryForm'

/** Enquiry form + studio details. Used on the home and contact pages. */
export function ContactSection({ headingAs = 'h2' }: { headingAs?: 'h1' | 'h2' }) {
  return (
    <section id="enquire" aria-labelledby="enquire-heading" className="scroll-mt-20 py-24 md:py-36">
      <div className="container-x grid gap-16 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-4">
          <SectionHeading
            as={headingAs}
            eyebrow="Enquire"
            title={
              <span id="enquire-heading">
                Let’s begin <em className="text-clay">your story</em>
              </span>
            }
            intro="Share a few details and we’ll be in touch within two working days with availability and a tailored proposal."
          />

          <RevealGroup className="mt-12 space-y-8 border-t border-charcoal/10 pt-10">
            <RevealItem>
              <p className="label text-stone">Prefer to chat?</p>
              <div className="mt-4">
                <ButtonLink to={whatsappHref()} variant="outline" className="w-full sm:w-auto">
                  <span className="flex items-center gap-3">
                    <WhatsApp size={16} /> Message on WhatsApp
                  </span>
                </ButtonLink>
              </div>
            </RevealItem>
            <RevealItem>
              <dl className="grid grid-cols-1 gap-6 text-sm sm:grid-cols-2 lg:grid-cols-1">
                <div>
                  <dt className="label text-stone">Email</dt>
                  <dd className="mt-2">
                    <a href={`mailto:${studio.contact.email}`} className="font-serif text-xl text-ink hover:text-clay">
                      {studio.contact.email}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="label text-stone">Phone</dt>
                  <dd className="mt-2">
                    <a href={studio.contact.phoneHref} className="font-serif text-xl text-ink hover:text-clay">
                      {studio.contact.phoneDisplay}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="label text-stone">Studio</dt>
                  <dd className="mt-2 leading-relaxed text-charcoal">
                    {studio.contact.studioAddress.join(', ')}
                    <br />
                    <span className="text-stone">{studio.contact.hours}</span>
                  </dd>
                </div>
              </dl>
            </RevealItem>
          </RevealGroup>
        </div>

        <RevealGroup className="lg:col-span-7 lg:col-start-6">
          <RevealItem className="bg-cream/50 p-6 sm:p-10 md:p-14">
            <EnquiryForm />
          </RevealItem>
        </RevealGroup>
      </div>
    </section>
  )
}

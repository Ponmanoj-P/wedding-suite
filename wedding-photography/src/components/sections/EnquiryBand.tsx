import { photos } from '../../data/photos'
import { whatsappHref } from '../../data/studio'
import type { Photo } from '../../types'
import { ButtonLink } from '../ui/Button'
import { ParallaxImage } from '../ui/ParallaxImage'
import { RevealGroup, RevealItem } from '../ui/Reveal'

interface EnquiryBandProps {
  photo?: Photo
  eyebrow?: string
  title?: string
  body?: string
}

/** Full-bleed call to action used at the end of pages. */
export function EnquiryBand({
  photo = photos.lakeReflection,
  eyebrow = 'Now booking 2027 & 2028',
  title = 'Tell us about your day',
  body = 'We take on a limited number of weddings each season so that every couple receives our full attention.',
}: EnquiryBandProps) {
  return (
    <section aria-label="Enquire" className="grain relative isolate overflow-hidden bg-ink text-ivory">
      <div className="absolute inset-0 -z-10">
        <ParallaxImage photo={photo} sizes="100vw" strength={12} fill />
      </div>
      <div aria-hidden className="absolute inset-0 -z-10 bg-ink/55" />
      <RevealGroup className="container-x flex min-h-[70svh] flex-col items-center justify-center py-28 text-center">
        <RevealItem>
          <p className="label text-champagne">{eyebrow}</p>
        </RevealItem>
        <RevealItem>
          <h2 className="mt-6 max-w-3xl text-5xl leading-[1.05] sm:text-6xl lg:text-7xl">
            {title.split(' ').slice(0, -1).join(' ')} <em className="text-champagne">{title.split(' ').slice(-1)}</em>
          </h2>
        </RevealItem>
        <RevealItem>
          <p className="mx-auto mt-6 max-w-lg leading-relaxed text-ivory/80 md:text-lg">{body}</p>
        </RevealItem>
        <RevealItem className="mt-10 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
          <ButtonLink to="/contact#enquire" variant="light" arrow>
            Enquire Now
          </ButtonLink>
          <ButtonLink to={whatsappHref()} variant="ghost-light">
            Message on WhatsApp
          </ButtonLink>
        </RevealItem>
      </RevealGroup>
    </section>
  )
}

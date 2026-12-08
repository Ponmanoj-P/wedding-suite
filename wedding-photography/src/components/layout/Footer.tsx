import { Link } from 'react-router-dom'
import { services } from '../../data/services'
import { navigation, studio, whatsappHref } from '../../data/studio'
import { Logo } from './Logo'

export function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="relative bg-ink text-ivory/75">
      <div className="container-x pb-10 pt-20 md:pt-28">
        <div className="grid gap-14 md:grid-cols-12 md:gap-10">
          <div className="md:col-span-4">
            <Logo tone="light" />
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-ivory/60">{studio.shortBio}</p>
            <p className="mt-6 font-serif text-xl italic text-champagne">“{studio.tagline}”</p>
          </div>

          <nav aria-label="Footer" className="md:col-span-2">
            <h2 className="label mb-5 font-sans text-ivory/40">Explore</h2>
            <ul className="space-y-3 text-sm">
              {navigation.map((n) => (
                <li key={n.to}>
                  <Link to={n.to} className="transition-colors hover:text-ivory">
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-3">
            <h2 className="label mb-5 font-sans text-ivory/40">Services</h2>
            <ul className="space-y-3 text-sm">
              {services.map((s) => (
                <li key={s.id}>
                  <Link to={`/services#${s.id}`} className="transition-colors hover:text-ivory">
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h2 className="label mb-5 font-sans text-ivory/40">Studio</h2>
            <address className="space-y-3 text-sm not-italic">
              <p>
                {studio.contact.studioAddress.map((l) => (
                  <span key={l} className="block">
                    {l}
                  </span>
                ))}
              </p>
              <p>
                <a href={`mailto:${studio.contact.email}`} className="hover:text-ivory">
                  {studio.contact.email}
                </a>
              </p>
              <p>
                <a href={studio.contact.phoneHref} className="hover:text-ivory">
                  {studio.contact.phoneDisplay}
                </a>
              </p>
              <p>
                <a href={whatsappHref()} target="_blank" rel="noopener noreferrer" className="hover:text-ivory">
                  WhatsApp
                </a>
              </p>
            </address>
            <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm">
              {studio.social.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="label text-[0.62rem] text-ivory/60 transition-colors hover:text-champagne"
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <p
          aria-hidden
          className="pointer-events-none mt-20 select-none text-center font-serif text-[22vw] italic leading-[0.8] text-ivory/[0.04] md:text-[16vw]"
        >
          {studio.name}
        </p>

        <div className="mt-6 flex flex-col gap-3 border-t border-ivory/10 pt-8 text-xs text-ivory/45 md:flex-row md:items-center md:justify-between">
          <p>
            © {year} {studio.fullName}. All rights reserved.
          </p>
          <p>Demo website — sample content and imagery courtesy of Unsplash photographers.</p>
        </div>
      </div>
    </footer>
  )
}

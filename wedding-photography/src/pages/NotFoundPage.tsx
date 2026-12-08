import { ButtonLink } from '../components/ui/Button'
import { SmartImage } from '../components/ui/SmartImage'
import { photos } from '../data/photos'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

export default function NotFoundPage({ message = 'This page seems to have wandered off.' }: { message?: string }) {
  useDocumentTitle('Page not found')
  return (
    <section className="grain relative isolate flex min-h-[100svh] items-center overflow-hidden bg-ink text-ivory">
      <div className="absolute inset-0 -z-10 opacity-40">
        <SmartImage photo={photos.monochromeCouple} fill sizes="100vw" />
      </div>
      <div className="container-x py-32 text-center">
        <p className="label text-champagne">404</p>
        <h1 className="mx-auto mt-6 max-w-2xl text-5xl leading-tight md:text-7xl">
          Lost in the <em className="text-champagne">moment</em>
        </h1>
        <p className="mx-auto mt-6 max-w-md text-ivory/75">{message}</p>
        <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
          <ButtonLink to="/" variant="light" arrow>
            Return home
          </ButtonLink>
          <ButtonLink to="/stories" variant="ghost-light">
            Explore stories
          </ButtonLink>
        </div>
      </div>
    </section>
  )
}

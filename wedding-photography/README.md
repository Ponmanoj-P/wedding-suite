# Aurelle Studio — Wedding Photography Website (frontend demo)

A cinematic, editorial website for a premium wedding photography & film studio.
Frontend only — there is no backend, database, API or login.

**Stack:** React 19 · TypeScript · Vite · Tailwind CSS v4 · Framer Motion · React Router

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check + production build to dist/
npm run preview    # serve the production build
```

> Deploying as a static site? Configure your host to rewrite unknown paths to
> `index.html` so routes like `/stories/ananya-and-kabir` work on refresh.

## Pages

| Route | Contents |
| --- | --- |
| `/` | Cinematic hero, studio intro, selected work, stories, services, why us, testimonials, enquiry |
| `/about` | Introduction, philosophy, creative approach, team |
| `/portfolio` | Category filters (synced to `?category=`), masonry gallery, fullscreen lightbox |
| `/stories`, `/stories/:slug` | Story index and dedicated wedding story pages |
| `/services` | Seven services in detail, booking process (no prices) |
| `/contact` | Enquiry form, studio details, FAQ |

## Replacing the sample content

All content lives in `src/data/` — components only read from these files.

| File | What to edit |
| --- | --- |
| `studio.ts` | Studio name, contact details, **WhatsApp number** (`contact.whatsappNumber`), socials, team, philosophy |
| `photos.ts` | The image library (Unsplash ids + alt text + aspect ratio) |
| `portfolio.ts` | Portfolio categories and items |
| `stories.ts` | Wedding stories |
| `services.ts` | Services and event types for the form |
| `testimonials.ts` | Testimonials — **currently fictional demo reviews**; set `testimonialsAreSamples` to `false` once real |

Images are served from the Unsplash CDN via `src/lib/images.ts`, which builds
responsive `srcset`s. To self-host, change `photoUrl()` there.

## Enquiry form

Client-side validation lives in `src/lib/validation.ts`. Submission is
**simulated** (`submitEnquiry()` in `src/components/contact/EnquiryForm.tsx`):
nothing is sent anywhere, and the UI says so. Replace that function with a real
endpoint (Formspree, your CRM, a serverless function…) when going live.

## Structure

```
src/
  components/
    layout/      Navbar, MobileMenu, Footer, Layout, WhatsAppFloat
    sections/    Hero and home/page sections
    portfolio/   MasonryGallery, GalleryTile, Lightbox, CategoryFilter
    contact/     EnquiryForm, ContactSection
    ui/          Button, SmartImage, ParallaxImage, Reveal, PageHeader, Icons
  data/          All sample content
  hooks/  lib/  pages/  types/
```

Motion respects `prefers-reduced-motion` (global `MotionConfig` plus manual
guards on parallax, autoplay and the hero reveal).

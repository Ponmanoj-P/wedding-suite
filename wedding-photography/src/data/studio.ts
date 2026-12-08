import type { NavItem, Principle, TeamMember } from '../types'
import { photos } from './photos'

/**
 * Studio identity & contact details.
 * All values here are SAMPLE content — replace with your own studio's details.
 */
export const studio = {
  name: 'Aurelle',
  fullName: 'Aurelle Studio',
  descriptor: 'Wedding Photography & Films',
  established: 2014,
  tagline: 'Every Love Story Deserves to Be Remembered.',
  intro:
    'We capture the moments, emotions and little details that make your story uniquely yours.',
  shortBio:
    'A small, independent studio photographing and filming weddings with an editorial eye and an unhurried heart.',
  contact: {
    email: 'hello@aurelle.example',
    phoneDisplay: '+91 00000 00000',
    phoneHref: 'tel:+910000000000',
    /**
     * WhatsApp number in international format, digits only (no +, spaces or dashes).
     * PLACEHOLDER — replace with the studio's real WhatsApp Business number.
     */
    whatsappNumber: '910000000000',
    whatsappMessage: "Hello Aurelle Studio, we'd love to know more about your wedding coverage.",
    studioAddress: ['Studio 4, The Linen House', 'Bandra West, Mumbai'],
    hours: 'Tuesday – Saturday, 10am – 6pm (by appointment)',
  },
  social: [
    { label: 'Instagram', href: 'https://instagram.com/' },
    { label: 'Vimeo', href: 'https://vimeo.com/' },
    { label: 'Pinterest', href: 'https://pinterest.com/' },
    { label: 'YouTube', href: 'https://youtube.com/' },
  ],
  stats: [
    { value: '12', label: 'Years behind the lens' },
    { value: '340+', label: 'Weddings told' },
    { value: '9', label: 'Countries travelled' },
  ],
}

export const whatsappHref = (message = studio.contact.whatsappMessage) =>
  `https://wa.me/${studio.contact.whatsappNumber}?text=${encodeURIComponent(message)}`

export const navigation: NavItem[] = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Portfolio', to: '/portfolio' },
  { label: 'Services', to: '/services' },
  { label: 'Stories', to: '/stories' },
  { label: 'Contact', to: '/contact' },
]

export const philosophy = {
  heading: 'We photograph how it felt, not only how it looked.',
  body: [
    'Aurelle began with a simple belief: the most beautiful photographs are rarely posed. They live in a father’s pause before the aisle, a grandmother’s laugh, the hush just before a vow.',
    'We work quietly and observantly, guiding only when it helps, so that you can stay present in your day. The result is an heirloom that reads like a film — honest, graceful and entirely yours.',
  ],
}

export const approach: Principle[] = [
  {
    title: 'Listen first',
    body: 'Every collaboration starts with a long conversation about your families, rituals and what matters most.',
  },
  {
    title: 'Observe, then guide',
    body: 'We document candidly and step in gently — for light, for comfort, for the frames you’ll want to frame.',
  },
  {
    title: 'Edit by hand',
    body: 'Each image is individually graded in our signature warm, filmic palette. No presets, no rush.',
  },
]

export const whyChooseUs: Principle[] = [
  {
    title: 'A personalised experience',
    body: 'One lead photographer from first call to final album, with a plan shaped around your rituals and timeline.',
  },
  {
    title: 'Attention to detail',
    body: 'The heirloom jewellery, the handwritten vows, the light through a veil — the small things become the story.',
  },
  {
    title: 'Natural storytelling',
    body: 'Candid, documentary coverage that lets real emotion lead, with portraits that feel relaxed rather than staged.',
  },
  {
    title: 'Professional craft',
    body: 'Full-frame cinema and stills equipment, redundant backups and a calm, experienced team on the day.',
  },
  {
    title: 'Thoughtful editing',
    body: 'Hand-finished colour with true-to-life skin tones, delivered in a curated gallery and fine-art album.',
  },
]

/** Sample team — fictional names for demonstration. */
export const team: TeamMember[] = [
  {
    name: 'Meera Kapoor',
    role: 'Founder & Lead Photographer',
    bio: 'A former photojournalist who now follows love stories with the same quiet patience.',
    initials: 'MK',
  },
  {
    name: 'Rohan Iyer',
    role: 'Director of Films',
    bio: 'Shapes each wedding film around its music, its pauses and the voices of the people in it.',
    initials: 'RI',
  },
  {
    name: 'Tara Fernandes',
    role: 'Candid Photographer',
    bio: 'Has a sixth sense for the laugh that’s about to happen — and is always already there.',
    initials: 'TF',
  },
  {
    name: 'Ishaan Mehta',
    role: 'Colourist & Album Designer',
    bio: 'Grades every frame by hand and lays out albums that read like well-edited books.',
    initials: 'IM',
  },
]

export const aboutImages = {
  intro: photos.alleyShoot,
  secondary: photos.handsTouch,
  philosophy: photos.veilFocus,
  team: photos.gimbalOperator,
}

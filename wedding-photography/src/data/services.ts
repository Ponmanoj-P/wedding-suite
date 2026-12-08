import type { Service } from '../types'
import { photos } from './photos'

/**
 * Services — descriptions only. Pricing is intentionally not listed;
 * every collection is tailored after an initial consultation.
 */
export const services: Service[] = [
  {
    id: 'wedding-photography',
    title: 'Wedding Photography',
    tagline: 'The complete story of your day',
    description:
      'Documentary-led coverage from the quiet morning preparations to the last dance, balanced with relaxed, editorial portraits.',
    includes: ['Lead photographer & associate', 'Multi-day & multi-event coverage', 'Curated online gallery'],
    image: photos.bouquetGlow,
  },
  {
    id: 'wedding-cinematography',
    title: 'Wedding Cinematography',
    tagline: 'Films that sound like you',
    description:
      'A cinematic feature film and a short highlight edit, built around your vows, speeches and the music of the day.',
    includes: ['Feature film & highlight teaser', 'Licensed music & sound design', 'Aerial coverage where permitted'],
    image: photos.cliffSilhouette,
  },
  {
    id: 'candid-photography',
    title: 'Candid Photography',
    tagline: 'Real moments, unposed',
    description:
      'A dedicated candid photographer who moves quietly through the crowd to catch the laughter, tears and in-between glances.',
    includes: ['Dedicated candid specialist', 'Guest & family moments', 'Hand-graded colour'],
    image: photos.friendsCheer,
  },
  {
    id: 'pre-wedding',
    title: 'Pre-wedding Photography',
    tagline: 'A session that feels like a date',
    description:
      'An unhurried session in a location that means something to you — a city walk, a favourite beach or somewhere new entirely.',
    includes: ['Location & styling guidance', 'Outfit changes', 'Save-the-date selects'],
    image: photos.beachWalk,
  },
  {
    id: 'engagement',
    title: 'Engagement Photography',
    tagline: 'Where it all begins',
    description:
      'Ring ceremonies, roka and intimate engagement parties, photographed with the same care as the wedding itself.',
    includes: ['Ceremony & portrait coverage', 'Detail and décor frames', 'Quick preview selects'],
    image: photos.ringsOnRoses,
  },
  {
    id: 'traditional-photography',
    title: 'Traditional Photography',
    tagline: 'Every ritual, every relative',
    description:
      'Complete, considered coverage of rituals and family groupings — so every elder, cousin and tradition is honoured.',
    includes: ['Ritual-by-ritual coverage', 'Organised family portraits', 'Works alongside candid team'],
    image: photos.ritual,
  },
  {
    id: 'albums-prints',
    title: 'Wedding Albums & Prints',
    tagline: 'Heirlooms to hold',
    description:
      'Handcrafted, lay-flat albums and archival fine-art prints, designed with you and made to outlast us all.',
    includes: ['Lay-flat heirloom albums', 'Parent & keepsake copies', 'Archival giclée prints'],
    image: photos.pearlSetting,
  },
]

export const eventTypes = [
  'Wedding',
  'Engagement / Roka',
  'Pre-wedding shoot',
  'Mehndi / Haldi / Sangeet',
  'Reception',
  'Elopement',
  'Multi-day celebration',
  'Other',
]

import type { Testimonial } from '../types'

/**
 * DEMO CONTENT — these testimonials are fictional samples written to
 * illustrate the layout. They are not reviews from real clients.
 * Replace with genuine, permissioned client reviews before publishing.
 */
export const testimonialsAreSamples = true

export const testimonials: Testimonial[] = [
  {
    id: 't1',
    name: 'Ananya & Kabir',
    event: 'Three-day wedding',
    location: 'Udaipur',
    quote:
      'We barely noticed them all weekend, and yet they caught everything — my nani’s tears, Kabir’s terrible dancing, the exact colour of the evening. Opening our gallery felt like living it again.',
    rating: 5,
  },
  {
    id: 't2',
    name: 'Clara & Julien',
    event: 'Vineyard wedding',
    location: 'Nashik',
    quote:
      'The film made our parents cry, and then it made us cry. It is quiet, elegant and so completely us. We have watched it more times than we would like to admit.',
    rating: 5,
  },
  {
    id: 't3',
    name: 'Priya & Sameer',
    event: 'Pre-wedding session',
    location: 'South Goa',
    quote:
      'We are deeply awkward in front of a camera, but they made it feel like an evening walk with friends. Not one photo looks posed — they just look like us, in love.',
    rating: 5,
  },
  {
    id: 't4',
    name: 'Leah & Daniel',
    event: 'Ballroom wedding',
    location: 'Mumbai',
    quote:
      'Calm, organised and genuinely kind. They handled our timeline chaos without blinking, and the album is the most beautiful object in our home.',
    rating: 5,
  },
  {
    id: 't5',
    name: 'Maya & Arjun',
    event: 'Mountain elopement',
    location: 'Spiti Valley',
    quote:
      'They hiked, camped and froze with us for four days and never once complained. The photographs are breathtaking — but the friendship was the real gift.',
    rating: 5,
  },
]

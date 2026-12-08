/** A single photograph, hosted on Unsplash and addressed by its photo id. */
export interface Photo {
  /** Unsplash id, e.g. "1606490194859-07c18c9f0968" (without the "photo-" prefix). */
  id: string
  alt: string
  /** Width / height of the original, used to reserve layout space. */
  ratio: number
  /** Optional CSS object-position to protect the subject when cropped. */
  focus?: string
}

export type PortfolioCategory =
  | 'wedding'
  | 'candid'
  | 'pre-wedding'
  | 'engagement'
  | 'bridal'
  | 'reception'
  | 'cinematography'

export interface PortfolioItem extends Photo {
  category: PortfolioCategory
  caption: string
  location: string
  /** Links the frame back to a featured story, if any. */
  storySlug?: string
  /** Marks a still taken from a wedding film. */
  isFilmStill?: boolean
}

export interface CategoryMeta {
  id: PortfolioCategory
  label: string
  description: string
}

export interface WeddingStory {
  slug: string
  couple: string
  title: string
  date: string // ISO yyyy-mm-dd
  location: string
  venue: string
  cover: Photo
  excerpt: string
  introduction: string[]
  pullQuote?: string
  gallery: Photo[]
  details: { label: string; value: string }[]
  services: string[]
}

export interface Service {
  id: string
  title: string
  tagline: string
  description: string
  includes: string[]
  image: Photo
}

export interface Testimonial {
  id: string
  name: string
  event: string
  location: string
  quote: string
  rating?: number
}

export interface TeamMember {
  name: string
  role: string
  bio: string
  initials: string
}

export interface NavItem {
  label: string
  to: string
}

export interface Principle {
  title: string
  body: string
}

import type { CategoryMeta, Photo, PortfolioCategory, PortfolioItem } from '../types'
import { photos } from './photos'

export const categories: CategoryMeta[] = [
  { id: 'wedding', label: 'Wedding', description: 'The vows, the families and everything between.' },
  { id: 'candid', label: 'Candid', description: 'Unscripted laughter, tears and the dance floor.' },
  { id: 'pre-wedding', label: 'Pre-wedding', description: 'Relaxed sessions in places that feel like you.' },
  { id: 'engagement', label: 'Engagements', description: 'Rings, promises and the beginning of it all.' },
  { id: 'bridal', label: 'Bridal Portraits', description: 'Graceful, considered portraits in beautiful light.' },
  { id: 'reception', label: 'Reception & Celebrations', description: 'Rituals, details and evenings to remember.' },
  { id: 'cinematography', label: 'Cinematography', description: 'Stills from our wedding films.' },
]

export const categoryLabel = (id: PortfolioCategory) =>
  categories.find((c) => c.id === id)?.label ?? id

const item = (
  photo: Photo,
  category: PortfolioCategory,
  caption: string,
  location: string,
  extra: Partial<PortfolioItem> = {},
): PortfolioItem => ({ ...photo, category, caption, location, ...extra })

/** Portfolio collection — sample content. Order here is the display order for "All". */
export const portfolio: PortfolioItem[] = [
  item(photos.goldenKiss, 'wedding', 'The last light of the day', 'Nashik Valley', { storySlug: 'clara-and-julien' }),
  item(photos.bridalGaze, 'bridal', 'Before the pheras', 'Udaipur', { storySlug: 'ananya-and-kabir' }),
  item(photos.vineyardStroll, 'wedding', 'Among the vines', 'Nashik Valley', { storySlug: 'clara-and-julien' }),
  item(photos.confettiDance, 'candid', 'Confetti and first steps', 'Mumbai', { storySlug: 'leah-and-daniel' }),
  item(photos.lakeReflection, 'cinematography', 'Opening frame — still water', 'Spiti Valley', { storySlug: 'maya-and-arjun', isFilmStill: true }),
  item(photos.wildflowerKiss, 'engagement', 'Wildflower season', 'Coorg'),
  item(photos.mandap, 'reception', 'Beneath the mandap', 'Udaipur', { storySlug: 'ananya-and-kabir' }),
  item(photos.beachWalk, 'pre-wedding', 'Low tide, slow walk', 'South Goa'),
  item(photos.veilFocus, 'bridal', 'Through the veil', 'Bengaluru'),
  item(photos.meadowDance, 'candid', 'Barefoot on the lawn', 'Alibaug'),
  item(photos.chandelierHall, 'wedding', 'Under the chandelier', 'Mumbai', { storySlug: 'leah-and-daniel' }),
  item(photos.cliffSilhouette, 'cinematography', 'Golden hour silhouettes', 'Spiti Valley', { storySlug: 'maya-and-arjun', isFilmStill: true }),
  item(photos.ringsOnRoses, 'engagement', 'The promise', 'Mumbai'),
  item(photos.hennaMarigold, 'reception', 'Mehndi and marigolds', 'Udaipur', { storySlug: 'ananya-and-kabir' }),
  item(photos.woodlandPath, 'pre-wedding', 'A quiet path', 'Ooty'),
  item(photos.firstDance, 'candid', 'First dance', 'Mumbai', { storySlug: 'leah-and-daniel' }),
  item(photos.redSari, 'bridal', 'Red and gold', 'Jaipur'),
  item(photos.lakesideEmbrace, 'wedding', 'By the lake', 'Kodaikanal'),
  item(photos.floralCenterpiece, 'reception', 'The table, set', 'Nashik Valley', { storySlug: 'clara-and-julien' }),
  item(photos.gimbalOperator, 'cinematography', 'Behind the scenes', 'Mumbai', { isFilmStill: true }),
  item(photos.foreheadKiss, 'engagement', 'Forehead kisses', 'Pune'),
  item(photos.wildflowerSunset, 'pre-wedding', 'Sunset in the meadow', 'Coorg'),
  item(photos.whiteBouquet, 'bridal', 'Soft light, white blooms', 'Bengaluru'),
  item(photos.friendsCheer, 'candid', 'The loudest cheer', 'Alibaug'),
  item(photos.redwoodWalk, 'wedding', 'Among giants', 'Munnar'),
  item(photos.groomLifted, 'reception', 'Up he goes', 'Mumbai', { storySlug: 'leah-and-daniel' }),
  item(photos.riverPortrait, 'cinematography', 'By the river', 'Rishikesh', { isFilmStill: true }),
  item(photos.interlockedBands, 'engagement', 'Interlaced', 'Mumbai'),
  item(photos.beachLaugh, 'pre-wedding', 'Salt and sunshine', 'South Goa'),
  item(photos.goldJewellery, 'bridal', 'Heirloom gold', 'Udaipur', { storySlug: 'ananya-and-kabir' }),
  item(photos.raisedGlasses, 'candid', 'To the two of you', 'Nashik Valley', { storySlug: 'clara-and-julien' }),
  item(photos.hilltopWalk, 'wedding', 'Over the hill', 'Spiti Valley', { storySlug: 'maya-and-arjun' }),
  item(photos.ritual, 'reception', 'The sacred fire', 'Udaipur', { storySlug: 'ananya-and-kabir' }),
  item(photos.alleyShoot, 'cinematography', 'Framing the moment', 'Venice', { isFilmStill: true }),
  item(photos.holdingHands, 'engagement', 'Hand in hand', 'Pune'),
  item(photos.coastalKiss, 'pre-wedding', 'By the water', 'Kerala'),
  item(photos.sheerFabric, 'bridal', 'Billowing', 'Bengaluru'),
  item(photos.handsTouch, 'candid', 'A small reassurance', 'Kodaikanal'),
  item(photos.blueSuitKiss, 'wedding', 'Just married', 'Mumbai'),
  item(photos.pearlSetting, 'reception', 'Pearls and ribbon', 'Mumbai', { storySlug: 'leah-and-daniel' }),
  item(photos.mountainOverlook, 'cinematography', 'Above the clouds', 'Spiti Valley', { storySlug: 'maya-and-arjun', isFilmStill: true }),
  item(photos.goldBand, 'engagement', 'The band', 'Mumbai'),
  item(photos.handsFocus, 'pre-wedding', 'Hold on', 'Lonavala'),
  item(photos.nosering, 'bridal', 'The nath', 'Jaipur'),
  item(photos.partyDance, 'candid', 'Late-night joy', 'Alibaug'),
]

/** Hand-picked frames for the home page preview. */
export const featuredPortfolio: PortfolioItem[] = [0, 1, 4, 6, 3, 8].map((i) => portfolio[i])

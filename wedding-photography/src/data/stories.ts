import type { WeddingStory } from '../types'
import { photos } from './photos'

/**
 * Featured wedding stories — SAMPLE content.
 * Couples, dates and narratives are fictional and for demonstration only.
 */
export const stories: WeddingStory[] = [
  {
    slug: 'ananya-and-kabir',
    couple: 'Ananya & Kabir',
    title: 'A Lakeside Palace in Full Bloom',
    date: '2025-12-14',
    location: 'Udaipur, Rajasthan',
    venue: 'A heritage palace on Lake Pichola',
    cover: photos.mandap,
    excerpt:
      'Three days of marigolds, music and a sacred fire by the lake — a celebration as warm as the families who gathered for it.',
    introduction: [
      'Ananya and Kabir met in a crowded Bombay bookshop reaching for the same copy of a poetry collection. Nine years later, they brought two hundred of their favourite people to the shores of Lake Pichola.',
      'Their brief to us was simple: “Make it feel like we were there again.” So we followed the small things — a grandmother pinning jasmine into Ananya’s hair, Kabir’s brothers rehearsing their baraat steps in a corridor, the hush as the pheras began at dusk.',
    ],
    pullQuote: 'We didn’t want posed photographs. We wanted to remember how loud and full and joyful it all was.',
    gallery: [
      photos.bridalOrnate,
      photos.hennaMarigold,
      photos.traditionalPair,
      photos.mehndiHands,
      photos.goldJewellery,
      photos.ritual,
      photos.hennaHold,
      photos.floralCanopy,
      photos.steppedPortrait,
      photos.bridalGaze,
    ],
    details: [
      { label: 'Celebrations', value: 'Mehndi, Sangeet, Pheras, Reception' },
      { label: 'Guests', value: '220' },
      { label: 'Coverage', value: '3 days' },
    ],
    services: ['Wedding Photography', 'Candid Photography', 'Wedding Cinematography', 'Heirloom Album'],
  },
  {
    slug: 'clara-and-julien',
    couple: 'Clara & Julien',
    title: 'Golden Hour Among the Vines',
    date: '2025-03-08',
    location: 'Nashik, Maharashtra',
    venue: 'A family-run vineyard estate',
    cover: photos.vineyardStroll,
    excerpt:
      'An intimate vineyard wedding with long tables, a string quartet and one unforgettable sunset.',
    introduction: [
      'Clara and Julien wanted a wedding that felt like a long lunch with everyone they love — and that is exactly what it was. Sixty guests, two long tables beneath the vines, and a ceremony timed to the last of the afternoon light.',
      'We kept our footprint small and our eyes open. The best moments came between the plans: a spontaneous toast from Julien’s grandfather, and an impromptu dance on the lawn as the quartet packed up.',
    ],
    pullQuote: 'Looking at our gallery feels like opening a window back into that afternoon.',
    gallery: [
      photos.goldenKiss,
      photos.bouquetGlow,
      photos.floralCenterpiece,
      photos.receptionTable,
      photos.gownPortrait,
      photos.ringsOnRoses,
      photos.raisedGlasses,
      photos.meadowDance,
      photos.glassware,
    ],
    details: [
      { label: 'Celebrations', value: 'Ceremony & Garden Reception' },
      { label: 'Guests', value: '60' },
      { label: 'Coverage', value: '10 hours' },
    ],
    services: ['Wedding Photography', 'Wedding Cinematography', 'Fine-Art Prints'],
  },
  {
    slug: 'maya-and-arjun',
    couple: 'Maya & Arjun',
    title: 'An Elopement at the Edge of the Sky',
    date: '2024-09-21',
    location: 'Spiti Valley, Himachal Pradesh',
    venue: 'A high-altitude lake at 4,200 metres',
    cover: photos.lakeReflection,
    excerpt:
      'Just the two of them, a celebrant and a mountain lake — a quiet, wind-swept promise filmed at dawn.',
    introduction: [
      'Maya and Arjun are happiest outdoors, so when they decided to elope, the mountains were the only answer. We travelled with them for four days, through switchback roads and prayer-flag passes, to a lake that held the sky perfectly still.',
      'Their vows were read at sunrise, with nothing but wind and water for an audience. The film we made is mostly silence and breath — and it is one of our favourites.',
    ],
    pullQuote: 'It felt like the whole valley was holding its breath with us.',
    gallery: [
      photos.cliffSilhouette,
      photos.hilltopWalk,
      photos.mountainOverlook,
      photos.redwoodWalk,
      photos.riverPortrait,
      photos.stairsPose,
      photos.fieldKiss,
    ],
    details: [
      { label: 'Celebrations', value: 'Sunrise Elopement' },
      { label: 'Guests', value: '2 (and a celebrant)' },
      { label: 'Coverage', value: '4-day adventure' },
    ],
    services: ['Wedding Cinematography', 'Wedding Photography', 'Heirloom Album'],
  },
  {
    slug: 'leah-and-daniel',
    couple: 'Leah & Daniel',
    title: 'A Ballroom Evening to Remember',
    date: '2024-02-17',
    location: 'Mumbai, Maharashtra',
    venue: 'An art-deco ballroom in South Bombay',
    cover: photos.chandelierHall,
    excerpt:
      'Chandeliers, a twelve-piece band and a dance floor that never emptied — a city wedding with old-world glamour.',
    introduction: [
      'Leah and Daniel love a party, and their wedding was the best kind: elegant at seven, euphoric by midnight. Their art-deco venue gave us chandeliers, marble and that wonderful warm tungsten glow.',
      'We split our team between the ballroom and the bar so nothing was missed — from the nervous laughter during the speeches to the confetti cannons on the final song.',
    ],
    pullQuote: 'Our friends still ask how you managed to be everywhere at once.',
    gallery: [
      photos.confettiDance,
      photos.firstDance,
      photos.blueSuitKiss,
      photos.groomLifted,
      photos.pearlSetting,
      photos.friendsCheer,
      photos.barnPortrait,
      photos.partyDance,
    ],
    details: [
      { label: 'Celebrations', value: 'Ceremony, Cocktails & Ball' },
      { label: 'Guests', value: '180' },
      { label: 'Coverage', value: '12 hours, 2 photographers' },
    ],
    services: ['Wedding Photography', 'Candid Photography', 'Wedding Cinematography'],
  },
]

export const getStory = (slug: string | undefined) => stories.find((s) => s.slug === slug)

export const formatStoryDate = (iso: string) =>
  new Date(`${iso}T00:00:00`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })

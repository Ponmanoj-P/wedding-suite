import type { Photo } from '../types'

/**
 * Photo library — every image on the site is referenced from here.
 * Images are royalty-free photographs served from the Unsplash CDN
 * (https://unsplash.com/license). Replace `id` values with your own
 * hosted images (and update lib/images.ts) when going live.
 */
const L = 3 / 2 // landscape
const P = 2 / 3 // portrait

const p = (id: string, alt: string, ratio: number, focus?: string): Photo => ({ id, alt, ratio, focus })

export const photos = {
  // Hero / signature frames
  goldenKiss: p('1606490194859-07c18c9f0968', 'Bride and groom embrace at sunset, her veil catching the golden light', P, '50% 40%'),
  bouquetGlow: p('1519741497674-611481863552', 'Backlit bride holding a garden bouquet beside the groom', L, '55% 50%'),
  hilltopWalk: p('1532712938310-34cb3982ef74', 'Bride and groom walking hand in hand across rolling hills', L, '50% 70%'),

  // Wedding
  lakesideEmbrace: p('1591604466107-ec97de577aff', 'Groom and bride holding a bouquet beside a forest lake', L),
  blueSuitKiss: p('1583939003579-730e3918a45a', 'Groom in a blue suit kissing the bride under soft daylight', P),
  barnPortrait: p('1595407753234-0882f1e77954', 'Bride and groom standing against a rustic timber wall', L),
  chandelierHall: p('1723832347953-83c28e2d4dd2', 'Newlyweds beneath a crystal chandelier in a grand hall', P),
  redwoodWalk: p('1769540209843-c1e6a462b9d3', 'Couple walking among towering redwoods', L),
  gownPortrait: p('1606216794079-73f85bbd57d5', 'Bride in a white gown, gathered in quiet thought', P),
  vineyardStroll: p('1779475501433-69a3a0b310f8', 'Newlyweds strolling through a sunlit vineyard with white roses', L),
  mountainOverlook: p('1756143058493-2d14887e41e6', 'Bride and groom posing on a mountain overlook', L),

  // Candid
  meadowDance: p('1583939411023-14783179e581', 'Guests in white dancing across a green lawn', L),
  friendsCheer: p('1762319981432-609103ab4a75', 'Bride and groom celebrating with friends', L),
  firstDance: p('1648154164366-d067faecdc51', 'Bride and groom sharing their first dance at the reception', P),
  confettiDance: p('1769230383260-69026dbb3abf', 'Newlyweds dancing beneath falling confetti and string lights', 9 / 16),
  raisedGlasses: p('1527529482837-4698179dc6ce', 'Guests raising glasses in a toast', L),
  handsTouch: p('1529634597503-139d3726fed5', 'Bride resting her hand gently on the groom’s', L),
  fieldKiss: p('1604017011826-d3b4c23f8914', 'Couple kissing in a golden grass field', L),
  partyDance: p('1758810409996-583f3bad7d51', 'Couple dancing joyfully at an outdoor party', L),

  // Pre-wedding
  handsFocus: p('1520854221256-17451cc331bf', 'Close frame of a couple holding hands', L),
  beachWalk: p('1597427681188-3ef80f2631ff', 'Couple walking hand in hand along the shore', L),
  coastalKiss: p('1512060847456-85a2a1bf8b25', 'Bride and groom kissing by the water', L),
  woodlandPath: p('1735052712464-9d24b69be5f5', 'Couple in traditional attire on a woodland path', P),
  woodlandWalk: p('1735052712489-f45220126a0c', 'Couple walking down a forest path together', P),
  wildflowerSunset: p('1782786398546-03d0be91491f', 'Couple embracing in a wildflower field at sunset', P),
  beachLaugh: p('1627964464837-6328f5931576', 'Couple laughing together on a sandy beach', P),
  veiledLight: p('1600038938045-b5fadbc55083', 'Bride in white, softly touching her face in window light', P),

  // Engagement
  foreheadKiss: p('1540076156429-35ffe82b7870', 'A tender forehead kiss', P),
  wildflowerKiss: p('1782786661309-9a5dc5a4240a', 'Couple kissing in a field of wildflowers', P),
  wildflowerEmbrace: p('1782786661303-d6b44bfd858f', 'Couple embracing among wildflowers', P),
  holdingHands: p('1541679368093-5c967ac6de11', 'Engaged couple holding hands', P),
  goldBand: p('1606800052052-a08af7148866', 'Gold wedding band resting on white linen', L),
  ringsOnRoses: p('1515934751635-c81c6bc9a2d8', 'Bridal ring set nestled in a blush rose bouquet', L),
  interlockedBands: p('1622398925373-3f91b1e275f5', 'Two interlocking gold bands on cream fabric', L),
  doubleExposure: p('1545232979-8bf68ee9b1af', 'Double exposure of a bouquet and an engagement ring', L),
  ringHands: p('1465495976277-4387d4b0b4c6', 'Couple’s hands with wedding rings', L),
  bouquetHold: p('1550005809-91ad75fb315f', 'Bride holding a soft, neutral-toned bouquet', L),

  // Bridal portraits
  redSari: p('1610047614301-13c63f00c032', 'Bride in a red and gold sari', P),
  goldJewellery: p('1610173827043-9db50e0d8ef9', 'Bride in red bridal attire with intricate gold jewellery', P),
  bridalGaze: p('1684868268327-7e5590bcfbd6', 'Bride in a red and gold outfit, looking past the camera', P),
  bridalOrnate: p('1600685890506-593fdf55949b', 'Bride in traditional red attire with ornate jewellery', P),
  nosering: p('1684868265714-fd2300637c23', 'Close bridal portrait with a traditional nose ring', P),
  whiteBouquet: p('1492175742197-ed20dc5a6bed', 'Bride in a white gown holding her bouquet', P),
  eyesClosed: p('1488846343176-08e05ab9a2a1', 'Bride in white with her eyes softly closed', P),
  veilFocus: p('1501175635532-bdd01562edb2', 'Bride seen through her veil', P),
  sheerFabric: p('1779406970957-71df0abe57f8', 'Bride’s face glimpsed through billowing sheer fabric', P),
  whiteVeil: p('1777312377880-4f08acc48020', 'Bride in a white dress and long veil', 0.72),
  mirrorMoment: p('1722805740076-7c51a8669afc', 'Bride standing before a mirror in her gown', 0.8),
  monochromeCouple: p('1460978812857-470ed1c77af0', 'Black and white portrait of a bride and groom', 1.72),

  // Reception & celebrations
  receptionTable: p('1775126964424-913480443772', 'Beautifully set reception table', 0.75),
  glassware: p('1519225421980-715cb0215aed', 'Rows of crystal glasses on a reception table', L),
  floralCenterpiece: p('1511795409834-ef04bbd61622', 'Elegant reception setting with a floral centrepiece', L),
  pearlSetting: p('1767050362923-79ff3b7971dc', 'Place setting detailed with pearls and ribbon', 0.75),
  groomLifted: p('1788156416995-d20e39fc604b', 'Guests lifting the groom beneath hanging lights', P),
  floralArch: p('1785102327716-7b5bbee4ad78', 'Guests awaiting the ceremony under a floral arch', L),
  mandap: p('1587271636175-90d58cdad458', 'Couple in traditional attire seated beneath a floral mandap', L),
  ritual: p('1587271407850-8d438ca9fdf2', 'Couple performing a ritual beneath a floral canopy', L),
  hennaMarigold: p('1771992226177-759e116e72f4', 'Henna-adorned hands with marigold garlands', P),
  mehndiHands: p('1505932794465-147d1f1b2c97', 'Guests showing intricate mehndi designs', L),
  hennaHold: p('1621801306185-8c0ccf9c8eb8', 'Two hennaed hands held together', L),
  traditionalPair: p('1722952934708-749c22eb2e58', 'Bride and groom in traditional wedding attire', P),
  steppedPortrait: p('1630526720753-aa4e71acf67d', 'Couple in traditional Indian attire on stone steps', P),
  floralCanopy: p('1727430256509-0f897d6f4765', 'Couple standing under a canopy of flowers', P),

  // Cinematography & behind the scenes
  gimbalOperator: p('1529258132933-bc07a7487d1d', 'Filmmaker with a gimbal-mounted camera', P),
  alleyShoot: p('1769635177236-116c95222fab', 'Photographer framing a couple in a narrow Venetian alley', L),
  cliffSilhouette: p('1506355639690-a1f2a100689e', 'Silhouetted couple on a boulder at golden hour', L),
  lakeReflection: p('1769540241663-920ac32da75f', 'Couple on lakeside rocks, mirrored in still water', L),
  riverPortrait: p('1727420517799-19be7ad1ed83', 'Bride and groom beside a slow river', L),
  stairsPose: p('1722805740128-b01efd09b4b7', 'Bride and groom posing for the camera', 0.8),
  gownOnStairs: p('1727424831565-7ce0c8ab0610', 'Bride in her gown on a sweeping staircase', L),
} satisfies Record<string, Photo>

export type PhotoKey = keyof typeof photos

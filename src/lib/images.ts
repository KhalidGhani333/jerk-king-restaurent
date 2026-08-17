/**
 * Central photo library. All URLs are real, verified Unsplash CDN links
 * (free license, no attribution required) - sourced as stand-ins for a
 * future Jerk King photoshoot. Swap the `src` values here when real
 * brand photography is available; nothing else needs to change.
 */

function unsplash(id: string, w = 2400) {
  return `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&q=80&w=${w}`;
}

export interface Photo {
  src: string;
  alt: string;
  focus?: string; // CSS object-position
}

export const photos = {
  heroSkewers: {
    src: unsplash("1767974968707-db3d448d4ef3"),
    alt: "Charcoal-grilled meat skewers, close-up, glistening with marinade",
  },
  grillingInProgress: {
    src: unsplash("1658833444882-8d9503ad3614"),
    alt: "Cook tending charred meat over an open charcoal grill",
  },
  charcoalFire: {
    src: unsplash("1750461325543-a19ecd57b3d7"),
    alt: "Burning charcoal, ready for grilling",
  },
  stewBowl: {
    src: unsplash("1445979323117-80453f573b71"),
    alt: "Slow-braised meat in rich dark gravy",
  },
  flatbread: {
    src: unsplash("1514843319620-4f042827c481"),
    alt: "Fresh-baked flatbread, folded and warm",
  },
  interiorDark: {
    src: unsplash("1727816563570-f94ae1bbd0ad"),
    alt: "Dimly lit restaurant dining room with warm light",
  },
  barCounter: {
    src: unsplash("1758537697732-d39b3ed6a726"),
    alt: "Illuminated counter and menu board inside a restaurant",
  },
  storefrontNight: {
    src: unsplash("1761208158937-9f30aaea46b1"),
    alt: "Restaurant storefront illuminated at night",
  },
  crowdCelebration: {
    src: unsplash("1766766462924-8ab7984ee394"),
    alt: "Crowd of people celebrating together",
  },
  cateringBuffet: {
    src: unsplash("1686853021522-1b0e9a81706e"),
    alt: "Large buffet table spread with food",
  },
  archivalKitchen: {
    src: unsplash("1676451721756-75478b0b5e14"),
    alt: "Black and white archival photograph of a kitchen",
  },
  friendsSharing: {
    src: unsplash("1753351051905-8b341bdbd3aa"),
    alt: "Friends laughing together while sharing a meal",
  },
  platedDish: {
    src: unsplash("1750943082452-c714763f73b2"),
    alt: "Beautifully plated dish with warm lighting",
  },
  portraitWoman: {
    src: unsplash("1489507423881-4df2d5eb5d06", 400),
    alt: "Portrait of a smiling guest",
  },
  portraitManOne: {
    src: unsplash("1651684215020-f7a5b6610f23", 400),
    alt: "Portrait of a smiling guest",
  },
  portraitManTwo: {
    src: unsplash("1758598497192-15ffa411c3de", 400),
    alt: "Portrait of a smiling guest",
  },
} satisfies Record<string, Photo>;

export type PhotoKey = keyof typeof photos;

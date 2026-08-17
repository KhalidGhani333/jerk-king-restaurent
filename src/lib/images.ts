/**
 * Central photo library. All photos are local files in `public/images`
 * (stand-ins for a future Jerk King photoshoot). Swap the `src` values
 * here when real brand photography is available; nothing else needs
 * to change.
 */

export interface Photo {
  src: string;
  alt: string;
  focus?: string; // CSS object-position
}

export const photos = {
  heroSkewers: {
    src: "/images/jerk-chicken-full.jpg",
    alt: "Full jerk chicken plate, golden and charred",
  },
  grillingInProgress: {
    src: "/images/showcase-grilling.jpg",
    alt: "Metal tongs lifting seared meat over an open charcoal flame",
  },
  charcoalFire: {
    src: "/images/growth-fire.jpg",
    alt: "Macro shot of glowing charcoal with red-hot centers",
  },
  interiorDark: {
    src: "/images/contact-hero.jpg",
    alt: "Cozy restaurant dining interior with warm lighting",
  },
  barCounter: {
    src: "/images/franchise-hero.jpg",
    alt: "Person walking past inviting storefronts on a city street",
  },
  storefrontNight: {
    src: "/images/loc-ext-toronto.jpg",
    alt: "Restaurant storefront lit up at night on an urban street",
  },
  crowdCelebration: {
    src: "/images/growth-crowd.jpg",
    alt: "Crowded outdoor festival gathering with tents",
  },
  cateringBuffet: {
    src: "/images/tray-mixed.jpg",
    alt: "Mixed grill catering tray with assorted meats",
  },
  archivalKitchen: {
    src: "/images/loc-ext-miami.jpg",
    alt: "White art-deco style building with palm trees, Miami daytime",
  },
  friendsSharing: {
    src: "/images/social-1.jpg",
    alt: "Friends gathered around a table sharing a meal",
  },
  portraitFounder: {
    src: "/images/journey-begining.jpg",
    alt: "Smiling restaurant owner in an apron standing in an open doorway beside a \"Yes We're Open\" sign",
  },
  vegetarianTray: {
    src: "/images/vegetarian-tray.jpg",
    alt: "Vegetarian catering tray with grilled cauliflower, chickpeas and toasted bread",
  },
  jerkChickenHalf: {
    src: "/images/jerk-chicken-half.jpg",
    alt: "Half jerk chicken plate with rice and sides",
  },
  jerkChickenFull: {
    src: "/images/jerk-chicken-full.jpg",
    alt: "Full jerk chicken plate, golden and charred",
  },
  oxtail: {
    src: "/images/oxtail.jpg",
    alt: "Bowl of braised oxtail stew with potatoes and carrots in rich gravy",
  },
  curryGoat: {
    src: "/images/curry-goat.jpg",
    alt: "Curry meat and rice with fresh herbs",
  },
  jerkChickenQuarter: {
    src: "/images/jerk-chicken-quarter.jpg",
    alt: "Charred grilled chicken portion on the grill",
  },
  jerkWings: {
    src: "/images/jerk-wings.jpg",
    alt: "Plate of charred chicken wings with dipping sauce",
  },
  brownStewChicken: {
    src: "/images/brown-stew-chicken.jpg",
    alt: "Steaming bowl of dark savoury chicken stew with herbs",
  },
  oxtailLarge: {
    src: "/images/oxtail-large.jpg",
    alt: "Braised meat dish in dark gravy served in a ceramic pot, overhead view",
  },
  curryGoatLarge: {
    src: "/images/curry-goat-large.jpg",
    alt: "Bowl of curry meat beside a bowl of rice",
  },
  comboOxtailGoat: {
    src: "/images/combo-oxtail-goat.jpg",
    alt: "Bowl of braised meat stew served with bread on the side",
  },
  rotiChicken: {
    src: "/images/roti-chicken.jpg",
    alt: "Skewered grilled meat plated with rice and warm flatbread",
  },
  rotiVeg: {
    src: "/images/roti-veg.jpg",
    alt: "Plate of vegetables with warm flatbread and sauce",
  },
  jerkChickenWrap: {
    src: "/images/jerk-chicken-wrap.jpg",
    alt: "Chicken wrap sliced in half showing filling",
  },
  curryChickpea: {
    src: "/images/curry-chickpea.jpg",
    alt: "Bowl of chickpea curry with vegetables",
  },
  jerkTofu: {
    src: "/images/jerk-tofu.jpg",
    alt: "Plate of grilled tofu with peppers",
  },
  riceAndPeas: {
    src: "/images/rice-and-peas.jpg",
    alt: "Steamed coconut rice and peas dish",
  },
  festival: {
    src: "/images/festival.jpg",
    alt: "Golden pan-fried cornmeal dumplings on a banana leaf",
  },
  sweetPlantain: {
    src: "/images/sweet-plantain.jpg",
    alt: "Caramelized fried plantain slices",
  },
  steamedCabbage: {
    src: "/images/steamed-cabbage.jpg",
    alt: "Dish of lightly spiced cooked cabbage and carrot",
  },
  pattyBeef: {
    src: "/images/patty-beef.jpg",
    alt: "Savory golden-baked beef patty pastries",
  },
  pattyVeg: {
    src: "/images/patty-veg.jpg",
    alt: "Golden-brown vegetable patty pastries",
  },
  rumCake: {
    src: "/images/rum-cake.jpg",
    alt: "Dense spiced bundt cake with rum glaze",
  },
  coconutDrops: {
    src: "/images/coconut-drops.jpg",
    alt: "Sweet coconut candy drops",
  },
  sorrel: {
    src: "/images/sorrel.jpg",
    alt: "Glass of red hibiscus sorrel drink",
  },
  gingerBeer: {
    src: "/images/ginger-beer.jpg",
    alt: "Bottle and glass of house-made ginger beer",
  },
  tropicalPunch: {
    src: "/images/tropical-punch.jpg",
    alt: "Glass of tropical fruit punch with citrus",
  },
  trayJerkChicken: {
    src: "/images/tray-jerk-chicken.jpg",
    alt: "Catering tray of grilled jerk chicken",
  },
  trayMixed: {
    src: "/images/tray-mixed.jpg",
    alt: "Mixed grill catering tray with assorted meats",
  },
  showcaseGrilling: {
    src: "/images/showcase-grilling.jpg",
    alt: "Metal tongs lifting seared meat over an open charcoal flame",
  },
  showcaseStew: {
    src: "/images/showcase-stew.jpg",
    alt: "Rich dark stew with potatoes and carrots in a bowl",
  },
  showcasePlated: {
    src: "/images/showcase-plated.jpg",
    alt: "Flat-lay of a beautifully plated meat dish with sauce",
  },
  showcaseFlatbread: {
    src: "/images/showcase-flatbread.jpg",
    alt: "Freshly baked folded flatbread in a basket",
  },
  locExtToronto: {
    src: "/images/loc-ext-toronto.jpg",
    alt: "Restaurant storefront lit up at night on an urban street",
  },
  locExtScarborough: {
    src: "/images/loc-ext-scarborough.jpg",
    alt: "Restaurant storefront facade in bright daytime sun",
  },
  locExtBrampton: {
    src: "/images/loc-ext-brampton.jpg",
    alt: "Restaurant exterior with drive-thru style signage, daytime",
  },
  locExtMississauga: {
    src: "/images/loc-ext-mississauga.jpg",
    alt: "Modest suburban commercial building under clear daytime sky",
  },
  locExtAjax: {
    src: "/images/loc-ext-ajax.jpg",
    alt: "Small restaurant storefront at dusk",
  },
  locExtMontreal: {
    src: "/images/loc-ext-montreal.jpg",
    alt: "Montreal city street at night with storefront lighting",
  },
  locExtMiami: {
    src: "/images/loc-ext-miami.jpg",
    alt: "White art-deco style building with palm trees, Miami daytime",
  },
  locExtBrooklyn: {
    src: "/images/loc-ext-brooklyn.jpg",
    alt: "Neon restaurant sign glowing on a city street at night",
  },
  social1: {
    src: "/images/social-1.jpg",
    alt: "Friends gathered around a table sharing a meal",
  },
  social2: {
    src: "/images/social-2.jpg",
    alt: "Meat sizzling on a charcoal grill with flames and smoke",
  },
  social3: {
    src: "/images/social-3.jpg",
    alt: "Chef preparing food at a warmly lit restaurant counter",
  },
  social4: {
    src: "/images/social-4.jpg",
    alt: "Food truck with patrons gathered at an outdoor event",
  },
  social5: {
    src: "/images/social-5.jpg",
    alt: "Chef garnishing a plated dish with precision",
  },
  social6: {
    src: "/images/social-6.jpg",
    alt: "Group sharing a meal together outdoors",
  },
  franchiseHero: {
    src: "/images/franchise-hero.jpg",
    alt: "Person walking past inviting storefronts on a city street",
  },
  franchiseCrowd: {
    src: "/images/franchise-crowd.jpg",
    alt: "Large crowd cheering enthusiastically outdoors",
  },
  careersHero: {
    src: "/images/careers-hero.jpg",
    alt: "Group of chefs collaborating in a commercial kitchen",
  },
  contactHero: {
    src: "/images/contact-hero.jpg",
    alt: "Cozy restaurant dining interior with warm lighting",
  },
  notFoundFire: {
    src: "/images/not-found-fire.jpg",
    alt: "Close-up of glowing embers and flame",
  },
  cateringFriends: {
    src: "/images/catering-friends.jpg",
    alt: "Companions sharing a joyful meal together",
  },
  growthStorefront: {
    src: "/images/growth-storefront.jpg",
    alt: "Historic brick storefront with signage at dusk",
  },
  growthCrowd: {
    src: "/images/growth-crowd.jpg",
    alt: "Crowded outdoor festival gathering with tents",
  },
  growthFire: {
    src: "/images/growth-fire.jpg",
    alt: "Macro shot of glowing charcoal with red-hot centers",
  },
  menuGateHero: {
    src: "/images/menu-gate-hero.jpg",
    alt: "Chef grilling meat skewers engulfed in smoke",
  },
} satisfies Record<string, Photo>;

export type PhotoKey = keyof typeof photos;

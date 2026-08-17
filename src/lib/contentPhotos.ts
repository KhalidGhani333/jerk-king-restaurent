import { photos, type Photo } from "@/lib/images";
import type { MenuItem, MenuCategoryId } from "@/data/menu";
import type { Location } from "@/data/locations";

/**
 * Maps mock content (menu items, locations, journey chapters) to photos in
 * the sourced library. Centralized here so every item gets its own,
 * content-matched photo instead of a small set being reused everywhere.
 */

const SIGNATURE_OVERRIDES: Record<string, Photo> = {
  "jerk-chicken-half": photos.jerkChickenHalf,
  "jerk-chicken-full": photos.jerkChickenFull,
  oxtail: photos.oxtail,
  "curry-goat": photos.curryGoat,
  "jerk-chicken-quarter": photos.jerkChickenQuarter,
  "jerk-wings": photos.jerkWings,
  "brown-stew-chicken": photos.brownStewChicken,
  "oxtail-large": photos.oxtailLarge,
  "curry-goat-large": photos.curryGoatLarge,
  "combo-oxtail-goat": photos.comboOxtailGoat,
  "roti-chicken": photos.rotiChicken,
  "roti-veg": photos.rotiVeg,
  "jerk-chicken-wrap": photos.jerkChickenWrap,
  "curry-chickpea": photos.curryChickpea,
  "jerk-tofu": photos.jerkTofu,
  "rice-and-peas": photos.riceAndPeas,
  festival: photos.festival,
  "sweet-plantain": photos.sweetPlantain,
  "steamed-cabbage": photos.steamedCabbage,
  "patty-beef": photos.pattyBeef,
  "patty-veg": photos.pattyVeg,
  "rum-cake": photos.rumCake,
  "coconut-drops": photos.coconutDrops,
  sorrel: photos.sorrel,
  "ginger-beer": photos.gingerBeer,
  "tropical-punch": photos.tropicalPunch,
  "tray-jerk-chicken": photos.trayJerkChicken,
  "tray-mixed": photos.trayMixed,
  "tray-vegetarian": photos.vegetarianTray,
};

const CATEGORY_FALLBACK: Record<MenuCategoryId, Photo> = {
  signature: photos.jerkChickenHalf,
  chicken: photos.jerkChickenQuarter,
  "oxtail-goat": photos.oxtailLarge,
  "roti-wraps": photos.rotiChicken,
  vegetarian: photos.curryChickpea,
  sides: photos.riceAndPeas,
  desserts: photos.rumCake,
  drinks: photos.sorrel,
  "catering-trays": photos.trayMixed,
};

export function menuItemPhoto(item: MenuItem): Photo {
  return SIGNATURE_OVERRIDES[item.id] ?? CATEGORY_FALLBACK[item.categoryId];
}

const LOCATION_EXTERIOR: Record<string, Photo> = {
  "toronto-eglinton": photos.locExtToronto,
  "scarborough-lawrence": photos.locExtScarborough,
  "brampton-queen": photos.locExtBrampton,
  "mississauga-dundas": photos.locExtMississauga,
  "ajax-harwood": photos.locExtAjax,
  "montreal-cote-des-neiges": photos.locExtMontreal,
  "miami-nw-7th": photos.locExtMiami,
  "brooklyn-flatbush": photos.locExtBrooklyn,
};

export function locationExteriorPhoto(locationId: Location["id"]): Photo {
  return LOCATION_EXTERIOR[locationId] ?? photos.locExtToronto;
}

export const locationGalleryPhotos: Photo[] = [
  photos.interiorDark,
  photos.barCounter,
  photos.friendsSharing,
];

const JOURNEY_PHOTOS: Photo[] = [
  photos.portraitFounder, // 01 The Beginning - founder
  photos.storefrontNight, // 02 First Restaurant - original storefront
  photos.friendsSharing, // 03 Building A Following - early regulars
  photos.interiorDark, // 04 Expansion Across Canada (map takes over)
  photos.archivalKitchen, // 05 Entering The USA (map takes over)
  photos.heroSkewers, // 06 Jerk King Today (map takes over)
  photos.crowdCelebration, // 07 The Next Chapter
];

export function journeyChapterPhoto(index: number): Photo {
  return JOURNEY_PHOTOS[index % JOURNEY_PHOTOS.length];
}

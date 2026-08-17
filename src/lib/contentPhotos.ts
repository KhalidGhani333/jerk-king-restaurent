import { photos, type Photo } from "@/lib/images";
import type { MenuItem, MenuCategoryId } from "@/data/menu";

/**
 * Maps mock content (menu items, locations, journey chapters) to photos in
 * the sourced library. Centralized here so the same small photo set reads
 * as an intentional, reused visual system rather than random placeholders.
 */

const SIGNATURE_OVERRIDES: Record<string, Photo> = {
  "jerk-chicken-half": photos.heroSkewers,
  "jerk-chicken-full": photos.grillingInProgress,
  oxtail: photos.stewBowl,
  "curry-goat": photos.platedDish,
  "jerk-chicken-quarter": photos.grillingInProgress,
  "jerk-wings": photos.heroSkewers,
  "brown-stew-chicken": photos.stewBowl,
  "oxtail-large": photos.stewBowl,
  "curry-goat-large": photos.platedDish,
  "combo-oxtail-goat": photos.stewBowl,
  "roti-chicken": photos.flatbread,
  "roti-veg": photos.flatbread,
  "jerk-chicken-wrap": photos.flatbread,
  "curry-chickpea": photos.platedDish,
  "jerk-tofu": photos.grillingInProgress,
  "tray-jerk-chicken": photos.heroSkewers,
  "tray-mixed": photos.cateringBuffet,
  "tray-vegetarian": photos.platedDish,
};

const CATEGORY_FALLBACK: Record<MenuCategoryId, Photo> = {
  signature: photos.heroSkewers,
  chicken: photos.grillingInProgress,
  "oxtail-goat": photos.stewBowl,
  "roti-wraps": photos.flatbread,
  vegetarian: photos.platedDish,
  sides: photos.platedDish,
  desserts: photos.platedDish,
  drinks: photos.barCounter,
  "catering-trays": photos.cateringBuffet,
};

export function menuItemPhoto(item: MenuItem): Photo {
  return SIGNATURE_OVERRIDES[item.id] ?? CATEGORY_FALLBACK[item.categoryId];
}

export const locationExteriorPhoto: Photo = photos.storefrontNight;

export const locationGalleryPhotos: Photo[] = [
  photos.interiorDark,
  photos.barCounter,
  photos.friendsSharing,
];

const JOURNEY_PHOTOS: Photo[] = [
  photos.portraitManOne, // 01 The Beginning — founder
  photos.storefrontNight, // 02 First Restaurant — original storefront
  photos.friendsSharing, // 03 Building A Following — early regulars
  photos.interiorDark, // 04 Expansion Across Canada (map takes over)
  photos.archivalKitchen, // 05 Entering The USA (map takes over)
  photos.heroSkewers, // 06 Jerk King Today (map takes over)
  photos.crowdCelebration, // 07 The Next Chapter
];

export function journeyChapterPhoto(index: number): Photo {
  return JOURNEY_PHOTOS[index % JOURNEY_PHOTOS.length];
}

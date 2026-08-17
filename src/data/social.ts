import { photos, type Photo } from "@/lib/images";

export interface SocialPost {
  photo: Photo;
  caption: string;
}

export const socialHandle = "@jerkking";

export const socialPosts: SocialPost[] = [
  { photo: photos.heroSkewers, caption: "Fresh off the grill" },
  { photo: photos.interiorDark, caption: "Eglinton, evening service" },
  { photo: photos.friendsSharing, caption: "Regulars sharing a tray" },
  { photo: photos.storefrontNight, caption: "Brooklyn, after dark" },
  { photo: photos.barCounter, caption: "Counter service" },
  { photo: photos.platedDish, caption: "Plated and ready" },
];

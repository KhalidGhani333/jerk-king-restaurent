import { photos, type Photo } from "@/lib/images";

export interface SocialPost {
  photo: Photo;
  caption: string;
}

export const socialHandle = "@jerkking";

export const socialPosts: SocialPost[] = [
  { photo: photos.social1, caption: "Fresh off the grill" },
  { photo: photos.social2, caption: "Eglinton, evening service" },
  { photo: photos.social3, caption: "Regulars sharing a tray" },
  { photo: photos.social4, caption: "Brooklyn, after dark" },
  { photo: photos.social5, caption: "Counter service" },
  { photo: photos.social6, caption: "Plated and ready" },
];

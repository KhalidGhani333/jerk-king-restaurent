import { photos, type Photo } from "@/lib/images";

export interface Review {
  rating: number;
  quote: string;
  name: string;
  locationCity: string;
  photo: Photo;
}

export const reviews: Review[] = [
  {
    rating: 5,
    quote:
      "The oxtail tastes like it was made by someone's grandmother. I've tried every location in the GTA and Eglinton is still the one I measure the rest against.",
    name: "Andre",
    locationCity: "Toronto, ON",
    photo: photos.portraitManOne,
  },
  {
    rating: 5,
    quote:
      "First time having real jerk chicken since moving to Miami. The char, the heat, the smell walking in the door - it's all there.",
    name: "Keisha",
    locationCity: "Miami, FL",
    photo: photos.portraitWoman,
  },
  {
    rating: 5,
    quote:
      "Ordered the mixed grill tray for a family thing and it disappeared in twenty minutes. Everyone asked where it was from before they asked for seconds.",
    name: "Marcus",
    locationCity: "Brampton, ON",
    photo: photos.portraitManTwo,
  },
];

import type { Metadata } from "next";
import { LocationsExplorer } from "@/components/locations/LocationsExplorer";
import { Photo } from "@/components/ui/Photo";
import { Kicker } from "@/components/ui/Kicker";
import { photos } from "@/lib/images";

export const metadata: Metadata = {
  title: "Locations - Jerk King",
  description:
    "Find your nearest Jerk King. Eight restaurants across Canada and the United States.",
};

export default function LocationsPage() {
  return (
    <div>
      <div className="edge grid gap-8 bg-charcoal pb-14 pt-28 text-cream sm:pt-32 lg:grid-cols-[1.2fr_1fr] lg:items-end lg:gap-12">
        <div>
          <Kicker index="20" label="Locations" light />
          <h1 className="mt-5 font-display text-[clamp(2.5rem,8vw,5.5rem)] font-extrabold uppercase leading-[0.92] tracking-tight text-balance">
            Eight locations.
            <br />
            One authentic Caribbean experience.
          </h1>
          <p className="mt-6 max-w-md font-body text-base leading-relaxed text-cream/60 sm:text-lg">
            Every Jerk King runs the same charcoal grill and the same
            standard - find the one closest to you.
          </p>
        </div>

        <Photo
          photo={photos.barCounter}
          priority
          className="aspect-[4/3] w-full"
          sizes="(min-width: 1024px) 40vw, 90vw"
        />
      </div>

      <div className="pt-10 sm:pt-14">
        <LocationsExplorer />
      </div>
    </div>
  );
}

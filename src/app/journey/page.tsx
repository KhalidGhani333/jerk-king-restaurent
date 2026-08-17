import type { Metadata } from "next";
import { journeyChapters } from "@/data/journey";
import { Kicker } from "@/components/ui/Kicker";
import { Photo } from "@/components/ui/Photo";
import { JourneyScroll } from "@/components/journey/JourneyScroll";
import { photos } from "@/lib/images";

export const metadata: Metadata = {
  title: "Our Journey - Jerk King",
  description:
    "From a single Toronto kitchen to eight restaurants across Canada and the United States - the Jerk King story.",
};

export default function JourneyPage() {
  return (
    <div>
      <section className="relative flex min-h-[60vh] flex-col justify-end overflow-hidden bg-ink text-cream">
        <Photo
          photo={photos.archivalKitchen}
          priority
          overlay="full"
          className="absolute inset-0 h-full w-full"
          sizes="100vw"
        />
        <div className="edge relative pb-14 pt-28 sm:pb-16">
          <Kicker index="13" label="Our Journey" light />
          <h1 className="mt-5 max-w-3xl font-display text-[clamp(2.5rem,7vw,5.5rem)] font-extrabold uppercase leading-[0.92] tracking-tight text-balance">
            Every plate has a story
          </h1>
          <p className="mt-6 max-w-lg font-body text-base leading-relaxed text-cream/60 sm:text-lg">
            Jerk King started with one grill and one standard. This is how we
            grew from a single Toronto kitchen into eight restaurants across
            North America.
          </p>
        </div>
      </section>

      <JourneyScroll chapters={journeyChapters} />
    </div>
  );
}

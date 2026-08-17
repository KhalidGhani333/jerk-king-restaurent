import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { locations, getLocationById } from "@/data/locations";
import { getMenuItemById } from "@/data/menu";
import { reviews } from "@/data/reviews";
import { pad2 } from "@/lib/utils";
import { Photo } from "@/components/ui/Photo";
import { Initial } from "@/components/ui/Initial";
import { Kicker } from "@/components/ui/Kicker";
import { StarRating } from "@/components/ui/StarRating";
import { LocationHeroActions } from "@/components/locations/LocationHeroActions";
import { OrderingPlatformLinks } from "@/components/locations/OrderingPlatformLinks";
import { Button } from "@/components/ui/Button";
import {
  locationExteriorPhoto,
  locationGalleryPhotos,
  menuItemPhoto,
} from "@/lib/contentPhotos";

export function generateStaticParams() {
  return locations.map((l) => ({ id: l.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const location = getLocationById(id);
  if (!location) return {};
  return {
    title: `${location.name} - Jerk King`,
    description: `${location.name} in ${location.city}, ${location.region}. Address, hours, ordering and more.`,
  };
}

const DETAILS_FIELDS = (loc: NonNullable<ReturnType<typeof getLocationById>>) => [
  { label: "Address", value: `${loc.address}, ${loc.city}, ${loc.region} ${loc.postalCode}` },
  { label: "Phone", value: loc.phone },
  { label: "Parking", value: loc.parking },
  { label: "Transit", value: loc.transit },
];

export default async function LocationDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const location = getLocationById(id);
  if (!location) notFound();

  const popularItems = location.popularItemIds
    .map((id) => getMenuItemById(id))
    .filter(Boolean);
  const locationReviews = reviews.filter((r) =>
    r.locationCity.toLowerCase().startsWith(location.city.toLowerCase())
  );

  return (
    <div>
      <section className="relative flex min-h-[70vh] flex-col justify-end overflow-hidden bg-ink text-cream">
        <Photo
          photo={locationExteriorPhoto(location.id)}
          priority
          className="absolute inset-0 h-full w-full"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/50 to-ink/10" />
        <div className="edge relative pb-12 pt-28 sm:pb-16">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-gold">
            {pad2(location.chainIndex)} / Location
          </p>
          <h1 className="mt-4 font-display text-[clamp(2.5rem,7vw,5rem)] font-extrabold uppercase leading-[0.95] tracking-tight">
            {location.name}
          </h1>
          <p className="mt-2 font-body text-lg text-cream/70">
            {location.city}, {location.region}
          </p>
          <div className="mt-8">
            <LocationHeroActions locationId={location.id} hours={location.hours} />
          </div>
        </div>
      </section>

      <section className="edge grid gap-10 py-16 sm:py-20 lg:grid-cols-[1fr_1fr] lg:gap-16">
        <div>
          <Kicker index="01" label="Details" />
          <dl className="mt-6 flex flex-col gap-0">
            {DETAILS_FIELDS(location).map((f) => (
              <div key={f.label} className="border-t border-charcoal/10 py-4">
                <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-charcoal/45">
                  {f.label}
                </dt>
                <dd className="mt-1.5 font-body text-base">{f.value}</dd>
              </div>
            ))}
            <div className="border-t border-b border-charcoal/10 py-4">
              <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-charcoal/45">
                Hours
              </dt>
              <dd className="mt-2 flex flex-col gap-1">
                {location.hours.map((h) => (
                  <div key={h.day} className="flex justify-between font-mono text-xs">
                    <span className="text-charcoal/60">{h.day}</span>
                    <span>{h.closed ? "Closed" : `${h.open} - ${h.close}`}</span>
                  </div>
                ))}
              </dd>
            </div>
          </dl>
        </div>

        <div>
          <Kicker index="02" label="Services" />
          <div className="mt-6 flex flex-wrap gap-2">
            {location.services.map((s) => (
              <span
                key={s}
                className="rounded-[4px] border border-charcoal/15 px-3 py-1.5 font-mono text-xs uppercase tracking-[0.06em] text-charcoal/70"
              >
                {s}
              </span>
            ))}
          </div>

          <Kicker index="03" label="Order Through" className="mt-10" />
          <OrderingPlatformLinks platforms={location.orderingPlatforms} />
        </div>
      </section>

      {popularItems.length > 0 && (
        <section className="bg-cream-dim py-16 sm:py-20">
          <div className="edge">
            <Kicker index="04" label="Popular Here" />
          </div>
          <div className="edge mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {popularItems.map((item) => (
              <div key={item!.id} className="border border-charcoal/10 bg-white/40">
                <Photo
                  photo={menuItemPhoto(item!)}
                  className="aspect-[4/3] w-full"
                  sizes="(min-width: 640px) 33vw, 100vw"
                />
                <div className="p-4">
                  <p className="font-display text-lg font-extrabold uppercase tracking-tight">
                    {item!.name}
                  </p>
                  <p className="mt-1 font-mono text-sm text-charcoal/60">
                    ${item!.price.toFixed(2)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      <section className="py-16 sm:py-20">
        <div className="edge">
          <Kicker index="05" label="Interior Gallery" />
        </div>
        <div className="edge mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {location.galleryLabels.map((label, i) => (
            <div key={label}>
              <Photo
                photo={locationGalleryPhotos[i % locationGalleryPhotos.length]}
                className="aspect-[4/3] w-full"
                sizes="(min-width: 640px) 33vw, 100vw"
              />
              <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.08em] text-charcoal/45">
                {label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {locationReviews.length > 0 && (
        <section className="bg-cream-dim py-16 sm:py-20">
          <div className="edge">
            <Kicker index="06" label="Reviews" />
            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              {locationReviews.map((review) => (
                <figure
                  key={review.name}
                  className="border border-charcoal/10 bg-white/40 p-6"
                >
                  <StarRating rating={review.rating} />
                  <blockquote className="mt-4 font-display text-lg font-medium leading-snug">
                    &ldquo;{review.quote}&rdquo;
                  </blockquote>
                  <figcaption className="mt-4 flex items-center gap-3">
                    <Initial name={review.name} className="h-9 w-9 text-sm" />
                    <span className="font-mono text-xs uppercase tracking-[0.1em] text-charcoal/50">
                      {review.name} - {review.locationCity}
                    </span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="edge py-16 text-center sm:py-20">
        <Button variant="outline" href="/locations">
          ← All Locations
        </Button>
      </section>
    </div>
  );
}

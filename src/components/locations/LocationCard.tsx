"use client";

import Link from "next/link";
import { cn, isOpenNow, todaysHours, pad2 } from "@/lib/utils";
import type { Location } from "@/data/locations";
import { useOrdering } from "@/components/ordering/OrderingContext";
import { Photo } from "@/components/ui/Photo";
import { locationExteriorPhoto } from "@/lib/contentPhotos";

export function LocationCard({
  location,
  distanceKm,
  active,
  onHover,
}: {
  location: Location;
  distanceKm?: number;
  active?: boolean;
  onHover?: () => void;
}) {
  const { openOrdering } = useOrdering();
  const open = isOpenNow(location.hours);
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${location.address}, ${location.city}, ${location.region}`
  )}`;

  return (
    <article
      onMouseEnter={onHover}
      onFocus={onHover}
      className={cn(
        "group flex gap-4 border border-charcoal/10 bg-white/40 p-4 transition-colors sm:gap-5 sm:p-5",
        active && "border-green bg-green/5"
      )}
    >
      <Photo
        photo={locationExteriorPhoto(location.id)}
        zoomOnHover
        className="hidden aspect-square w-24 shrink-0 sm:block sm:w-28"
        sizes="112px"
      />

      <div className="flex-1">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-gold">
              {pad2(location.chainIndex)}
            </p>
            <Link
              href={`/locations/${location.id}`}
              className="mt-1 block font-display text-xl font-extrabold uppercase tracking-tight hover:text-green sm:text-2xl"
            >
              {location.name}
            </Link>
            <p className="mt-1 font-body text-sm text-charcoal/60">
              {location.address}, {location.city}, {location.region}
            </p>
          </div>
          <div className="flex shrink-0 flex-col items-end gap-1">
            <span
              className={cn(
                "font-mono text-[10px] uppercase tracking-[0.1em]",
                open ? "text-green" : "text-charcoal/40"
              )}
            >
              {open ? "● Open" : "● Closed"}
            </span>
            {typeof distanceKm === "number" && (
              <span className="font-mono text-xs text-charcoal/50">
                {distanceKm.toFixed(1)} km
              </span>
            )}
          </div>
        </div>

        <p className="mt-3 font-mono text-xs text-charcoal/50">
          Today - {todaysHours(location.hours)}
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          <button
            onClick={() => openOrdering(location.id)}
            className="rounded-[4px] bg-ember px-4 py-2.5 font-mono text-xs uppercase tracking-[0.08em] text-cream transition hover:bg-ember-dark"
          >
            Order
          </button>
          <a
            href={mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-[4px] border border-charcoal/20 px-4 py-2.5 font-mono text-xs uppercase tracking-[0.08em] transition hover:border-charcoal"
          >
            Directions
          </a>
          <a
            href={`tel:${location.phone.replace(/[^\d+]/g, "")}`}
            className="rounded-[4px] border border-charcoal/20 px-4 py-2.5 font-mono text-xs uppercase tracking-[0.08em] transition hover:border-charcoal"
          >
            Call
          </a>
        </div>
      </div>
    </article>
  );
}

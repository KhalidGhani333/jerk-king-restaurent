"use client";

import { Photo } from "@/components/ui/Photo";
import { SpiceLevel } from "@/components/ui/SpiceLevel";
import { Reveal } from "@/components/ui/Reveal";
import { menuItemPhoto } from "@/lib/contentPhotos";
import { useOrdering } from "@/components/ordering/OrderingContext";
import type { MenuItem } from "@/data/menu";

export function MenuSpotlight({
  item,
  locationId,
}: {
  item: MenuItem;
  locationId: string;
}) {
  const { openOrdering } = useOrdering();

  return (
    <Reveal>
      <div className="relative grid grid-cols-1 overflow-hidden border border-charcoal/10 sm:grid-cols-2">
        <Photo
          photo={menuItemPhoto(item)}
          zoomOnHover
          className="group aspect-[4/3] w-full sm:aspect-auto"
          sizes="(min-width: 640px) 50vw, 100vw"
        />
        <div className="flex flex-col justify-center bg-charcoal p-8 text-cream sm:p-10 lg:p-12">
          <span className="font-mono text-xs uppercase tracking-[0.16em] text-gold">
            Today&rsquo;s Signature
          </span>
          <h3 className="mt-3 font-display text-4xl font-extrabold uppercase leading-[0.9] tracking-tight sm:text-5xl">
            {item.name}
          </h3>
          <p className="mt-4 max-w-sm font-body text-sm leading-relaxed text-cream/65 sm:text-base">
            {item.description}
          </p>
          <div className="mt-6 flex items-center gap-5">
            <span className="font-mono text-xl text-gold">${item.price.toFixed(2)}</span>
            <SpiceLevel level={item.spiceLevel} className="[&_span]:text-cream/55" />
          </div>
          <button
            onClick={() => openOrdering(locationId)}
            className="mt-8 w-fit rounded-[4px] bg-ember px-7 py-3.5 font-mono text-xs uppercase tracking-[0.1em] text-cream transition hover:bg-ember-dark"
          >
            Order This →
          </button>
        </div>
      </div>
    </Reveal>
  );
}

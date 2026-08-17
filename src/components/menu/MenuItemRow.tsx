"use client";

import { cn } from "@/lib/utils";
import { Photo } from "@/components/ui/Photo";
import { SpiceLevel } from "@/components/ui/SpiceLevel";
import { useOrdering } from "@/components/ordering/OrderingContext";
import { menuItemPhoto } from "@/lib/contentPhotos";
import type { MenuItem } from "@/data/menu";

export function MenuItemRow({
  item,
  locationId,
}: {
  item: MenuItem;
  locationId: string;
}) {
  const { openOrdering } = useOrdering();

  return (
    <article
      className={cn(
        "flex gap-4 border-t border-charcoal/10 py-5 first:border-t-0 sm:gap-6 sm:py-6",
        !item.available && "opacity-50"
      )}
    >
      <Photo
        photo={menuItemPhoto(item)}
        zoomOnHover
        className="group aspect-square w-24 shrink-0 sm:w-32"
        sizes="128px"
      />
      <div className="flex flex-1 flex-col">
        <div className="flex items-end gap-3">
          <h3 className="shrink-0 font-display text-lg font-extrabold uppercase tracking-tight sm:text-xl">
            {item.name}
          </h3>
          <span
            aria-hidden
            className="mb-1.5 h-0 flex-1 border-b border-dotted border-charcoal/25"
          />
          <span className="shrink-0 font-mono text-sm text-charcoal/70 sm:text-base">
            ${item.price.toFixed(2)}
          </span>
        </div>
        <p className="mt-1.5 max-w-md font-body text-sm text-charcoal/60">
          {item.description}
        </p>
        <div className="mt-3 flex flex-wrap items-center gap-3">
          <SpiceLevel level={item.spiceLevel} />
          {item.dietary.map((tag) => (
            <span
              key={tag}
              className="rounded-[4px] border border-green/30 bg-green/5 px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.06em] text-green-dark"
            >
              {tag}
            </span>
          ))}
        </div>
        <div className="mt-3">
          {item.available ? (
            <button
              onClick={() => openOrdering(locationId)}
              className="font-mono text-xs uppercase tracking-[0.1em] text-ember transition hover:text-ember-dark"
            >
              Order →
            </button>
          ) : (
            <span className="font-mono text-xs uppercase tracking-[0.1em] text-charcoal/40">
              Sold Out
            </span>
          )}
        </div>
      </div>
    </article>
  );
}

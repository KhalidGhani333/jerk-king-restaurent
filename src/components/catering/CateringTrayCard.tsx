"use client";

import { Photo } from "@/components/ui/Photo";
import { menuItemPhoto } from "@/lib/contentPhotos";
import { useOrdering } from "@/components/ordering/OrderingContext";
import type { MenuItem } from "@/data/menu";

export function CateringTrayCard({ item }: { item: MenuItem }) {
  const { openOrdering } = useOrdering();

  return (
    <article className="group border border-charcoal/10 bg-white/40">
      <Photo
        photo={menuItemPhoto(item)}
        zoomOnHover
        className="aspect-[4/3] w-full"
        sizes="(min-width: 640px) 33vw, 100vw"
      />
      <div className="p-5">
        <h3 className="font-display text-lg font-extrabold uppercase tracking-tight">
          {item.name}
        </h3>
        <p className="mt-1.5 font-body text-sm text-charcoal/60">{item.description}</p>
        <div className="mt-4 flex items-center justify-between">
          <span className="font-mono text-base text-charcoal/80">
            ${item.price.toFixed(2)}
          </span>
          <button
            onClick={() => openOrdering()}
            className="font-mono text-xs uppercase tracking-[0.1em] text-ember transition hover:text-ember-dark"
          >
            Order →
          </button>
        </div>
      </div>
    </article>
  );
}

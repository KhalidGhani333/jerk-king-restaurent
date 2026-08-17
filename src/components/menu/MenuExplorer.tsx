"use client";

import { useState } from "react";
import { locations, getLocationById } from "@/data/locations";
import { menuCategories, itemsByCategory, menuItems } from "@/data/menu";
import { cn, pad2 } from "@/lib/utils";
import { Kicker } from "@/components/ui/Kicker";
import { Reveal } from "@/components/ui/Reveal";
import { Photo } from "@/components/ui/Photo";
import { MenuItemRow } from "@/components/menu/MenuItemRow";
import { MenuSpotlight } from "@/components/menu/MenuSpotlight";
import { locationExteriorPhoto } from "@/lib/contentPhotos";
import { photos } from "@/lib/images";
import { useScrollSpy } from "@/lib/useScrollSpy";

const spotlightItem = menuItems.find((i) => i.id === "jerk-chicken-half")!;

function LocationGate({ onSelect }: { onSelect: (id: string) => void }) {
  return (
    <div>
      <section className="relative flex min-h-[52vh] flex-col justify-end overflow-hidden bg-ink text-cream sm:min-h-[60vh]">
        <Photo
          photo={photos.menuGateHero}
          priority
          overlay="full"
          className="absolute inset-0 h-full w-full"
          sizes="100vw"
        />
        <div className="edge relative pb-12 pt-28 sm:pb-16">
          <Kicker index="22" label="Menu" light />
          <h1 className="mt-5 max-w-2xl font-display text-[clamp(2.5rem,7vw,5rem)] font-extrabold uppercase leading-[0.92] tracking-tight text-balance">
            What&rsquo;s on the grill today?
          </h1>
          <p className="mt-5 max-w-md font-body text-base leading-relaxed text-cream/70">
            Menus, prices and availability may vary by location. Choose your
            nearest Jerk King to see what&rsquo;s ready.
          </p>
        </div>
      </section>

      <div className="edge py-14 sm:py-20">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {locations.map((loc, i) => (
            <Reveal key={loc.id} delay={i * 0.04}>
              <button
                onClick={() => onSelect(loc.id)}
                className="group flex w-full items-center gap-4 border border-charcoal/15 bg-white/40 p-4 text-left transition hover:border-green hover:bg-green/5"
              >
                <Photo
                  photo={locationExteriorPhoto(loc.id)}
                  zoomOnHover
                  className="group aspect-square w-16 shrink-0"
                  sizes="64px"
                />
                <span className="flex-1">
                  <span className="block font-mono text-[10px] uppercase tracking-[0.1em] text-gold">
                    {pad2(loc.chainIndex)}
                  </span>
                  <span className="mt-1 block font-display text-lg font-extrabold uppercase tracking-tight">
                    {loc.name}
                  </span>
                  <span className="block font-body text-sm text-charcoal/50">
                    {loc.city}, {loc.region}
                  </span>
                </span>
                <span
                  aria-hidden
                  className="font-mono text-sm text-charcoal/30 transition group-hover:translate-x-1 group-hover:text-green"
                >
                  →
                </span>
              </button>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}

function MenuContent({
  locationId,
  onChangeLocation,
}: {
  locationId: string;
  onChangeLocation: () => void;
}) {
  const location = getLocationById(locationId)!;
  const categoryIds = menuCategories.map((c) => c.id);
  const activeId = useScrollSpy(categoryIds);

  return (
    <div>
      <div className="edge flex flex-col gap-4 border-b border-charcoal/10 pb-10 pt-24 sm:flex-row sm:items-end sm:justify-between sm:pb-14 sm:pt-28">
        <div>
          <Kicker index="22" label="Menu" />
          <h1 className="mt-4 font-display text-4xl font-extrabold uppercase leading-[0.95] tracking-tight sm:text-5xl">
            {location.name}
          </h1>
          <p className="mt-2 font-mono text-xs uppercase tracking-[0.1em] text-charcoal/50">
            {location.city}, {location.region} - Prices &amp; availability for this location
          </p>
        </div>
        <button
          onClick={onChangeLocation}
          className="whitespace-nowrap border border-charcoal/20 px-4 py-2.5 font-mono text-xs uppercase tracking-[0.08em] transition hover:border-charcoal"
        >
          Change Location
        </button>
      </div>

      <div className="edge py-10 sm:py-14">
        <MenuSpotlight item={spotlightItem} locationId={location.id} />
      </div>

      <div className="scroll-strip sticky top-16 z-30 overflow-x-auto border-y border-charcoal/10 bg-cream/95 backdrop-blur-md sm:top-20">
        <div className="edge flex w-max gap-2 py-3">
          {menuCategories.map((cat) => (
            <a
              key={cat.id}
              href={`#${cat.id}`}
              className={cn(
                "whitespace-nowrap rounded-[4px] border px-3.5 py-2 font-mono text-xs uppercase tracking-[0.06em] transition",
                activeId === cat.id
                  ? "border-charcoal bg-charcoal text-cream"
                  : "border-charcoal/15 hover:border-charcoal"
              )}
            >
              {cat.label}
            </a>
          ))}
        </div>
      </div>

      <div className="edge py-10 sm:py-14">
        {menuCategories.map((cat) => {
          const items = itemsByCategory(cat.id);
          if (items.length === 0) return null;
          return (
            <section key={cat.id} id={cat.id} className="scroll-mt-32 pb-14 sm:pb-16">
              <Reveal>
                <h2 className="font-display text-2xl font-extrabold uppercase tracking-tight sm:text-3xl">
                  {cat.label}
                </h2>
                <p className="mt-1.5 font-body text-sm text-charcoal/55">
                  {cat.description}
                </p>
              </Reveal>
              <div className="mt-2">
                {items.map((item, i) => (
                  <Reveal key={item.id} delay={Math.min(i, 4) * 0.04} y={12}>
                    <MenuItemRow item={item} locationId={location.id} />
                  </Reveal>
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}

export function MenuExplorer() {
  const [locationId, setLocationId] = useState<string | null>(null);

  if (!locationId) {
    return <LocationGate onSelect={setLocationId} />;
  }

  return <MenuContent locationId={locationId} onChangeLocation={() => setLocationId(null)} />;
}

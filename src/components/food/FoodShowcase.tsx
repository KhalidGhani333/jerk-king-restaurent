"use client";

import { cn } from "@/lib/utils";
import { Photo } from "@/components/ui/Photo";
import { SpiceLevel } from "@/components/ui/SpiceLevel";
import { Kicker } from "@/components/ui/Kicker";
import { Reveal } from "@/components/ui/Reveal";
import { useOrdering } from "@/components/ordering/OrderingContext";
import { photos } from "@/lib/images";
import type { SpiceLevel as SpiceLevelType } from "@/data/menu";

const DISHES = [
  {
    id: "jerk-chicken-full",
    name: "Jerk Chicken",
    description:
      "Slow-charred over an open flame with our signature pimento-scotch bonnet marinade, rested and hand-chopped to order.",
    spiceLevel: 2 as SpiceLevelType,
    dominant: true,
    photo: photos.grillingInProgress,
  },
  {
    id: "oxtail",
    name: "Oxtail",
    description: "Fall-off-the-bone, braised low in a rich butter-bean gravy.",
    spiceLevel: 1 as SpiceLevelType,
    photo: photos.stewBowl,
  },
  {
    id: "curry-goat",
    name: "Curry Goat",
    description: "Bone-in goat simmered in island curry until deeply tender.",
    spiceLevel: 2 as SpiceLevelType,
    photo: photos.platedDish,
  },
  {
    id: "roti-chicken",
    name: "Caribbean Roti",
    description: "Curried filling hand-folded into fresh roti skin, daily.",
    spiceLevel: 2 as SpiceLevelType,
    photo: photos.flatbread,
  },
];

function DishCard({
  dish,
  className,
}: {
  dish: (typeof DISHES)[number];
  className?: string;
}) {
  const { openOrdering } = useOrdering();

  return (
    <article
      data-cursor="Explore"
      className={cn(
        "group relative flex flex-col justify-end overflow-hidden focus-within:outline-none",
        dish.dominant ? "min-h-[420px] sm:min-h-[480px]" : "min-h-[300px]",
        className
      )}
    >
      <Photo
        photo={dish.photo}
        zoomOnHover
        overlay="full"
        className="absolute inset-0 h-full w-full"
        sizes={dish.dominant ? "(min-width: 1024px) 50vw, 90vw" : "(min-width: 1024px) 25vw, 90vw"}
      />

      <div className="relative flex flex-col gap-2 p-5 sm:p-7">
        <h3
          className={cn(
            "font-display font-extrabold uppercase leading-[0.92] tracking-tight text-cream transition-transform duration-300 group-hover:-translate-y-1 group-focus-within:-translate-y-1",
            dish.dominant
              ? "text-[clamp(2.25rem,5vw,3.75rem)]"
              : "text-3xl sm:text-4xl"
          )}
        >
          {dish.name}
        </h3>

        <div className="grid grid-rows-[0fr] opacity-0 transition-all duration-300 group-hover:grid-rows-[1fr] group-hover:opacity-100 group-focus-within:grid-rows-[1fr] group-focus-within:opacity-100">
          <div className="overflow-hidden">
            <p
              className={cn(
                "font-body text-cream/75",
                dish.dominant ? "max-w-sm text-sm sm:text-base" : "max-w-[26ch] text-sm"
              )}
            >
              {dish.description}
            </p>
            <div className="mt-3 flex items-center justify-between gap-4">
              <SpiceLevel level={dish.spiceLevel} className="[&_span]:text-cream/60" />
              <button
                onClick={() => openOrdering()}
                className="font-mono text-xs uppercase tracking-[0.1em] text-gold transition hover:text-cream"
              >
                Order →
              </button>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

export function FoodShowcase() {
  const [dominant, oxtail, curryGoat, roti] = DISHES;

  return (
    <section className="bg-cream py-20 sm:py-28">
      <div className="edge">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <Kicker index="03" label="The Menu" />
            <h2 className="mt-4 max-w-lg font-display text-4xl font-extrabold uppercase leading-[0.95] tracking-tight sm:text-5xl lg:text-6xl">
              Built on fire, made to order
            </h2>
          </div>
          <p className="max-w-xs font-body text-sm leading-relaxed text-charcoal/60">
            Four dishes that define Jerk King - the same recipes and the same
            grill at every one of our eight restaurants.
          </p>
        </div>
      </div>

      {/* Mobile: user-controlled horizontal scroll, no auto-carousel */}
      <div className="scroll-strip mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 lg:hidden">
        {DISHES.map((dish) => (
          <DishCard key={dish.id} dish={dish} className="w-[82vw] shrink-0 snap-center" />
        ))}
      </div>

      {/* Desktop: asymmetric composition, one dominant tile */}
      <div className="edge mt-16 hidden lg:block">
        <div className="grid grid-cols-4 grid-rows-2 gap-5">
          <Reveal className="col-span-2 row-span-2">
            <DishCard dish={dominant} />
          </Reveal>
          <Reveal delay={0.08} className="col-span-1 row-span-1">
            <DishCard dish={curryGoat} />
          </Reveal>
          <Reveal delay={0.16} className="col-span-1 row-span-1">
            <DishCard dish={roti} />
          </Reveal>
          <Reveal delay={0.12} className="col-span-2 row-span-1">
            <DishCard dish={oxtail} />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

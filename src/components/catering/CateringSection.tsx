"use client";

import { useState } from "react";
import { Photo } from "@/components/ui/Photo";
import { Kicker } from "@/components/ui/Kicker";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";
import { photos } from "@/lib/images";

const OCCASIONS = [
  { label: "Office", x: "12%", y: "22%" },
  { label: "Family", x: "62%", y: "16%" },
  { label: "Birthday", x: "20%", y: "70%" },
  { label: "Wedding", x: "68%", y: "62%" },
  { label: "Community", x: "42%", y: "42%" },
];

export function CateringSection() {
  const [active, setActive] = useState<string | null>(null);

  return (
    <section className="bg-cream-dim py-20 sm:py-28">
      <div className="edge">
        <Kicker index="07" label="Catering" />
        <div className="mt-4 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <h2 className="max-w-lg font-display text-4xl font-extrabold uppercase leading-[0.95] tracking-tight sm:text-5xl lg:text-6xl">
            Feed the whole table
          </h2>
          <p className="max-w-sm font-body text-sm leading-relaxed text-charcoal/60">
            From office lunches to full-scale events, Jerk King catering
            brings the same charcoal-grilled standard to every tray.
          </p>
        </div>
      </div>

      <Reveal delay={0.1} className="edge mt-10 sm:mt-14">
        <div className="relative aspect-[4/5] w-full overflow-hidden sm:aspect-[16/9]">
          <Photo
            photo={photos.cateringBuffet}
            overlay="full"
            className={cn(
              "h-full w-full transition-transform duration-700 ease-out",
              active && "scale-[1.08]"
            )}
            sizes="100vw"
          />
          {OCCASIONS.map((o) => (
            <button
              key={o.label}
              onMouseEnter={() => setActive(o.label)}
              onMouseLeave={() => setActive(null)}
              onFocus={() => setActive(o.label)}
              onBlur={() => setActive(null)}
              style={{ left: o.x, top: o.y }}
              className={cn(
                "absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-[4px] border px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.08em] transition-colors sm:px-4 sm:py-2.5 sm:text-xs",
                active === o.label
                  ? "border-cream bg-cream text-charcoal"
                  : "border-cream/40 bg-ink/30 text-cream backdrop-blur-sm hover:border-cream"
              )}
            >
              {o.label}
            </button>
          ))}
        </div>
      </Reveal>

      <div className="edge mt-8 flex justify-center sm:mt-10">
        <Button variant="dark" size="lg" href="/catering">
          Request Catering
        </Button>
      </div>
    </section>
  );
}

"use client";

import { motion, useReducedMotion } from "framer-motion";
import { locations, chainStats } from "@/data/locations";
import { Reveal } from "@/components/ui/Reveal";
import { Kicker } from "@/components/ui/Kicker";
import { CountUpNumber } from "@/components/ui/CountUpNumber";

function normalize(coords: { lat: number; lng: number }[]) {
  const lats = coords.map((c) => c.lat);
  const lngs = coords.map((c) => c.lng);
  return {
    minLat: Math.min(...lats),
    maxLat: Math.max(...lats),
    minLng: Math.min(...lngs),
    maxLng: Math.max(...lngs),
  };
}

const STATS = [
  { value: chainStats.total, label: "Restaurants" },
  { value: chainStats.canada, label: "Canada" },
  { value: chainStats.usa, label: "USA" },
];

export function ChainProof() {
  const reduceMotion = useReducedMotion();
  const bounds = normalize(locations.map((l) => l.coords));
  const pad = 12;

  const points = locations.map((l) => {
    const nx =
      bounds.maxLng === bounds.minLng
        ? 50
        : ((l.coords.lng - bounds.minLng) / (bounds.maxLng - bounds.minLng)) * 100;
    const ny =
      bounds.maxLat === bounds.minLat
        ? 50
        : 100 -
          ((l.coords.lat - bounds.minLat) / (bounds.maxLat - bounds.minLat)) * 100;
    return {
      ...l,
      x: pad + (nx * (100 - pad * 2)) / 100,
      y: pad + (ny * (100 - pad * 2)) / 100,
    };
  });

  const hubX = points.reduce((s, p) => s + p.x, 0) / points.length;
  const hubY = points.reduce((s, p) => s + p.y, 0) / points.length;

  return (
    <section className="relative overflow-hidden bg-charcoal text-cream">
      <span
        aria-hidden
        className="pointer-events-none absolute -left-10 top-1/2 -translate-y-1/2 font-display text-[28vw] font-extrabold uppercase leading-none text-cream/[0.03]"
      >
        08
      </span>

      <div className="edge relative grid gap-12 py-20 sm:py-28 lg:grid-cols-[1fr_1fr] lg:items-center lg:gap-16">
        <div>
          <Kicker index="02" label="The Chain" light />
          <div className="mt-8 flex flex-col gap-6 sm:gap-8">
            {STATS.map((stat, i) => (
              <Reveal key={stat.label} delay={i * 0.08}>
                <div className="flex items-baseline gap-5 border-b border-cream/10 pb-6 last:border-b-0">
                  <CountUpNumber
                    value={stat.value}
                    delay={0.15 + i * 0.12}
                    className="font-display text-[clamp(3.5rem,10vw,7rem)] font-extrabold leading-none text-cream"
                  />
                  <span className="font-mono text-sm uppercase tracking-[0.16em] text-cream/50 sm:text-base">
                    {stat.label}
                  </span>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.3}>
            <p className="mt-8 max-w-md font-body text-sm leading-relaxed text-cream/55 sm:text-base">
              Eight restaurants, one standard. Every Jerk King runs the same
              charcoal grill, the same recipes and the same commitment to
              authentic Caribbean flavour - from Toronto to Miami.
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.15}>
          <div className="relative aspect-[4/5] w-full max-w-md justify-self-center border border-cream/10 bg-ink/40 sm:aspect-[5/4] lg:justify-self-end">
            <svg
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              className="absolute inset-0 h-full w-full"
              aria-hidden
            >
              {points.map((p, i) => (
                <motion.line
                  key={p.id}
                  x1={hubX}
                  y1={hubY}
                  x2={p.x}
                  y2={p.y}
                  stroke="currentColor"
                  strokeWidth={0.15}
                  className="text-cream/25"
                  initial={{ pathLength: reduceMotion ? 1 : 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.4 + i * 0.08, ease: "easeOut" }}
                />
              ))}
            </svg>
            <motion.span
              aria-hidden
              className="absolute h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold"
              style={{ left: `${hubX}%`, top: `${hubY}%` }}
              initial={{ scale: reduceMotion ? 1 : 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.3 }}
            />
            {points.map((p, i) => (
              <motion.div
                key={p.id}
                className="group absolute -translate-x-1/2 -translate-y-1/2"
                style={{ left: `${p.x}%`, top: `${p.y}%` }}
                initial={{ scale: reduceMotion ? 1 : 0, opacity: reduceMotion ? 1 : 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.5 + i * 0.08, ease: [0.16, 1, 0.3, 1] }}
              >
                <span className="block h-2.5 w-2.5 rounded-full bg-green ring-4 ring-green/20 transition-transform group-hover:scale-125" />
                <span className="pointer-events-none absolute left-1/2 top-full mt-2 -translate-x-1/2 whitespace-nowrap rounded-[4px] bg-ink px-2 py-1 font-mono text-[9px] uppercase tracking-[0.08em] text-cream opacity-0 transition-opacity group-hover:opacity-100">
                  {p.city}, {p.region}
                </span>
              </motion.div>
            ))}
            <span className="absolute left-3 top-3 font-mono text-[10px] uppercase tracking-[0.14em] text-cream/40">
              North America
            </span>
            <span className="absolute bottom-3 right-3 font-mono text-[10px] uppercase tracking-[0.14em] text-cream/40">
              08 / 08
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

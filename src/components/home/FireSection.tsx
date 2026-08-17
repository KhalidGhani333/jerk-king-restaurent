"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Photo } from "@/components/ui/Photo";
import { Kicker } from "@/components/ui/Kicker";
import { QuickOrderPanel } from "@/components/home/QuickOrderPanel";
import { photos } from "@/lib/images";

const STAGES = [
  { photo: photos.charcoalFire, label: "Raw" },
  { photo: photos.grillingInProgress, label: "Char" },
  { photo: photos.heroSkewers, label: "Finished" },
];

export function FireSection() {
  const reduceMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const opacityStage0 = useTransform(scrollYProgress, [0, 0.3, 0.36], [1, 1, 0]);
  const opacityStage1 = useTransform(
    scrollYProgress,
    [0.3, 0.36, 0.64, 0.7],
    [0, 1, 1, 0]
  );
  const opacityStage2 = useTransform(scrollYProgress, [0.64, 0.7], [0, 1]);
  const stageOpacities = [opacityStage0, opacityStage1, opacityStage2];

  const labelOpacity0 = useTransform(scrollYProgress, [0, 0.26, 0.3], [1, 1, 0]);
  const labelOpacity1 = useTransform(scrollYProgress, [0.3, 0.36, 0.6, 0.64], [0, 1, 1, 0]);
  const labelOpacity2 = useTransform(scrollYProgress, [0.64, 0.68], [0, 1]);
  const labelOpacities = [labelOpacity0, labelOpacity1, labelOpacity2];

  if (reduceMotion) {
    return (
      <section className="relative flex min-h-[100svh] flex-col justify-center bg-ink text-cream">
        <Photo
          photo={photos.heroSkewers}
          overlay="full"
          className="absolute inset-0 h-full w-full"
          sizes="100vw"
        />
        <FireContent />
      </section>
    );
  }

  return (
    <div ref={containerRef} className="relative bg-ink" style={{ height: "150vh" }}>
      <section className="sticky top-0 flex h-[100svh] flex-col justify-center overflow-hidden text-cream">
        {STAGES.map((stage, i) => (
          <motion.div
            key={stage.label}
            className="absolute inset-0"
            style={{ opacity: stageOpacities[i] }}
          >
            <Photo
              photo={stage.photo}
              overlay="full"
              className="h-full w-full"
              priority={i === 0}
              sizes="100vw"
            />
          </motion.div>
        ))}

        <div className="pointer-events-none absolute left-5 top-24 z-10 flex gap-2 sm:left-10 sm:top-28">
          {STAGES.map((stage, i) => (
            <motion.span
              key={stage.label}
              style={{ opacity: labelOpacities[i] }}
              className="font-mono text-[10px] uppercase tracking-[0.14em] text-gold"
            >
              {stage.label}
              {i < STAGES.length - 1 && <span className="ml-2 text-cream/30">→</span>}
            </motion.span>
          ))}
        </div>

        <FireContent />
      </section>
    </div>
  );
}

function FireContent() {
  return (
    <div className="edge relative z-10 flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
      <div className="max-w-lg">
        <Kicker index="04" label="The Grill" light />
        <h2 className="mt-5 font-display text-[clamp(2.5rem,7vw,5.5rem)] font-extrabold uppercase leading-[0.92] tracking-tight text-balance">
          Fire is our first ingredient
        </h2>
        <p className="mt-6 max-w-md font-body text-base leading-relaxed text-cream/60 sm:text-lg">
          Every Jerk King runs the same charcoal line, tended by hand through
          every service. It&rsquo;s slower than gas &mdash; that&rsquo;s the
          point.
        </p>
      </div>

      <div className="w-full max-w-sm">
        <QuickOrderPanel />
      </div>
    </div>
  );
}

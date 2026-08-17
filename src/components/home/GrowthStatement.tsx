"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";
import { Kicker } from "@/components/ui/Kicker";
import { photos } from "@/lib/images";

export function GrowthStatement() {
  const reduceMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const y1 = useTransform(scrollYProgress, [0, 1], reduceMotion ? [0, 0] : [-30, 30]);
  const y2 = useTransform(scrollYProgress, [0, 1], reduceMotion ? [0, 0] : [40, -40]);
  const y3 = useTransform(scrollYProgress, [0, 1], reduceMotion ? [0, 0] : [-20, 20]);

  return (
    <section className="overflow-hidden bg-cream py-24 sm:py-32">
      <div className="edge">
        <Kicker index="05" label="Where We Come From" />
      </div>

      <div ref={containerRef} className="edge relative mt-12 sm:mt-16">
        <h2 className="relative z-10 font-display font-extrabold uppercase leading-[0.9] tracking-tight">
          <Reveal as="span" className="block text-[clamp(2.25rem,7vw,5rem)]">
            Born in Toronto.
          </Reveal>
          <Reveal as="span" delay={0.1} className="block text-right text-[clamp(2.25rem,7vw,5rem)]">
            Growing across North America.
          </Reveal>
          <Reveal
            as="span"
            delay={0.2}
            className="block text-[clamp(2.25rem,7vw,5rem)] text-ember"
          >
            Rooted in Caribbean flavour.
          </Reveal>
        </h2>

        {/* Desktop: images overlap the typography */}
        <motion.div
          style={{ y: y1 }}
          className="pointer-events-none absolute -top-10 right-0 hidden w-[34%] shadow-[0_30px_60px_-20px_rgba(10,8,7,0.4)] sm:block"
        >
          <Photo photo={photos.storefrontNight} className="aspect-[4/3] w-full border-4 border-cream" sizes="34vw" />
        </motion.div>
        <motion.div
          style={{ y: y2 }}
          className="pointer-events-none absolute left-0 top-[42%] hidden w-[26%] shadow-[0_30px_60px_-20px_rgba(10,8,7,0.4)] sm:block"
        >
          <Photo photo={photos.crowdCelebration} className="aspect-[3/4] w-full border-4 border-cream" sizes="26vw" />
        </motion.div>
        <motion.div
          style={{ y: y3 }}
          className="pointer-events-none absolute -bottom-16 right-[6%] hidden w-[30%] shadow-[0_30px_60px_-20px_rgba(10,8,7,0.4)] sm:block"
        >
          <Photo photo={photos.charcoalFire} className="aspect-[4/3] w-full border-4 border-cream" sizes="30vw" />
        </motion.div>

        <div className="mt-24 h-4 sm:h-32" />

        {/* Mobile: dedicated simpler stacked composition */}
        <div className="mt-8 grid grid-cols-3 gap-3 sm:hidden">
          <Photo photo={photos.storefrontNight} className="aspect-[3/4] w-full" sizes="33vw" />
          <Photo photo={photos.crowdCelebration} className="aspect-[3/4] w-full" sizes="33vw" />
          <Photo photo={photos.charcoalFire} className="aspect-[3/4] w-full" sizes="33vw" />
        </div>
      </div>
    </section>
  );
}

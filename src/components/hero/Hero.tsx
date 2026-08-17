"use client";

import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type Variants,
} from "framer-motion";
import { Photo } from "@/components/ui/Photo";
import { Button } from "@/components/ui/Button";
import { useOrdering } from "@/components/ordering/OrderingContext";
import { chainStats } from "@/data/locations";
import { photos } from "@/lib/images";

const HEADLINE_LINES = ["Authentic", "Caribbean", "Flavour"];

export function Hero() {
  const reduceMotion = useReducedMotion();
  const { openOrdering } = useOrdering();
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], reduceMotion ? [0, 0] : [0, 140]);
  const contentY = useTransform(scrollYProgress, [0, 1], reduceMotion ? [0, 0] : [0, -60]);

  const container: Variants = {
    hidden: {},
    show: {
      transition: { staggerChildren: reduceMotion ? 0 : 0.35, delayChildren: 0.2 },
    },
  };
  const lineVariant: Variants = {
    hidden: { opacity: 0, y: reduceMotion ? 0 : 34 },
    show: { opacity: 1, y: 0, transition: { duration: 0.75, ease: [0.16, 1, 0.3, 1] } },
  };
  const fadeVariant: Variants = {
    hidden: { opacity: 0, y: reduceMotion ? 0 : 14 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
  };
  const imageReveal: Variants = {
    hidden: { opacity: 0, clipPath: "inset(0 0 100% 0)" },
    show: {
      opacity: 1,
      clipPath: "inset(0 0 0% 0)",
      transition: { duration: 1.1, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-[100svh] flex-col overflow-hidden bg-ink text-cream lg:flex-row"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-1/2 z-0 hidden -translate-y-1/2 select-none overflow-hidden lg:block"
      >
        <span
          className="block whitespace-nowrap text-center font-display font-extrabold uppercase leading-none text-transparent"
          style={{
            fontSize: "clamp(6rem, 16vw, 15rem)",
            WebkitTextStroke: "4px rgba(255, 255, 255, 0.06)",
          }}
        >
          Jerk King
        </span>
      </div>

      <motion.div
        className="edge relative z-10 flex flex-1 flex-col justify-between pt-24 pb-8 lg:w-[46%] lg:flex-none lg:pt-32 lg:pb-16"
        style={{ y: contentY }}
        variants={container}
        initial="hidden"
        animate="show"
      >
        <motion.p
          variants={fadeVariant}
          className="font-mono text-xs uppercase tracking-[0.2em] text-cream/70"
        >
          01 / Jerk King
        </motion.p>

        <h1 className="mt-8 font-display font-extrabold uppercase leading-[0.9] tracking-tight lg:mt-0">
          {HEADLINE_LINES.map((line) => (
            <motion.span
              key={line}
              variants={lineVariant}
              className="block text-[clamp(3rem,10vw,6rem)]"
            >
              {line}
            </motion.span>
          ))}
          <motion.span
            variants={lineVariant}
            className="mt-2 block text-[clamp(1.25rem,3vw,1.75rem)] text-gold"
          >
            Across North America
          </motion.span>
        </h1>

        <motion.p
          variants={fadeVariant}
          className="mt-8 max-w-sm font-body text-base leading-relaxed text-cream/70 lg:mt-10"
        >
          From our signature jerk chicken and rice to oxtail, curry goat and
          freshly prepared roti, find your nearest Jerk King and enjoy bold
          Caribbean flavour today.
        </motion.p>

        <motion.div
          variants={fadeVariant}
          className="mt-9 flex flex-wrap items-center gap-3 sm:gap-4"
        >
          <Button variant="ember" size="lg" onClick={() => openOrdering()}>
            Order Online
          </Button>
          <Button variant="outline" size="lg" href="/locations" className="text-cream">
            Find a Location
          </Button>
          <Button variant="ghost" size="lg" href="/menu" className="text-cream/80 hover:text-cream">
            View Menu →
          </Button>
        </motion.div>

        <motion.div
          variants={fadeVariant}
          className="mt-12 flex items-center gap-6 border-t border-cream/15 pt-6 sm:gap-10 lg:mt-16"
        >
          {[
            { value: chainStats.total, label: "Restaurants" },
            { value: chainStats.canada, label: "Canada" },
            { value: chainStats.usa, label: "USA" },
          ].map((stat) => (
            <div key={stat.label} className="flex items-baseline gap-2">
              <span className="font-mono text-xl font-medium text-gold sm:text-2xl">
                {String(stat.value).padStart(2, "0")}
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-cream/50 sm:text-xs">
                {stat.label}
              </span>
            </div>
          ))}
        </motion.div>
      </motion.div>

      <motion.div
        className="relative z-10 h-[46vh] w-full overflow-hidden lg:h-auto lg:w-[54%] lg:flex-none"
        variants={imageReveal}
        initial="hidden"
        animate="show"
      >
        <motion.div className="absolute inset-0" style={{ y: imageY }}>
          <Photo
            photo={photos.heroSkewers}
            priority
            overlay="full"
            className="h-[calc(100%+140px)] w-full"
            sizes="(min-width: 1024px) 54vw, 100vw"
          />
        </motion.div>
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-ink to-transparent lg:hidden" />
      </motion.div>

      <div className="edge pointer-events-none absolute inset-x-0 bottom-6 z-10 hidden justify-end lg:flex">
        <motion.span
          variants={fadeVariant}
          initial="hidden"
          animate="show"
          className="font-mono text-[10px] uppercase tracking-[0.14em] text-cream/40"
        >
          Scroll to explore ↓
        </motion.span>
      </div>
    </section>
  );
}

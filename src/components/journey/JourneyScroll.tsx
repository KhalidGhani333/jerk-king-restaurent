"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useInView } from "framer-motion";
import { Photo } from "@/components/ui/Photo";
import { LocationMap } from "@/components/locations/LocationMap";
import { journeyChapterPhoto } from "@/lib/contentPhotos";
import { locations } from "@/data/locations";
import type { JourneyChapter } from "@/data/journey";

function chapterFootprint(chapter: JourneyChapter) {
  if (chapter.title.includes("Expansion")) {
    return locations.filter((l) => l.country === "CA");
  }
  if (chapter.title.includes("Entering") || chapter.title.includes("Today")) {
    return locations;
  }
  return null;
}

function ChapterVisual({ chapter, index }: { chapter: JourneyChapter; index: number }) {
  const footprint = chapterFootprint(chapter);
  if (footprint) {
    return (
      <LocationMap locations={footprint} className="aspect-[4/3] w-2/3 max-w-[220px] sm:max-w-xs lg:hidden" />
    );
  }
  return (
    <Photo
      photo={journeyChapterPhoto(index)}
      className="mt-6 aspect-[4/3] w-2/3 max-w-[220px] sm:max-w-xs lg:hidden"
      sizes="(min-width: 640px) 320px, 220px"
    />
  );
}

function ChapterRow({
  chapter,
  index,
  onActive,
}: {
  chapter: JourneyChapter;
  index: number;
  onActive: (i: number) => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-45% 0px -45% 0px" });

  useEffect(() => {
    if (inView) onActive(index);
  }, [inView, index, onActive]);

  return (
    <div ref={ref} className="flex min-h-[70vh] flex-col justify-center border-t border-charcoal/10 py-12 lg:min-h-screen lg:py-0">
      <span className="font-mono text-sm text-gold">{chapter.index}</span>
      <span className="mt-3 font-mono text-xs uppercase tracking-[0.12em] text-charcoal/45">
        {chapter.year}
      </span>
      <h2 className="mt-2 max-w-md font-display text-3xl font-extrabold uppercase leading-[0.95] tracking-tight sm:text-4xl lg:text-5xl">
        {chapter.title}
      </h2>
      <p className="mt-4 max-w-md font-body text-sm leading-relaxed text-charcoal/60 sm:text-base">
        {chapter.copy}
      </p>

      <div className="mt-6 lg:hidden">
        <ChapterVisual chapter={chapter} index={index} />
      </div>
    </div>
  );
}

export function JourneyScroll({ chapters }: { chapters: JourneyChapter[] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeChapter = chapters[activeIndex];
  const footprint = chapterFootprint(activeChapter);

  return (
    <div className="edge grid gap-4 py-16 sm:py-20 lg:grid-cols-2 lg:gap-16 lg:py-0">
      <div>
        {chapters.map((chapter, i) => (
          <ChapterRow key={chapter.index} chapter={chapter} index={i} onActive={setActiveIndex} />
        ))}
      </div>

      <div className="relative hidden lg:block">
        <div className="sticky top-0 flex h-screen items-center">
          <div className="relative aspect-[4/5] w-full overflow-hidden">
            <AnimatePresence mode="sync">
              <motion.div
                key={activeIndex}
                className="absolute inset-0"
                initial={{ opacity: 0, scale: 1.04 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              >
                {footprint ? (
                  <LocationMap locations={footprint} className="h-full w-full" />
                ) : (
                  <Photo
                    photo={journeyChapterPhoto(activeIndex)}
                    overlay="bottom"
                    className="h-full w-full"
                    sizes="45vw"
                  />
                )}
              </motion.div>
            </AnimatePresence>
            <span
              className={`pointer-events-none absolute bottom-4 right-4 font-mono text-xs uppercase tracking-[0.1em] ${
                footprint ? "text-charcoal/50" : "text-cream"
              }`}
            >
              {chapters[activeIndex].index} / {String(chapters.length).padStart(2, "0")}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

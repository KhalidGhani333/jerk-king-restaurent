import Link from "next/link";
import { journeyChapters } from "@/data/journey";
import { Kicker } from "@/components/ui/Kicker";
import { Reveal } from "@/components/ui/Reveal";
import { chainStats } from "@/data/locations";

const MILESTONE_INDEXES = [1, 3, 4, 5];

export function GrowthTimeline() {
  const milestones = MILESTONE_INDEXES.map((i) => journeyChapters[i]);

  return (
    <section className="bg-cream-dim py-20 sm:py-28">
      <div className="edge flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
        <div>
          <Kicker index="02.5" label="Growth Journey" />
          <h2 className="mt-4 max-w-xl font-display text-4xl font-extrabold uppercase leading-[0.95] tracking-tight sm:text-5xl">
            From one beginning to {chainStats.total} restaurants
          </h2>
        </div>
        <Link
          href="/journey"
          className="font-mono text-xs uppercase tracking-[0.1em] text-green transition hover:text-green-dark"
        >
          Explore Our Journey →
        </Link>
      </div>

      <div className="edge mt-14 sm:mt-20">
        <div className="scroll-strip overflow-x-auto">
          <div className="relative flex w-max min-w-full gap-8 pb-4 sm:gap-0">
            <div
              aria-hidden
              className="pointer-events-none absolute left-0 right-0 top-[7px] hidden h-px bg-charcoal/15 sm:block"
            />
            {milestones.map((chapter, i) => (
              <Reveal
                key={chapter.index}
                delay={i * 0.1}
                className="w-60 shrink-0 sm:flex-1 sm:pr-8 last:sm:pr-0"
              >
                <div className="relative">
                  <span
                    aria-hidden
                    className="relative z-10 block h-3.5 w-3.5 rounded-full border-2 border-cream-dim bg-gold"
                  />
                  <p className="mt-4 font-mono text-xs uppercase tracking-[0.1em] text-charcoal/45">
                    {chapter.year}
                  </p>
                  <h3 className="mt-2 font-display text-xl font-extrabold uppercase leading-tight tracking-tight">
                    {chapter.title}
                  </h3>
                  <p className="mt-2 max-w-[26ch] font-body text-sm leading-relaxed text-charcoal/60">
                    {chapter.copy}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

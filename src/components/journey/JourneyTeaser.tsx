import { journeyChapters } from "@/data/journey";
import { journeyChapterPhoto } from "@/lib/contentPhotos";
import { Photo } from "@/components/ui/Photo";
import { Kicker } from "@/components/ui/Kicker";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";

export function JourneyTeaser() {
  return (
    <section className="bg-charcoal py-20 text-cream sm:py-28">
      <div className="edge flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
        <div>
          <Kicker index="06" label="Our Journey" light />
          <h2 className="mt-4 max-w-xl font-display text-4xl font-extrabold uppercase leading-[0.95] tracking-tight sm:text-5xl lg:text-6xl">
            Seven chapters, one grill
          </h2>
        </div>
        <Button variant="outline" href="/journey" className="shrink-0 text-cream">
          Read Our Story →
        </Button>
      </div>

      <div className="scroll-strip mt-12 overflow-x-auto sm:mt-16">
        <div className="edge flex w-max gap-5 pb-2">
          {journeyChapters.map((chapter, i) => (
            <Reveal key={chapter.index} delay={i * 0.05} className="w-56 shrink-0">
              <Photo
                photo={journeyChapterPhoto(i)}
                overlay="bottom"
                className="aspect-[3/4] w-full"
                sizes="224px"
              />
              <div className="mt-4">
                <span className="font-mono text-xs text-gold">{chapter.index}</span>
                <span className="ml-3 font-mono text-[10px] uppercase tracking-[0.12em] text-cream/40">
                  {chapter.year}
                </span>
                <h3 className="mt-2 font-display text-lg font-extrabold uppercase leading-tight tracking-tight">
                  {chapter.title}
                </h3>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

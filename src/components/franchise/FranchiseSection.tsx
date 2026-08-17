import { Kicker } from "@/components/ui/Kicker";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { Photo } from "@/components/ui/Photo";
import { photos } from "@/lib/images";
import { chainStats } from "@/data/locations";

export function FranchiseSection() {
  return (
    <section className="relative overflow-hidden bg-ink py-24 text-cream sm:py-32">
      <Photo
        photo={photos.crowdCelebration}
        className="absolute inset-0 h-full w-full opacity-40"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/85 to-ink/60" />

      <div className="edge relative">
        <Reveal>
          <Kicker index="09" label="Franchising" light />
        </Reveal>
        <Reveal delay={0.08}>
          <h2 className="mt-6 max-w-3xl font-display text-[clamp(2.5rem,7vw,5.5rem)] font-extrabold uppercase leading-[0.95] tracking-tight text-balance">
            Bring the Jerk King experience to your community
          </h2>
        </Reveal>
        <Reveal delay={0.16}>
          <p className="mt-6 max-w-lg font-body text-base leading-relaxed text-cream/65 sm:text-lg">
            Jerk King is growing across Canada and the United States.
            We&rsquo;re looking for partners who share our standard for
            quality, culture and community - city by city.
          </p>
        </Reveal>

        <Reveal delay={0.22}>
          <div className="mt-9 flex items-baseline gap-6 border-t border-cream/15 pt-6">
            {[
              { value: chainStats.total, label: "Restaurants" },
              { value: chainStats.canada, label: "Canada" },
              { value: chainStats.usa, label: "USA" },
            ].map((s) => (
              <div key={s.label} className="flex items-baseline gap-2">
                <span className="font-mono text-xl font-medium text-gold sm:text-2xl">
                  {String(s.value).padStart(2, "0")}
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-cream/50 sm:text-xs">
                  {s.label}
                </span>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.3}>
          <Button variant="cream" size="lg" href="/franchising" className="mt-9">
            Explore Franchising
          </Button>
        </Reveal>
      </div>
    </section>
  );
}

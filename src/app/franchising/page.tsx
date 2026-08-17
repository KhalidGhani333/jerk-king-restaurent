import type { Metadata } from "next";
import {
  ShieldCheck,
  Users,
  TrendingUp,
  Store,
  UtensilsCrossed,
  Flame,
  Handshake,
  MapPinned,
} from "lucide-react";
import { chainStats, locations } from "@/data/locations";
import { Photo } from "@/components/ui/Photo";
import { Kicker } from "@/components/ui/Kicker";
import { Reveal } from "@/components/ui/Reveal";
import { LocationMap } from "@/components/locations/LocationMap";
import { FranchiseForm } from "@/components/franchise/FranchiseForm";
import { photos } from "@/lib/images";

export const metadata: Metadata = {
  title: "Franchising - Jerk King",
  description:
    "Jerk King is growing across Canada and the United States. Explore franchising opportunities with a proven Caribbean fast-casual brand.",
};

const VALUES = [
  {
    title: "Proven Standard",
    copy: "Every location runs the same recipes, the same grill process and the same guest experience.",
    Icon: ShieldCheck,
  },
  {
    title: "Community First",
    copy: "We look for partners who care about the neighbourhoods they're opening in, not just the numbers.",
    Icon: Users,
  },
  {
    title: "Built To Grow",
    copy: "From Toronto to Miami, our systems are designed to scale without losing what makes Jerk King authentic.",
    Icon: TrendingUp,
  },
];

const CATEGORY_POINTS = [
  {
    title: "A Growing Category",
    copy: "Caribbean fast-casual is one of the fastest-growing flavour categories in North American dining, with demand well ahead of supply in most markets.",
    Icon: TrendingUp,
  },
  {
    title: "Built-In Loyalty",
    copy: "Jerk King guests are repeat guests - bold, distinctive flavour builds the kind of habitual visits every operator wants.",
    Icon: Flame,
  },
  {
    title: "A Clear Differentiator",
    copy: "In a market crowded with burgers and pizza, Jerk King stands apart with a menu, aroma and experience nobody else offers.",
    Icon: Handshake,
  },
];

const FORMATS = [
  {
    title: "Street-Front Restaurant",
    copy: "Our standard format - full dine-in, takeout and delivery, built around an open charcoal grill line.",
    Icon: Store,
  },
  {
    title: "Food-Court Format",
    copy: "A compact, high-throughput layout suited to malls, transit hubs and food halls, where offered.",
    Icon: UtensilsCrossed,
  },
];

const CANDIDATE_CRITERIA = [
  "A hands-on operator mindset - franchise partners who want to be present in their restaurant, not just invested in it.",
  "A genuine passion for hospitality and Caribbean food culture.",
  "Local market knowledge of the community you want to open in.",
  "Willingness to run every location to the same standard as the first.",
];

const TERRITORIES = [
  "Ottawa, ON",
  "Vancouver, BC",
  "Calgary, AB",
  "Chicago, IL",
  "Atlanta, GA",
  "Washington, DC",
];

export default function FranchisingPage() {
  return (
    <div className="bg-ink text-cream">
      <section className="relative flex min-h-[65vh] flex-col justify-end overflow-hidden">
        <Photo
          photo={photos.franchiseHero}
          priority
          className="absolute inset-0 h-full w-full opacity-60"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/70 to-ink/20" />
        <div className="edge relative pb-14 pt-28 sm:pb-16">
          <Kicker index="17" label="Franchising" light />
          <h1 className="mt-5 max-w-3xl font-display text-[clamp(2.5rem,7vw,5.5rem)] font-extrabold uppercase leading-[0.92] tracking-tight text-balance">
            Bring the Jerk King experience to your community
          </h1>
          <p className="mt-6 max-w-lg font-body text-base leading-relaxed text-cream/65 sm:text-lg">
            Join a growing Caribbean restaurant brand with eight locations
            operating across Canada and the United States. Jerk King is
            seeking qualified franchise partners to bring its signature food
            and welcoming experience to new communities.
          </p>
        </div>
      </section>

      <section className="edge grid gap-10 py-16 sm:py-20 lg:grid-cols-[1fr_1fr] lg:items-center lg:gap-16">
        <Reveal>
          <Kicker index="-" label="Growing Footprint" light />
          <div className="mt-6 flex items-baseline gap-6">
            {[
              { value: chainStats.total, label: "Restaurants today" },
              { value: chainStats.canada, label: "Canada" },
              { value: chainStats.usa, label: "USA" },
            ].map((s) => (
              <div key={s.label}>
                <p className="font-display text-4xl font-extrabold text-gold sm:text-5xl">
                  {String(s.value).padStart(2, "0")}
                </p>
                <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.1em] text-cream/50 sm:text-xs">
                  {s.label}
                </p>
              </div>
            ))}
          </div>
          <p className="mt-6 max-w-sm font-body text-sm leading-relaxed text-cream/55">
            Eight restaurants and counting - each new location built on the
            same standard as the first.
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="border border-cream/15 p-1.5">
            <LocationMap locations={locations} className="aspect-[4/5] w-full sm:aspect-[6/5]" />
          </div>
        </Reveal>
      </section>

      <section className="edge py-16 sm:py-20">
        <Kicker index="-" label="Why Partner With Us" light />
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-3">
          {VALUES.map((v, i) => (
            <Reveal key={v.title} delay={i * 0.08}>
              <div className="border-t border-cream/15 pt-5">
                <span className="flex h-11 w-11 items-center justify-center rounded-[4px] border border-cream/20 text-gold">
                  <v.Icon size={20} strokeWidth={1.5} aria-hidden />
                </span>
                <p className="mt-4 font-display text-xl font-extrabold uppercase tracking-tight">
                  {v.title}
                </p>
                <p className="mt-2 font-body text-sm leading-relaxed text-cream/60">
                  {v.copy}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="edge grid gap-10 py-16 sm:py-20 lg:grid-cols-[1fr_1fr] lg:items-center lg:gap-16">
        <Reveal>
          <Kicker index="-" label="The Opportunity" light />
          <h2 className="mt-4 font-display text-3xl font-extrabold uppercase leading-[0.95] tracking-tight sm:text-4xl">
            Why Caribbean fast-casual, why now
          </h2>
          <div className="mt-8 flex flex-col gap-6">
            {CATEGORY_POINTS.map((p) => (
              <div key={p.title} className="flex gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[4px] border border-cream/20 text-gold">
                  <p.Icon size={18} strokeWidth={1.5} aria-hidden />
                </span>
                <div>
                  <p className="font-display text-base font-extrabold uppercase tracking-tight">
                    {p.title}
                  </p>
                  <p className="mt-1 font-body text-sm leading-relaxed text-cream/60">
                    {p.copy}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <Photo
            photo={photos.grillingInProgress}
            className="aspect-[4/3] w-full sm:aspect-[5/4]"
            sizes="(min-width: 1024px) 45vw, 100vw"
          />
        </Reveal>
      </section>

      <section className="edge py-16 sm:py-20">
        <Kicker index="-" label="Restaurant Formats" light />
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2">
          {FORMATS.map((f, i) => (
            <Reveal key={f.title} delay={i * 0.08}>
              <div className="border border-cream/15 p-6">
                <span className="flex h-11 w-11 items-center justify-center rounded-[4px] bg-cream/10 text-gold">
                  <f.Icon size={20} strokeWidth={1.5} aria-hidden />
                </span>
                <p className="mt-4 font-display text-xl font-extrabold uppercase tracking-tight">
                  {f.title}
                </p>
                <p className="mt-2 font-body text-sm leading-relaxed text-cream/60">
                  {f.copy}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="edge grid gap-10 py-16 sm:py-20 lg:grid-cols-2 lg:gap-16">
        <Reveal>
          <Kicker index="-" label="Ideal Candidate" light />
          <h2 className="mt-4 font-display text-2xl font-extrabold uppercase leading-[0.95] tracking-tight sm:text-3xl">
            What we look for in a partner
          </h2>
          <ul className="mt-6 flex flex-col gap-4">
            {CANDIDATE_CRITERIA.map((c) => (
              <li key={c} className="flex gap-3 font-body text-sm leading-relaxed text-cream/65">
                <span aria-hidden className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                {c}
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={0.1}>
          <Kicker index="-" label="Priority Territories" light />
          <h2 className="mt-4 font-display text-2xl font-extrabold uppercase leading-[0.95] tracking-tight sm:text-3xl">
            Where we&rsquo;re looking next
          </h2>
          <div className="mt-6 flex flex-wrap gap-2">
            {TERRITORIES.map((t) => (
              <span
                key={t}
                className="flex items-center gap-2 border border-cream/15 px-3.5 py-2 font-mono text-xs uppercase tracking-[0.06em] text-cream/70"
              >
                <MapPinned size={13} strokeWidth={1.5} aria-hidden className="text-gold" />
                {t}
              </span>
            ))}
          </div>
          <p className="mt-4 max-w-sm font-body text-sm text-cream/50">
            Demo priority markets - final territory availability is
            confirmed during the qualification process.
          </p>
        </Reveal>
      </section>

      <section className="relative flex min-h-[40vh] items-center overflow-hidden">
        <Photo
          photo={photos.franchiseCrowd}
          overlay="full"
          className="absolute inset-0 h-full w-full"
          sizes="100vw"
        />
        <Reveal className="edge relative py-16">
          <p className="max-w-2xl font-display text-2xl font-extrabold uppercase leading-snug tracking-tight sm:text-3xl">
            &ldquo;We&rsquo;re not just opening restaurants - we&rsquo;re
            building community landmarks, one city at a time.&rdquo;
          </p>
        </Reveal>
      </section>

      <section className="edge py-16 sm:py-20">
        <Kicker index="-" label="Explore Franchising" light />
        <h2 className="mt-4 max-w-lg font-display text-3xl font-extrabold uppercase leading-[0.95] tracking-tight sm:text-4xl">
          Start the conversation
        </h2>
        <p className="mt-3 max-w-md font-body text-sm text-cream/55">
          Submit your information and our franchising team will reach out to
          discuss next steps. We don&rsquo;t publish investment costs, ROI or
          earnings figures - those are discussed directly once we&rsquo;re
          talking.
        </p>
        <div className="mt-10 max-w-3xl">
          <FranchiseForm />
        </div>
      </section>
    </div>
  );
}

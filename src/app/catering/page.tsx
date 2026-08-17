import type { Metadata } from "next";
import { Building2, Users, PartyPopper, Heart, HandHeart, UtensilsCrossed, CalendarClock, Truck } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { Kicker } from "@/components/ui/Kicker";
import { Reveal } from "@/components/ui/Reveal";
import { CateringForm } from "@/components/catering/CateringForm";
import { CateringTrayCard } from "@/components/catering/CateringTrayCard";
import { photos } from "@/lib/images";
import { itemsByCategory } from "@/data/menu";

export const metadata: Metadata = {
  title: "Catering - Jerk King",
  description:
    "Jerk King catering for office lunches, family gatherings, birthdays, weddings and community events.",
};

const OCCASIONS = [
  { label: "Office Lunches", note: "Trays sized for teams of 10 or more", Icon: Building2 },
  { label: "Family Gatherings", note: "Feed the whole table, no reheating", Icon: Users },
  { label: "Birthdays", note: "Crowd favourites, ready on your schedule", Icon: PartyPopper },
  { label: "Weddings", note: "Full-service menus for larger events", Icon: Heart },
  { label: "Community Events", note: "Bulk trays with flexible pickup times", Icon: HandHeart },
];

const PROCESS = [
  { title: "Choose Your Trays", copy: "Pick from our catering menu or ask us to build one around your event.", Icon: UtensilsCrossed },
  { title: "Tell Us The Details", copy: "Guest count, date and your nearest location - that's all we need.", Icon: CalendarClock },
  { title: "We Handle The Rest", copy: "Ready for pickup, or delivered hot, right on schedule.", Icon: Truck },
];

const trays = itemsByCategory("catering-trays");

export default function CateringPage() {
  return (
    <div>
      <section className="relative flex min-h-[55vh] flex-col justify-end overflow-hidden bg-ink text-cream">
        <Photo
          photo={photos.cateringBuffet}
          priority
          overlay="full"
          className="absolute inset-0 h-full w-full"
          sizes="100vw"
        />
        <div className="edge relative pb-14 pt-28 sm:pb-16">
          <Kicker index="15" label="Catering" light />
          <h1 className="mt-5 max-w-2xl font-display text-[clamp(2.5rem,7vw,5rem)] font-extrabold uppercase leading-[0.92] tracking-tight text-balance">
            Serious catering for serious appetites
          </h1>
        </div>
      </section>

      <section className="edge grid gap-10 py-16 sm:py-20 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:gap-16">
        <Reveal>
          <Photo
            photo={photos.cateringFriends}
            className="aspect-[4/5] w-full sm:aspect-[5/4]"
            sizes="(min-width: 1024px) 45vw, 100vw"
          />
        </Reveal>
        <div>
          <Kicker index="-" label="Built For Every Occasion" />
          <h2 className="mt-4 max-w-md font-display text-3xl font-extrabold uppercase leading-[0.95] tracking-tight sm:text-4xl">
            Whatever the reason to gather
          </h2>
          <ul className="mt-8 flex flex-col gap-0">
            {OCCASIONS.map((o, i) => (
              <Reveal key={o.label} delay={i * 0.05}>
                <li className="flex items-center gap-4 border-t border-charcoal/10 py-4 last:border-b">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[4px] border border-charcoal/15 bg-white/40 text-green">
                    <o.Icon size={20} strokeWidth={1.5} aria-hidden />
                  </span>
                  <span>
                    <span className="block font-body text-base font-semibold">{o.label}</span>
                    <span className="block font-body text-sm text-charcoal/55">{o.note}</span>
                  </span>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-cream-dim py-16 sm:py-20">
        <div className="edge">
          <Kicker index="-" label="Catering Trays" />
          <h2 className="mt-4 max-w-md font-display text-3xl font-extrabold uppercase leading-[0.95] tracking-tight sm:text-4xl">
            Feeds ten to twelve
          </h2>
        </div>
        <div className="edge mt-10 grid grid-cols-1 gap-5 sm:grid-cols-3">
          {trays.map((tray, i) => (
            <Reveal key={tray.id} delay={i * 0.08}>
              <CateringTrayCard item={tray} />
            </Reveal>
          ))}
        </div>
      </section>

      <section className="edge py-16 sm:py-20">
        <Kicker index="-" label="How It Works" />
        <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-3 sm:gap-6">
          {PROCESS.map((step, i) => (
            <Reveal key={step.title} delay={i * 0.08}>
              <div className="border-t border-charcoal/10 pt-5">
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-[4px] bg-charcoal text-gold">
                    <step.Icon size={20} strokeWidth={1.5} aria-hidden />
                  </span>
                  <span className="font-mono text-xs text-gold">{String(i + 1).padStart(2, "0")}</span>
                </div>
                <p className="mt-4 font-display text-xl font-extrabold uppercase tracking-tight">
                  {step.title}
                </p>
                <p className="mt-2 font-body text-sm leading-relaxed text-charcoal/60">
                  {step.copy}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="edge py-16 sm:py-20">
        <Kicker index="-" label="Request Catering" />
        <h2 className="mt-4 max-w-lg font-display text-3xl font-extrabold uppercase leading-[0.95] tracking-tight sm:text-4xl">
          Tell us about your event
        </h2>
        <p className="mt-3 max-w-md font-body text-sm text-charcoal/55">
          Fill out the form below and our catering team will follow up with
          menu options, pricing and availability for your nearest location.
        </p>
        <div className="mt-10 max-w-3xl">
          <CateringForm />
        </div>
      </section>
    </div>
  );
}

import type { Metadata } from "next";
import { Kicker } from "@/components/ui/Kicker";
import { Reveal } from "@/components/ui/Reveal";
import { Photo } from "@/components/ui/Photo";
import { Button } from "@/components/ui/Button";
import { getLocationById } from "@/data/locations";
import { photos } from "@/lib/images";

export const metadata: Metadata = { title: "Careers - Jerk King" };

const OPEN_ROLES = [
  { title: "Grill Cook", locationId: "toronto-eglinton", type: "Full-time" },
  { title: "Shift Supervisor", locationId: "brooklyn-flatbush", type: "Full-time" },
  { title: "Team Member", locationId: "miami-nw-7th", type: "Part-time" },
  { title: "Kitchen Lead", locationId: "brampton-queen", type: "Full-time" },
];

export default function CareersPage() {
  return (
    <div>
      <section className="relative flex min-h-[42vh] flex-col justify-end overflow-hidden bg-ink text-cream">
        <Photo
          photo={photos.careersHero}
          priority
          overlay="full"
          className="absolute inset-0 h-full w-full"
          sizes="100vw"
        />
        <div className="edge relative pb-12 pt-28 sm:pb-14">
          <Kicker index="-" label="Careers" light />
          <h1 className="mt-5 max-w-xl font-display text-[clamp(2.5rem,6vw,4.5rem)] font-extrabold uppercase leading-[0.92] tracking-tight text-balance">
            Work the grill with us
          </h1>
          <p className="mt-4 max-w-md font-body text-base leading-relaxed text-cream/70">
            We hire people who care about doing one thing well, every
            service. Openings below are across our eight restaurants in
            Canada and the United States.
          </p>
        </div>
      </section>

      <section className="edge py-16 sm:py-20">
        <Kicker index="-" label="Open Roles" />
        <div className="mt-8 flex flex-col">
          {OPEN_ROLES.map((role, i) => {
            const location = getLocationById(role.locationId)!;
            return (
              <Reveal key={role.title + role.locationId} delay={i * 0.05}>
                <div className="flex flex-col gap-2 border-t border-charcoal/10 py-5 last:border-b sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="font-display text-lg font-extrabold uppercase tracking-tight">
                      {role.title}
                    </p>
                    <p className="mt-1 font-mono text-xs uppercase tracking-[0.08em] text-charcoal/50">
                      {location.name}, {location.city} - {role.type}
                    </p>
                  </div>
                  <Button variant="outline" size="sm" href="/contact">
                    Apply →
                  </Button>
                </div>
              </Reveal>
            );
          })}
        </div>
        <p className="mt-8 max-w-md font-body text-sm text-charcoal/55">
          Don&rsquo;t see the right role? Reach out through our{" "}
          <a href="/contact" className="text-green underline underline-offset-2">
            contact page
          </a>{" "}
          and tell us which location you&rsquo;re interested in.
        </p>
      </section>
    </div>
  );
}

import type { Metadata } from "next";
import { Kicker } from "@/components/ui/Kicker";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = { title: "Careers - Jerk King" };

export default function CareersPage() {
  return (
    <div className="edge py-24 sm:py-28">
      <Kicker index="-" label="Careers" />
      <h1 className="mt-5 max-w-xl font-display text-4xl font-extrabold uppercase leading-[0.95] tracking-tight sm:text-5xl lg:text-6xl">
        Work the grill with us
      </h1>
      <p className="mt-5 max-w-md font-body text-base leading-relaxed text-charcoal/60">
        [PLACEHOLDER - AWAITING CLIENT APPROVAL]. Open roles will be listed
        here for each of our eight restaurants across Canada and the United
        States.
      </p>
      <Button variant="dark" size="lg" href="/contact" className="mt-8">
        Contact Us
      </Button>
    </div>
  );
}

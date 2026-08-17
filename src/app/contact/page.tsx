import type { Metadata } from "next";
import { Photo } from "@/components/ui/Photo";
import { Kicker } from "@/components/ui/Kicker";
import { ContactExperience } from "@/components/contact/ContactExperience";
import { photos } from "@/lib/images";

export const metadata: Metadata = {
  title: "Contact - Jerk King",
  description: "Get in touch with the Jerk King team.",
};

export default function ContactPage() {
  return (
    <div>
      <section className="relative flex min-h-[42vh] flex-col justify-end overflow-hidden bg-ink text-cream">
        <Photo
          photo={photos.contactHero}
          priority
          overlay="full"
          className="absolute inset-0 h-full w-full"
          sizes="100vw"
        />
        <div className="edge relative pb-12 pt-28 sm:pb-14">
          <Kicker index="-" label="Contact" light />
          <h1 className="mt-5 max-w-xl font-display text-[clamp(2.5rem,6vw,4.5rem)] font-extrabold uppercase leading-[0.92] tracking-tight text-balance">
            Let&rsquo;s talk
          </h1>
          <p className="mt-4 max-w-md font-body text-base leading-relaxed text-cream/70">
            Pick what you&rsquo;re reaching out about and we&rsquo;ll route
            it to the right team.
          </p>
        </div>
      </section>

      <ContactExperience />
    </div>
  );
}

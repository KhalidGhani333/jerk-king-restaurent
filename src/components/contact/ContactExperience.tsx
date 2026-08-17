"use client";

import { useState } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";
import { ContactForm } from "@/components/contact/ContactForm";
import { locations } from "@/data/locations";
import { locationExteriorPhoto } from "@/lib/contentPhotos";

const INQUIRY_TYPES = [
  {
    id: "general",
    label: "General",
    subject: "General Inquiry",
    blurb: "Questions, feedback or anything else - we'd love to hear from you.",
  },
  {
    id: "franchising",
    label: "Franchising",
    subject: "Franchising Inquiry",
    blurb: "Interested in bringing Jerk King to your city?",
    href: "/franchising",
    hrefLabel: "Use the dedicated franchising form →",
  },
  {
    id: "catering",
    label: "Catering",
    subject: "Catering Inquiry",
    blurb: "Planning an event? Our catering form gets the fastest reply.",
    href: "/catering",
    hrefLabel: "Use the dedicated catering form →",
  },
  {
    id: "careers",
    label: "Careers",
    subject: "Careers Inquiry",
    blurb: "Interested in joining the team? Tell us which location and role.",
  },
  {
    id: "media",
    label: "Media",
    subject: "Media Inquiry",
    blurb: "Press and media requests - include your outlet and deadline.",
  },
];

const flagship = locations.find((l) => l.flagship) ?? locations[0];

export function ContactExperience() {
  const [activeId, setActiveId] = useState(INQUIRY_TYPES[0].id);
  const active = INQUIRY_TYPES.find((t) => t.id === activeId)!;

  return (
    <div className="edge py-16 sm:py-20">
      <div className="flex flex-wrap gap-2">
        {INQUIRY_TYPES.map((type) => (
          <button
            key={type.id}
            onClick={() => setActiveId(type.id)}
            className={cn(
              "rounded-[4px] border px-4 py-2.5 font-mono text-xs uppercase tracking-[0.08em] transition",
              activeId === type.id
                ? "border-charcoal bg-charcoal text-cream"
                : "border-charcoal/20 text-charcoal/70 hover:border-charcoal"
            )}
          >
            {type.label}
          </button>
        ))}
      </div>

      <div className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-[1fr_1.3fr]">
        <div className="flex flex-col gap-8">
          <Reveal key={active.id}>
            <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-gold">
              {active.subject}
            </p>
            <p className="mt-2 font-body text-base leading-relaxed text-charcoal/65">
              {active.blurb}
            </p>
            {active.href && (
              <Link
                href={active.href}
                className="mt-2 inline-block font-mono text-xs uppercase tracking-[0.08em] text-green underline underline-offset-2"
              >
                {active.hrefLabel}
              </Link>
            )}
          </Reveal>

          <div className="border-t border-charcoal/10 pt-5">
            <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-charcoal/45">
              General Inquiries
            </p>
            <a
              href="mailto:hello@jerkking.com"
              className="mt-2 block font-body text-base hover:text-green"
            >
              hello@jerkking.com
            </a>
          </div>
          <div className="border-t border-charcoal/10 pt-5">
            <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-charcoal/45">
              Media
            </p>
            <a
              href="mailto:press@jerkking.com"
              className="mt-2 block font-body text-base hover:text-green"
            >
              press@jerkking.com
            </a>
          </div>
          <div className="border-t border-b border-charcoal/10 py-5">
            <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-charcoal/45">
              Head Office
            </p>
            <p className="mt-2 font-body text-base">
              482 Eglinton Ave W, Toronto, ON M5N 1A5
            </p>
          </div>

          <Link
            href="/locations"
            className="group flex items-center gap-4 border border-charcoal/10 bg-white/40 p-4 transition hover:border-green hover:bg-green/5"
          >
            <Photo
              photo={locationExteriorPhoto(flagship.id)}
              zoomOnHover
              className="aspect-square w-16 shrink-0"
              sizes="64px"
            />
            <span>
              <span className="block font-body text-sm font-semibold">
                Looking for a specific restaurant?
              </span>
              <span className="block font-mono text-xs uppercase tracking-[0.08em] text-charcoal/50">
                {flagship.name}, {flagship.city} &amp; 7 more →
              </span>
            </span>
          </Link>
        </div>

        <ContactForm presetSubject={active.subject} />
      </div>
    </div>
  );
}

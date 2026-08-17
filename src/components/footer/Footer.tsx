"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { locations } from "@/data/locations";

const explore = [
  { href: "/menu", label: "Menu" },
  { href: "/locations", label: "Locations" },
  { href: "/catering", label: "Catering" },
  { href: "/journey", label: "Our Journey" },
  { href: "/franchising", label: "Franchising" },
  { href: "/contact", label: "Contact" },
  { href: "/careers", label: "Careers" },
];

const legal = [
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
  { href: "/accessibility", label: "Accessibility" },
  { href: "/nutrition", label: "Nutrition & Allergens" },
];

const social = [
  { href: "#", label: "Instagram" },
  { href: "#", label: "TikTok" },
  { href: "#", label: "Facebook" },
];

export function Footer() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const canada = locations.filter((l) => l.country === "CA");
  const usa = locations.filter((l) => l.country === "US");

  return (
    <footer className="bg-ink text-cream">
      <div className="edge border-b border-cream/10 py-16 sm:py-20">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-gold">
              Newsletter
            </p>
            <h2 className="mt-3 max-w-md font-display text-3xl font-extrabold uppercase leading-[1.05] tracking-tight sm:text-4xl">
              Get new locations &amp; menu drops first
            </h2>
          </div>
          {submitted ? (
            <p className="font-mono text-sm text-green">
              You&rsquo;re on the list.
            </p>
          ) : (
            <form
              className="flex w-full max-w-md items-stretch gap-0 border-b border-cream/30 pb-2 lg:w-[420px]"
              onSubmit={(e) => {
                e.preventDefault();
                setSubmitted(true);
              }}
            >
              <label htmlFor="footer-email" className="sr-only">
                Email address
              </label>
              <input
                id="footer-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                className="flex-1 bg-transparent font-body text-base outline-none placeholder:text-cream/40"
              />
              <button
                type="submit"
                className="font-mono text-xs uppercase tracking-[0.12em] text-gold transition hover:text-cream"
              >
                Subscribe →
              </button>
            </form>
          )}
        </div>
      </div>

      <div className="edge grid grid-cols-2 gap-x-8 gap-y-12 py-16 sm:py-20 lg:grid-cols-5">
        <div className="col-span-2 lg:col-span-2">
          <Image
            src="/logo.png"
            alt="Jerk King"
            width={433}
            height={131}
            className="h-10 w-auto"
          />
          <p className="mt-4 max-w-xs font-body text-sm leading-relaxed text-cream/60">
            Authentic Caribbean flavour, charcoal-grilled daily across Canada
            and the United States.
          </p>
          <div className="mt-6 flex gap-5">
            {social.map((s) => (
              <a
                key={s.label}
                href={s.href}
                className="font-mono text-xs uppercase tracking-[0.1em] text-cream/60 transition hover:text-gold"
              >
                {s.label}
              </a>
            ))}
          </div>
        </div>

        <div>
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-cream/40">
            Canada - {canada.length}
          </p>
          <ul className="mt-4 flex flex-col gap-2.5">
            {canada.map((l) => (
              <li key={l.id}>
                <Link
                  href={`/locations/${l.id}`}
                  className="font-body text-sm text-cream/70 transition hover:text-cream"
                >
                  {l.city}
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-6 font-mono text-xs uppercase tracking-[0.14em] text-cream/40">
            USA - {usa.length}
          </p>
          <ul className="mt-4 flex flex-col gap-2.5">
            {usa.map((l) => (
              <li key={l.id}>
                <Link
                  href={`/locations/${l.id}`}
                  className="font-body text-sm text-cream/70 transition hover:text-cream"
                >
                  {l.city}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-cream/40">
            Explore
          </p>
          <ul className="mt-4 flex flex-col gap-2.5">
            {explore.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="font-body text-sm text-cream/70 transition hover:text-cream"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-cream/40">
            Legal
          </p>
          <ul className="mt-4 flex flex-col gap-2.5">
            {legal.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="font-body text-sm text-cream/70 transition hover:text-cream"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="edge flex flex-col items-start justify-between gap-3 py-6 font-mono text-[11px] uppercase tracking-[0.08em] text-cream/35 sm:flex-row sm:items-center">
        <p>© {new Date().getFullYear()} Jerk King. All rights reserved.</p>
      </div>
    </footer>
  );
}

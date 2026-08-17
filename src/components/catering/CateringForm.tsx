"use client";

import { useState } from "react";
import { locations } from "@/data/locations";
import { cn } from "@/lib/utils";

const inputClasses =
  "w-full border border-charcoal/20 bg-white/50 px-4 py-3.5 font-body text-sm outline-none placeholder:text-charcoal/40 focus-visible:border-gold";

const OCCASIONS = [
  "Office Lunch",
  "Family Gathering",
  "Birthday",
  "Wedding",
  "School / Community Event",
  "Other",
];

const BUDGET_RANGES = ["Under $200", "$200 – $500", "$500 – $1,000", "$1,000+"];

export function CateringForm() {
  const [submitted, setSubmitted] = useState(false);
  const [fulfillment, setFulfillment] = useState<"pickup" | "delivery">("pickup");

  if (submitted) {
    return (
      <div className="border border-green/30 bg-green/5 p-8 text-center sm:p-12">
        <p className="font-display text-2xl font-extrabold uppercase tracking-tight text-green-dark">
          Request received
        </p>
        <p className="mt-3 font-body text-sm text-charcoal/60">
          This is a frontend demo - no request was actually sent. A member of
          our catering team would normally follow up within one business day.
        </p>
      </div>
    );
  }

  return (
    <form
      className="grid grid-cols-1 gap-5 sm:grid-cols-2"
      onSubmit={(e) => {
        e.preventDefault();
        setSubmitted(true);
      }}
    >
      <div className="sm:col-span-1">
        <label htmlFor="name" className="sr-only">Full name</label>
        <input id="name" required placeholder="Full name" className={inputClasses} />
      </div>
      <div className="sm:col-span-1">
        <label htmlFor="email" className="sr-only">Email</label>
        <input id="email" type="email" required placeholder="Email" className={inputClasses} />
      </div>
      <div className="sm:col-span-1">
        <label htmlFor="phone" className="sr-only">Phone</label>
        <input id="phone" type="tel" placeholder="Phone" className={inputClasses} />
      </div>
      <div className="sm:col-span-1">
        <label htmlFor="guests" className="sr-only">Guest count</label>
        <input id="guests" type="number" min={1} placeholder="Guest count" className={inputClasses} />
      </div>
      <div className="sm:col-span-1">
        <label htmlFor="date" className="sr-only">Event date</label>
        <input id="date" type="date" required className={inputClasses} />
      </div>
      <div className="sm:col-span-1">
        <label htmlFor="location" className="sr-only">Nearest location</label>
        <select id="location" required defaultValue="" className={inputClasses}>
          <option value="" disabled>
            Nearest location
          </option>
          {locations.map((l) => (
            <option key={l.id} value={l.id}>
              {l.name} - {l.city}, {l.region}
            </option>
          ))}
        </select>
      </div>
      <div className="sm:col-span-1">
        <label htmlFor="occasion" className="sr-only">Occasion</label>
        <select id="occasion" required defaultValue="" className={inputClasses}>
          <option value="" disabled>
            Occasion
          </option>
          {OCCASIONS.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
      </div>
      <div className="sm:col-span-1">
        <label htmlFor="budget" className="sr-only">Budget range</label>
        <select id="budget" defaultValue="" className={inputClasses}>
          <option value="" disabled>
            Budget range
          </option>
          {BUDGET_RANGES.map((b) => (
            <option key={b} value={b}>
              {b}
            </option>
          ))}
        </select>
      </div>

      <div className="sm:col-span-2">
        <span className="mb-2 block font-mono text-[10px] uppercase tracking-[0.1em] text-charcoal/45">
          Pickup or delivery
        </span>
        <div className="grid grid-cols-2 gap-3">
          {(["pickup", "delivery"] as const).map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFulfillment(f)}
              className={cn(
                "border px-4 py-3 font-mono text-xs uppercase tracking-[0.08em] transition",
                fulfillment === f
                  ? "border-charcoal bg-charcoal text-cream"
                  : "border-charcoal/20 text-charcoal/70 hover:border-charcoal"
              )}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="sm:col-span-2">
        <label htmlFor="menu-interest" className="sr-only">Menu interest</label>
        <input
          id="menu-interest"
          placeholder="Menu interest (e.g. Mixed Grill Tray, vegetarian options)"
          className={inputClasses}
        />
      </div>

      <div className="sm:col-span-2">
        <label htmlFor="message" className="sr-only">Tell us about your event</label>
        <textarea
          id="message"
          rows={4}
          placeholder="Anything else we should know?"
          className={inputClasses}
        />
      </div>
      <div className="sm:col-span-2">
        <button
          type="submit"
          className="w-full rounded-[4px] bg-ember px-8 py-4 font-mono text-sm uppercase tracking-[0.1em] text-cream transition hover:bg-ember-dark sm:w-auto"
        >
          Request Catering
        </button>
      </div>
    </form>
  );
}

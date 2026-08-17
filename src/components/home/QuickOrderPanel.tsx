"use client";

import { useState } from "react";
import { locations } from "@/data/locations";
import { useOrdering } from "@/components/ordering/OrderingContext";

export function QuickOrderPanel() {
  const [locationId, setLocationId] = useState("");
  const { openOrdering } = useOrdering();

  return (
    <div className="border border-cream/15 bg-ink/40 p-6 sm:p-7">
      <p className="font-display text-xl font-extrabold uppercase tracking-tight">
        Start Your Order
      </p>
      <p className="mt-2 font-body text-sm text-cream/55">
        Pick your nearest Jerk King and we&rsquo;ll take it from there.
      </p>

      <label htmlFor="quick-order-location" className="sr-only">
        Choose a location
      </label>
      <select
        id="quick-order-location"
        value={locationId}
        onChange={(e) => setLocationId(e.target.value)}
        className="mt-5 w-full border border-cream/20 bg-cream/5 px-4 py-3.5 font-body text-sm text-cream outline-none focus-visible:border-gold [&>option]:text-charcoal"
      >
        <option value="">Choose a location</option>
        {locations.map((l) => (
          <option key={l.id} value={l.id}>
            {l.name} - {l.city}, {l.region}
          </option>
        ))}
      </select>

      <button
        onClick={() => openOrdering(locationId || undefined)}
        className="mt-4 w-full bg-ember px-6 py-4 font-mono text-sm uppercase tracking-[0.1em] text-cream transition hover:bg-ember-dark"
      >
        Start Order
      </button>
    </div>
  );
}

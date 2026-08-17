"use client";

import { useMemo, useState } from "react";
import { locations } from "@/data/locations";
import { distanceKm } from "@/lib/utils";
import { Kicker } from "@/components/ui/Kicker";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { LocationMap } from "@/components/locations/LocationMap";
import { LocationCard } from "@/components/locations/LocationCard";

export function LocationFinder() {
  const [query, setQuery] = useState("");
  const [userCoords, setUserCoords] = useState<{ lat: number; lng: number } | null>(
    null
  );
  const [geoStatus, setGeoStatus] = useState<"idle" | "loading" | "denied">("idle");
  const [selectedId, setSelectedId] = useState<string | undefined>();

  function handleUseLocation() {
    if (!("geolocation" in navigator)) {
      setGeoStatus("denied");
      return;
    }
    setGeoStatus("loading");
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setUserCoords({ lat: pos.coords.latitude, lng: pos.coords.longitude });
        setGeoStatus("idle");
      },
      () => setGeoStatus("denied"),
      { timeout: 8000 }
    );
  }

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = locations.filter((l) => {
      if (!q) return true;
      return (
        l.city.toLowerCase().includes(q) ||
        l.postalCode.toLowerCase().replace(/\s/g, "").includes(q.replace(/\s/g, "")) ||
        l.name.toLowerCase().includes(q)
      );
    });
    if (userCoords) {
      list = [...list].sort(
        (a, b) => distanceKm(userCoords, a.coords) - distanceKm(userCoords, b.coords)
      );
    }
    return list.slice(0, 3);
  }, [query, userCoords]);

  return (
    <section className="bg-cream py-20 sm:py-28">
      <div className="edge">
        <Kicker index="04" label="Find A Location" />
        <div className="mt-4 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <h2 className="max-w-xl font-display text-4xl font-extrabold uppercase leading-[0.95] tracking-tight sm:text-5xl lg:text-6xl">
            Find Your Jerk King
          </h2>
          <Button variant="outline" href="/locations" className="shrink-0">
            View All 08 →
          </Button>
        </div>
      </div>

      <div className="edge mt-10 grid gap-10 sm:mt-14 lg:grid-cols-[1fr_1fr] lg:gap-12">
        <Reveal>
          <div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <label htmlFor="home-location-search" className="sr-only">
                Search by city or postal / ZIP
              </label>
              <input
                id="home-location-search"
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Postal / ZIP or city"
                className="flex-1 border border-charcoal/20 bg-white/50 px-4 py-3.5 font-body text-sm outline-none placeholder:text-charcoal/40 focus-visible:border-gold"
              />
              <button
                onClick={handleUseLocation}
                className="whitespace-nowrap border border-charcoal/20 px-4 py-3.5 font-mono text-xs uppercase tracking-[0.08em] transition hover:border-charcoal"
              >
                {geoStatus === "loading" ? "Locating…" : "Use My Location"}
              </button>
            </div>
            {geoStatus === "denied" && (
              <p className="mt-2 font-mono text-[11px] text-ember">
                Couldn&rsquo;t access your location - try a postal code instead.
              </p>
            )}

            <div className="mt-6 flex flex-col gap-4">
              {results.map((loc) => (
                <LocationCard
                  key={loc.id}
                  location={loc}
                  distanceKm={userCoords ? distanceKm(userCoords, loc.coords) : undefined}
                  active={loc.id === selectedId}
                  onHover={() => setSelectedId(loc.id)}
                />
              ))}
              {results.length === 0 && (
                <p className="py-8 text-center font-body text-sm text-charcoal/50">
                  No locations match &ldquo;{query}&rdquo;.
                </p>
              )}
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <LocationMap
            locations={locations}
            selectedId={selectedId}
            onSelect={setSelectedId}
            className="aspect-[4/5] w-full sm:aspect-[6/5]"
          />
        </Reveal>
      </div>
    </section>
  );
}

"use client";

import { useMemo, useState } from "react";
import { locations, chainStats, type Country } from "@/data/locations";
import { distanceKm as distanceKmFn } from "@/lib/utils";
import { cn } from "@/lib/utils";
import { LocationMap } from "@/components/locations/LocationMap";
import { LocationCard } from "@/components/locations/LocationCard";
import { Reveal } from "@/components/ui/Reveal";

type Filter = "all" | Country;
type Sort = "nearest" | "alpha";

const FILTERS: { id: Filter; label: string; count: number }[] = [
  { id: "all", label: "All", count: chainStats.total },
  { id: "CA", label: "Canada", count: chainStats.canada },
  { id: "US", label: "USA", count: chainStats.usa },
];

export function LocationsExplorer() {
  const [filter, setFilter] = useState<Filter>("all");
  const [sort, setSort] = useState<Sort>("alpha");
  const [query, setQuery] = useState("");
  const [userCoords, setUserCoords] = useState<{ lat: number; lng: number } | null>(
    null
  );
  const [geoStatus, setGeoStatus] = useState<"idle" | "loading" | "denied">("idle");
  const [selectedId, setSelectedId] = useState<string | undefined>();
  const [mobileView, setMobileView] = useState<"list" | "map">("list");

  function handleUseLocation() {
    if (!("geolocation" in navigator)) {
      setGeoStatus("denied");
      return;
    }
    setGeoStatus("loading");
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setUserCoords({ lat: pos.coords.latitude, lng: pos.coords.longitude });
        setSort("nearest");
        setGeoStatus("idle");
      },
      () => setGeoStatus("denied"),
      { timeout: 8000 }
    );
  }

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = locations.filter((l) => {
      if (filter !== "all" && l.country !== filter) return false;
      if (!q) return true;
      return (
        l.city.toLowerCase().includes(q) ||
        l.postalCode.toLowerCase().replace(/\s/g, "").includes(q.replace(/\s/g, "")) ||
        l.name.toLowerCase().includes(q)
      );
    });
    if (sort === "alpha") {
      list = [...list].sort((a, b) => a.city.localeCompare(b.city));
    } else if (sort === "nearest" && userCoords) {
      list = [...list].sort(
        (a, b) => distanceKmFn(userCoords, a.coords) - distanceKmFn(userCoords, b.coords)
      );
    }
    return list;
  }, [filter, query, sort, userCoords]);

  return (
    <div>
      <div className="edge flex flex-col gap-4 border-b border-charcoal/10 pb-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex gap-2">
          {FILTERS.map((f) => (
            <button
              key={f.id}
              onClick={() => setFilter(f.id)}
              className={cn(
                "rounded-[4px] border px-4 py-2 font-mono text-xs uppercase tracking-[0.08em] transition",
                filter === f.id
                  ? "border-charcoal bg-charcoal text-cream"
                  : "border-charcoal/20 text-charcoal/70 hover:border-charcoal"
              )}
            >
              {f.label} {String(f.count).padStart(2, "0")}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <label htmlFor="sort" className="font-mono text-xs uppercase tracking-[0.08em] text-charcoal/50">
            Sort
          </label>
          <select
            id="sort"
            value={sort}
            onChange={(e) => setSort(e.target.value as Sort)}
            className="rounded-[4px] border border-charcoal/20 bg-cream px-3 py-2 font-mono text-xs uppercase tracking-[0.08em]"
          >
            <option value="alpha">Alphabetical</option>
            <option value="nearest">Nearest</option>
          </select>
        </div>
      </div>

      <div className="edge flex flex-col gap-3 py-6 sm:flex-row">
        <label htmlFor="loc-search" className="sr-only">
          Search by city or postal / ZIP
        </label>
        <input
          id="loc-search"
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
        <p className="edge -mt-3 pb-3 font-mono text-[11px] text-ember">
          Couldn&rsquo;t access your location - try a postal code instead.
        </p>
      )}

      <div className="edge flex gap-2 pb-6 lg:hidden">
        {(["list", "map"] as const).map((v) => (
          <button
            key={v}
            onClick={() => setMobileView(v)}
            className={cn(
              "flex-1 rounded-[4px] border py-2.5 font-mono text-xs uppercase tracking-[0.1em] transition",
              mobileView === v
                ? "border-charcoal bg-charcoal text-cream"
                : "border-charcoal/20 text-charcoal/60"
            )}
          >
            {v === "list" ? "List" : "Map"}
          </button>
        ))}
      </div>

      <div className="edge grid gap-8 pb-20 lg:grid-cols-[1fr_1fr] lg:items-start lg:gap-12">
        <div className={cn("flex flex-col gap-4", mobileView === "map" && "hidden lg:flex")}>
          {results.map((loc, i) => (
            <Reveal key={loc.id} delay={Math.min(i, 5) * 0.05} y={12}>
              <LocationCard
                location={loc}
                distanceKm={userCoords ? distanceKmFn(userCoords, loc.coords) : undefined}
                active={loc.id === selectedId}
                onHover={() => setSelectedId(loc.id)}
              />
            </Reveal>
          ))}
          {results.length === 0 && (
            <p className="py-12 text-center font-body text-sm text-charcoal/50">
              No locations match your search.
            </p>
          )}
        </div>

        <div className={cn(mobileView === "list" && "hidden lg:block")}>
          <LocationMap
            locations={results.length ? results : locations}
            selectedId={selectedId}
            onSelect={setSelectedId}
            className="sticky top-24 aspect-square w-full lg:aspect-[4/5]"
          />
        </div>
      </div>
    </div>
  );
}

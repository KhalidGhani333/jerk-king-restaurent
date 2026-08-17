"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";
import type { Location } from "@/data/locations";

function normalize(coords: { lat: number; lng: number }[]) {
  const lats = coords.map((c) => c.lat);
  const lngs = coords.map((c) => c.lng);
  return {
    minLat: Math.min(...lats),
    maxLat: Math.max(...lats),
    minLng: Math.min(...lngs),
    maxLng: Math.max(...lngs),
  };
}

export function LocationMap({
  locations,
  selectedId,
  onSelect,
  className,
}: {
  locations: Location[];
  selectedId?: string;
  onSelect?: (id: string) => void;
  className?: string;
}) {
  const reduceMotion = useReducedMotion();
  const [hoveredId, setHoveredId] = useState<string | undefined>();
  const activeId = hoveredId ?? selectedId;

  const bounds = normalize(locations.map((l) => l.coords));
  const pad = 14;

  const points = locations.map((l) => {
    const nx =
      bounds.maxLng === bounds.minLng
        ? 50
        : ((l.coords.lng - bounds.minLng) / (bounds.maxLng - bounds.minLng)) * 100;
    const ny =
      bounds.maxLat === bounds.minLat
        ? 50
        : 100 -
          ((l.coords.lat - bounds.minLat) / (bounds.maxLat - bounds.minLat)) * 100;
    return {
      ...l,
      x: pad + (nx * (100 - pad * 2)) / 100,
      y: pad + (ny * (100 - pad * 2)) / 100,
    };
  });

  const hubX = points.reduce((s, p) => s + p.x, 0) / points.length;
  const hubY = points.reduce((s, p) => s + p.y, 0) / points.length;

  return (
    <div
      className={cn(
        "relative overflow-hidden border border-charcoal/10 bg-cream-dim",
        className
      )}
    >
      <div
        aria-hidden
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "linear-gradient(rgba(20,16,14,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(20,16,14,0.06) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />

      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full"
        aria-hidden
      >
        {points.map((p, i) => (
          <motion.line
            key={p.id}
            x1={hubX}
            y1={hubY}
            x2={p.x}
            y2={p.y}
            stroke="currentColor"
            strokeWidth={activeId === p.id ? 0.4 : 0.15}
            className={activeId === p.id ? "text-green" : "text-charcoal/20"}
            initial={{ pathLength: reduceMotion ? 1 : 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 + i * 0.06, ease: "easeOut" }}
          />
        ))}
      </svg>

      {points.map((p, i) => {
        const isSelected = p.id === selectedId;
        const isActive = p.id === activeId;
        return (
          <motion.button
            key={p.id}
            type="button"
            onClick={() => onSelect?.(p.id)}
            onMouseEnter={() => setHoveredId(p.id)}
            onMouseLeave={() => setHoveredId(undefined)}
            onFocus={() => setHoveredId(p.id)}
            onBlur={() => setHoveredId(undefined)}
            className="group absolute -translate-x-1/2 -translate-y-1/2 focus-visible:outline-none"
            style={{ left: `${p.x}%`, top: `${p.y}%` }}
            aria-label={`${p.name}, ${p.city}`}
            aria-pressed={isSelected}
            initial={{ scale: reduceMotion ? 1 : 0, opacity: reduceMotion ? 1 : 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.2 + i * 0.06, ease: [0.16, 1, 0.3, 1] }}
          >
            <span
              className={cn(
                "block rounded-full ring-4 transition-all",
                isSelected
                  ? "h-3.5 w-3.5 bg-ember ring-ember/25"
                  : isActive
                    ? "h-3.5 w-3.5 bg-green ring-green/30"
                    : "h-2.5 w-2.5 bg-green ring-green/20"
              )}
            />
            <span
              className={cn(
                "pointer-events-none absolute left-1/2 top-full mt-2 -translate-x-1/2 whitespace-nowrap rounded-[4px] bg-charcoal px-2 py-1 font-mono text-[9px] uppercase tracking-[0.08em] text-cream transition-opacity",
                isActive ? "opacity-100" : "opacity-0"
              )}
            >
              {p.city}, {p.region}
            </span>
          </motion.button>
        );
      })}
      <span className="pointer-events-none absolute left-3 top-3 font-mono text-[10px] uppercase tracking-[0.14em] text-charcoal/35">
        North America
      </span>
    </div>
  );
}

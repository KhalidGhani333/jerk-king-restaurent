"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { useOrdering } from "./OrderingContext";
import { locations, type Location } from "@/data/locations";
import { cn, isOpenNow, todaysHours } from "@/lib/utils";
import { Button } from "@/components/ui/Button";

type Step = "location" | "restaurant" | "fulfillment" | "platform";
type Fulfillment = "pickup" | "delivery";

const STEPS: { id: Step; label: string }[] = [
  { id: "location", label: "Location" },
  { id: "restaurant", label: "Restaurant" },
  { id: "fulfillment", label: "Pickup / Delivery" },
  { id: "platform", label: "Platform" },
];

export function OrderModal() {
  const { isOpen, presetLocationId, closeOrdering } = useOrdering();
  const [step, setStep] = useState<Step>("location");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<Location | null>(null);
  const [fulfillment, setFulfillment] = useState<Fulfillment | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  // Resets the multi-step flow to match the location the caller opened the
  // modal with; runs once per open, driven by the isOpen/preset props.
  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(() => {
    if (isOpen) {
      const preset = presetLocationId
        ? locations.find((l) => l.id === presetLocationId)
        : null;
      if (preset) {
        setSelected(preset);
        setStep("restaurant");
      } else {
        setSelected(null);
        setStep("location");
      }
      setFulfillment(null);
      setQuery("");
      document.body.style.overflow = "hidden";
      requestAnimationFrame(() => closeBtnRef.current?.focus());
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen, presetLocationId]);
  /* eslint-enable react-hooks/set-state-in-effect */

  useEffect(() => {
    if (!isOpen) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        closeOrdering();
        return;
      }
      if (e.key === "Tab" && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
          'button, a[href], input, [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, closeOrdering]);

  const filtered = locations.filter((l) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
      l.city.toLowerCase().includes(q) ||
      l.name.toLowerCase().includes(q) ||
      l.postalCode.toLowerCase().replace(/\s/g, "").includes(q.replace(/\s/g, ""))
    );
  });

  const stepIndex = STEPS.findIndex((s) => s.id === step);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-end justify-center sm:items-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          <motion.div
            className="absolute inset-0 bg-ink/70 backdrop-blur-sm"
            onClick={closeOrdering}
            aria-hidden
          />
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="order-modal-title"
            className="relative flex max-h-[92vh] w-full max-w-lg flex-col overflow-hidden rounded-t-[4px] bg-cream sm:rounded-[4px]"
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 20, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="flex items-center justify-between border-b border-charcoal/10 px-5 py-4 sm:px-6">
              <div>
                <p
                  id="order-modal-title"
                  className="font-display text-lg font-extrabold uppercase tracking-tight"
                >
                  Order Online
                </p>
                <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-charcoal/50">
                  Step {stepIndex + 1} of {STEPS.length} - {STEPS[stepIndex].label}
                </p>
              </div>
              <button
                ref={closeBtnRef}
                onClick={closeOrdering}
                aria-label="Close ordering dialog"
                className="flex h-10 w-10 items-center justify-center rounded-[4px] text-charcoal/70 transition hover:bg-charcoal/5 hover:text-charcoal"
              >
                <X size={18} strokeWidth={2} aria-hidden />
              </button>
            </div>

            <div className="flex gap-1 px-5 pt-4 sm:px-6" aria-hidden>
              {STEPS.map((s, i) => (
                <span
                  key={s.id}
                  className={cn(
                    "h-1 flex-1 rounded-full transition-colors",
                    i <= stepIndex ? "bg-green" : "bg-charcoal/10"
                  )}
                />
              ))}
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-5 sm:px-6">
              {step === "location" && (
                <div>
                  <label htmlFor="order-search" className="sr-only">
                    Search by city or postal code
                  </label>
                  <input
                    id="order-search"
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search city or postal / ZIP"
                    className="mb-4 w-full rounded-[4px] border border-charcoal/20 bg-white/60 px-4 py-3 font-body text-sm outline-none placeholder:text-charcoal/40 focus-visible:border-gold"
                  />
                  <ul className="flex flex-col gap-2">
                    {filtered.map((loc) => (
                      <li key={loc.id}>
                        <button
                          onClick={() => {
                            setSelected(loc);
                            setStep("restaurant");
                          }}
                          className="flex w-full items-center justify-between gap-3 rounded-[4px] border border-charcoal/10 bg-white/40 px-4 py-3.5 text-left transition hover:border-green hover:bg-green/5"
                        >
                          <span>
                            <span className="block font-body text-sm font-semibold">
                              {loc.name}
                            </span>
                            <span className="block font-mono text-[11px] text-charcoal/50">
                              {loc.city}, {loc.region}
                            </span>
                          </span>
                          <span
                            className={cn(
                              "font-mono text-[10px] uppercase tracking-[0.08em]",
                              isOpenNow(loc.hours) ? "text-green" : "text-charcoal/40"
                            )}
                          >
                            {isOpenNow(loc.hours) ? "Open" : "Closed"}
                          </span>
                        </button>
                      </li>
                    ))}
                    {filtered.length === 0 && (
                      <li className="py-6 text-center font-body text-sm text-charcoal/50">
                        No locations match &ldquo;{query}&rdquo;.
                      </li>
                    )}
                  </ul>
                </div>
              )}

              {step === "restaurant" && selected && (
                <div>
                  <div className="mb-5 rounded-[4px] border border-charcoal/10 bg-white/40 p-4">
                    <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-gold">
                      {String(selected.chainIndex).padStart(2, "0")} / Selected
                    </p>
                    <p className="mt-1 font-display text-xl font-extrabold">
                      {selected.name}
                    </p>
                    <p className="mt-1 font-body text-sm text-charcoal/70">
                      {selected.address}, {selected.city}, {selected.region}
                    </p>
                    <p className="mt-2 font-mono text-xs text-charcoal/50">
                      Today: {todaysHours(selected.hours)}
                    </p>
                  </div>
                  <div className="flex gap-3">
                    <Button
                      variant="outline"
                      size="sm"
                      className="flex-1"
                      onClick={() => setStep("location")}
                    >
                      Change
                    </Button>
                    <Button
                      variant="dark"
                      size="sm"
                      className="flex-1"
                      onClick={() => setStep("fulfillment")}
                    >
                      Confirm
                    </Button>
                  </div>
                </div>
              )}

              {step === "fulfillment" && (
                <div className="grid grid-cols-2 gap-3">
                  {(["pickup", "delivery"] as Fulfillment[]).map((f) => (
                    <button
                      key={f}
                      onClick={() => {
                        setFulfillment(f);
                        setStep("platform");
                      }}
                      className="flex min-h-[104px] flex-col items-center justify-center gap-2 rounded-[4px] border border-charcoal/15 bg-white/40 px-4 py-6 text-center transition hover:border-green hover:bg-green/5"
                    >
                      <span className="font-display text-base font-extrabold uppercase">
                        {f}
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-charcoal/50">
                        {f === "pickup" ? "Ready in ~15 min" : "30–45 min"}
                      </span>
                    </button>
                  ))}
                </div>
              )}

              {step === "platform" && selected && (
                <div>
                  <p className="mb-4 font-body text-sm text-charcoal/60">
                    Continue to a delivery partner to place your {fulfillment} order
                    from {selected.name}.
                  </p>
                  <ul className="flex flex-col gap-2">
                    {selected.orderingPlatforms.map((p) => (
                      <li key={p.name}>
                        <a
                          href={p.url}
                          onClick={(e) => e.preventDefault()}
                          className="flex items-center justify-between rounded-[4px] border border-charcoal/15 bg-white/40 px-4 py-4 font-body text-sm font-semibold transition hover:border-ember hover:bg-ember/5"
                        >
                          {p.name}
                          <span aria-hidden className="font-mono text-xs">
                            →
                          </span>
                        </a>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.1em] text-charcoal/35">
                    Demo only - no live ordering integration
                  </p>
                </div>
              )}
            </div>

            {step !== "location" && (
              <div className="border-t border-charcoal/10 px-5 py-3 sm:px-6">
                <button
                  onClick={() => {
                    if (step === "restaurant") setStep("location");
                    if (step === "fulfillment") setStep("restaurant");
                    if (step === "platform") setStep("fulfillment");
                  }}
                  className="font-mono text-xs uppercase tracking-[0.1em] text-charcoal/50 transition hover:text-charcoal"
                >
                  ← Back
                </button>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

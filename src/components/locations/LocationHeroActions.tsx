"use client";

import { useEffect, useState } from "react";
import { isOpenNow, todaysHours, type DayHours } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { useOrdering } from "@/components/ordering/OrderingContext";
import { cn } from "@/lib/utils";

export function LocationHeroActions({
  locationId,
  hours,
}: {
  locationId: string;
  hours: DayHours[];
}) {
  const { openOrdering } = useOrdering();
  const [open, setOpen] = useState<boolean | null>(null);

  useEffect(() => {
    // Synchronizes displayed status with the browser's wall clock; must
    // run client-side to avoid baking build-time status into static HTML.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setOpen(isOpenNow(hours));
  }, [hours]);

  return (
    <div className="flex flex-wrap items-center gap-5">
      <Button variant="ember" size="lg" onClick={() => openOrdering(locationId)}>
        Order Online
      </Button>
      {open !== null && (
        <span
          className={cn(
            "font-mono text-xs uppercase tracking-[0.1em]",
            open ? "text-green" : "text-cream/50"
          )}
        >
          ● {open ? "Open now" : "Closed"} - {todaysHours(hours)}
        </span>
      )}
    </div>
  );
}

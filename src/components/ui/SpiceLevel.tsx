import { cn } from "@/lib/utils";
import type { SpiceLevel as SpiceLevelType } from "@/data/menu";

const LABELS: Record<SpiceLevelType, string> = {
  0: "No heat",
  1: "Mild",
  2: "Medium",
  3: "Hot",
};

export function SpiceLevel({
  level,
  className,
}: {
  level: SpiceLevelType;
  className?: string;
}) {
  if (level === 0) return null;
  return (
    <div
      className={cn("flex items-center gap-1.5", className)}
      aria-label={`Spice level: ${LABELS[level]}`}
    >
      <span className="flex items-center gap-0.5" aria-hidden>
        {[1, 2, 3].map((n) => (
          <span
            key={n}
            className={cn(
              "h-1.5 w-1.5 rounded-full",
              n <= level ? "bg-ember" : "bg-charcoal/15"
            )}
          />
        ))}
      </span>
      <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-charcoal/50">
        {LABELS[level]}
      </span>
    </div>
  );
}

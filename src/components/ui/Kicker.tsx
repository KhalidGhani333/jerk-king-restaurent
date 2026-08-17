import { cn } from "@/lib/utils";

export function Kicker({
  index,
  label,
  className,
  light,
}: {
  index?: string;
  label: string;
  className?: string;
  light?: boolean;
}) {
  return (
    <div
      className={cn(
        "flex items-center gap-3 font-mono text-xs uppercase tracking-[0.18em]",
        light ? "text-cream/60" : "text-charcoal/50",
        className
      )}
    >
      {index && <span className="text-gold">{index}</span>}
      <span
        aria-hidden
        className={cn("h-px w-8", light ? "bg-cream/30" : "bg-charcoal/25")}
      />
      <span>{label}</span>
    </div>
  );
}

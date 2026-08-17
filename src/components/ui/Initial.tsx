import { cn } from "@/lib/utils";

export function Initial({ name, className }: { name: string; className?: string }) {
  return (
    <span
      aria-hidden
      className={cn(
        "flex shrink-0 items-center justify-center rounded-full bg-charcoal font-display font-bold text-gold",
        className
      )}
    >
      {name.charAt(0)}
    </span>
  );
}

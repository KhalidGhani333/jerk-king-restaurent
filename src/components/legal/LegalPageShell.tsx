import { Kicker } from "@/components/ui/Kicker";
import type { ReactNode } from "react";

export function LegalPageShell({
  label,
  title,
  children,
}: {
  label: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="edge max-w-2xl py-24 sm:py-28">
      <Kicker label={label} />
      <h1 className="mt-5 font-display text-4xl font-extrabold uppercase leading-[0.95] tracking-tight sm:text-5xl">
        {title}
      </h1>
      <div className="mt-8 font-body text-base leading-relaxed text-charcoal/65">
        {children}
      </div>
    </div>
  );
}

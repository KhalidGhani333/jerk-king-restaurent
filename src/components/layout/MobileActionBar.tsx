"use client";

import Link from "next/link";
import { ShoppingBag, MapPin } from "lucide-react";
import { useOrdering } from "@/components/ordering/OrderingContext";

export function MobileActionBar() {
  const { openOrdering } = useOrdering();

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 flex border-t border-charcoal/10 bg-cream/95 backdrop-blur-md lg:hidden [padding-bottom:env(safe-area-inset-bottom)]">
      <button
        onClick={() => openOrdering()}
        className="flex flex-1 items-center justify-center gap-2 border-r border-charcoal/10 bg-ember py-4 font-mono text-xs font-medium uppercase tracking-[0.12em] text-cream active:bg-ember-dark"
      >
        <ShoppingBag size={16} strokeWidth={1.8} aria-hidden />
        Order
      </button>
      <Link
        href="/locations"
        className="flex flex-1 items-center justify-center gap-2 py-4 font-mono text-xs font-medium uppercase tracking-[0.12em] text-charcoal active:bg-charcoal/5"
      >
        <MapPin size={16} strokeWidth={1.8} aria-hidden />
        Locations
      </Link>
    </div>
  );
}

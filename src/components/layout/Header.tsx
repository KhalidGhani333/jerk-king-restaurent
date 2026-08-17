"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { useOrdering } from "@/components/ordering/OrderingContext";

const NAV_LINKS = [
  { href: "/menu", label: "Menu" },
  { href: "/locations", label: "Locations" },
  { href: "/catering", label: "Catering" },
  { href: "/journey", label: "Our Journey" },
  { href: "/franchising", label: "Franchising" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { openOrdering } = useOrdering();

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 64);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const transparent = isHome && !scrolled && !menuOpen;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-colors duration-300",
        transparent
          ? "bg-transparent"
          : "border-b border-charcoal/10 bg-cream/95 backdrop-blur-md"
      )}
    >
      <div className="edge flex h-16 items-center justify-between sm:h-20">
        <Link href="/" className="shrink-0" aria-label="Jerk King - Home">
          <Image
            src="/logo.png"
            alt="Jerk King"
            width={433}
            height={131}
            priority
            className="h-9 w-auto sm:h-11"
          />
        </Link>

        <nav
          aria-label="Primary"
          className="hidden items-center gap-8 lg:flex"
        >
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "font-mono text-xs uppercase tracking-[0.1em] transition-colors",
                transparent
                  ? "text-cream/80 hover:text-cream"
                  : "text-charcoal/70 hover:text-charcoal"
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-4 lg:flex">
          <Link
            href="/locations"
            className={cn(
              "font-mono text-xs uppercase tracking-[0.1em] transition-colors",
              transparent
                ? "text-cream/80 hover:text-cream"
                : "text-charcoal/70 hover:text-charcoal"
            )}
          >
            Find a Location
          </Link>
          <Button variant="ember" size="sm" onClick={() => openOrdering()}>
            Order Online
          </Button>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <Button variant="ember" size="sm" onClick={() => openOrdering()}>
            Order
          </Button>
          <button
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((v) => !v)}
            className={cn(
              "flex h-10 w-10 items-center justify-center rounded-[4px] transition-colors",
              transparent ? "text-cream" : "text-charcoal"
            )}
          >
            {menuOpen ? (
              <X size={22} strokeWidth={1.8} aria-hidden />
            ) : (
              <Menu size={22} strokeWidth={1.8} aria-hidden />
            )}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-nav"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="border-t border-charcoal/10 bg-cream lg:hidden"
          >
            <nav aria-label="Mobile" className="edge flex flex-col py-4">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="border-b border-charcoal/10 py-4 font-display text-xl font-extrabold uppercase tracking-tight text-charcoal last:border-b-0"
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/locations"
                onClick={() => setMenuOpen(false)}
                className="pt-4 font-mono text-xs uppercase tracking-[0.1em] text-charcoal/60"
              >
                Find a Location →
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

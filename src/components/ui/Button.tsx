import Link from "next/link";
import { cn } from "@/lib/utils";
import type { ButtonHTMLAttributes, AnchorHTMLAttributes } from "react";

type Variant = "ember" | "dark" | "cream" | "outline" | "ghost";
type Size = "md" | "lg" | "sm";

const variants: Record<Variant, string> = {
  ember:
    "bg-ember text-cream hover:bg-ember-dark focus-visible:outline-cream",
  dark: "bg-charcoal text-cream hover:bg-ink",
  cream: "bg-cream text-charcoal hover:bg-cream-dim",
  outline:
    "border border-current bg-transparent hover:bg-charcoal/5",
  ghost: "bg-transparent hover:bg-charcoal/5",
};

const sizes: Record<Size, string> = {
  sm: "px-4 py-2 text-xs",
  md: "px-6 py-3.5 text-sm",
  lg: "px-8 py-4.5 text-sm",
};

const base =
  "group inline-flex items-center justify-center gap-2 font-mono uppercase tracking-[0.1em] font-medium transition-colors duration-200 rounded-[4px] disabled:opacity-40 disabled:pointer-events-none whitespace-nowrap";

interface CommonProps {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: React.ReactNode;
}

type ButtonAsButton = CommonProps &
  ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined };

type ButtonAsLink = CommonProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };

export function Button({
  variant = "dark",
  size = "md",
  className,
  children,
  ...props
}: ButtonAsButton | ButtonAsLink) {
  const classes = cn(base, variants[variant], sizes[size], className);

  if ("href" in props && props.href) {
    const { href, ...rest } = props as AnchorHTMLAttributes<HTMLAnchorElement> & {
      href: string;
    };
    return (
      <Link href={href} className={classes} {...rest}>
        {children}
      </Link>
    );
  }

  return (
    <button className={classes} {...(props as ButtonHTMLAttributes<HTMLButtonElement>)}>
      {children}
    </button>
  );
}

import Image from "next/image";
import { cn } from "@/lib/utils";
import type { Photo as PhotoData } from "@/lib/images";

interface PhotoProps {
  photo: PhotoData;
  className?: string;
  sizes?: string;
  priority?: boolean;
  zoomOnHover?: boolean;
  overlay?: "none" | "bottom" | "full" | "top";
  grain?: boolean;
}

export function Photo({
  photo,
  className,
  sizes = "100vw",
  priority,
  zoomOnHover,
  overlay = "none",
  grain,
}: PhotoProps) {
  return (
    <div className={cn("relative overflow-hidden bg-charcoal", className)}>
      <Image
        src={photo.src}
        alt={photo.alt}
        fill
        priority={priority}
        loading={priority ? undefined : "lazy"}
        sizes={sizes}
        style={photo.focus ? { objectPosition: photo.focus } : undefined}
        className={cn(
          "object-cover",
          zoomOnHover && "transition-transform duration-700 ease-out group-hover:scale-[1.06]"
        )}
      />
      {grain && (
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-[0.12] mix-blend-overlay"
          style={{
            backgroundImage:
              "repeating-linear-gradient(135deg, rgba(247,241,230,0.6) 0px, rgba(247,241,230,0.6) 1px, transparent 1px, transparent 14px)",
          }}
        />
      )}
      {overlay === "bottom" && (
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent" />
      )}
      {overlay === "top" && (
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-ink/70 via-transparent to-transparent" />
      )}
      {overlay === "full" && (
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink via-ink/45 to-ink/10" />
      )}
    </div>
  );
}

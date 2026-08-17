import { socialPosts, socialHandle } from "@/data/social";
import { Photo } from "@/components/ui/Photo";
import { Kicker } from "@/components/ui/Kicker";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

const SPANS = [
  "lg:col-span-2 lg:row-span-2",
  "lg:col-span-1 lg:row-span-1",
  "lg:col-span-1 lg:row-span-1",
  "lg:col-span-1 lg:row-span-2",
  "lg:col-span-1 lg:row-span-1",
  "lg:col-span-1 lg:row-span-1",
];

export function SocialGrid() {
  return (
    <section className="bg-cream py-20 sm:py-28">
      <div className="edge flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <Kicker index="10" label="Follow Along" />
        <a
          href="#"
          className="font-display text-xl font-extrabold uppercase tracking-tight transition hover:text-green sm:text-2xl"
        >
          {socialHandle}
        </a>
      </div>

      <div className="edge mt-8 grid grid-cols-2 gap-3 sm:mt-10 lg:auto-rows-[160px] lg:grid-cols-4">
        {socialPosts.map((post, i) => (
          <Reveal key={post.caption} delay={i * 0.04} className={cn("group", SPANS[i % SPANS.length])}>
            <a href="#" data-cursor="View" className="relative block h-full w-full overflow-hidden">
              <Photo
                photo={post.photo}
                zoomOnHover
                className="aspect-square h-full w-full lg:aspect-auto"
                sizes="(min-width: 1024px) 25vw, 50vw"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              <span className="pointer-events-none absolute bottom-3 left-3 font-mono text-[10px] uppercase tracking-[0.08em] text-cream opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                {post.caption}
              </span>
            </a>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

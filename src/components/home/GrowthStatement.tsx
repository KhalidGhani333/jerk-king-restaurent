import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";
import { Kicker } from "@/components/ui/Kicker";
import { photos } from "@/lib/images";

const CARDS = [
  {
    tag: "The Origin",
    heading: "Born in Toronto.",
    photo: photos.growthStorefront,
    large: true,
  },
  {
    tag: "The Growth",
    heading: "Growing across North America.",
    photo: photos.franchiseCrowd,
  },
  {
    tag: "The Flavour",
    heading: "Rooted in Caribbean flavour.",
    photo: photos.growthFire,
  },
];

function StoryCard({
  card,
  className,
}: {
  card: (typeof CARDS)[number];
  className?: string;
}) {
  return (
    <article className={`group relative overflow-hidden ${className ?? ""}`}>
      <Photo
        photo={card.photo}
        zoomOnHover
        overlay="bottom"
        className="absolute inset-0 h-full w-full"
        sizes="(min-width: 1024px) 45vw, 90vw"
      />
      <div className="relative flex h-full flex-col justify-end p-4 sm:p-5">
        <span className="w-fit rounded-[4px] bg-gold px-2 py-1 font-mono text-[10px] uppercase tracking-[0.08em] text-ink">
          {card.tag}
        </span>
        <h3 className="mt-3 max-w-[16ch] font-display text-xl font-extrabold uppercase leading-[0.95] tracking-tight text-cream sm:text-2xl">
          {card.heading}
        </h3>
      </div>
    </article>
  );
}

export function GrowthStatement() {
  const [large, ...rest] = CARDS;

  return (
    <section className="bg-cream py-16 sm:py-20">
      <div className="edge">
        <Kicker index="05" label="Where We Come From" />
      </div>

      <div className="edge mt-8 grid grid-cols-1 gap-3 sm:mt-10 lg:grid-cols-2 lg:grid-rows-2">
        <Reveal className="lg:row-span-2">
          <StoryCard card={large} className="aspect-[4/3] lg:aspect-auto lg:h-full" />
        </Reveal>
        {rest.map((card, i) => (
          <Reveal key={card.heading} delay={(i + 1) * 0.08}>
            <StoryCard card={card} className="aspect-[16/9] lg:h-full" />
          </Reveal>
        ))}
      </div>
    </section>
  );
}

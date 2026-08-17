import { reviews } from "@/data/reviews";
import { StarRating } from "@/components/ui/StarRating";
import { Kicker } from "@/components/ui/Kicker";
import { Reveal } from "@/components/ui/Reveal";
import { Photo } from "@/components/ui/Photo";
import { cn } from "@/lib/utils";

export function ReviewsSection() {
  const [dominant, ...rest] = reviews;

  return (
    <section className="bg-cream py-20 sm:py-28">
      <div className="edge">
        <Kicker index="08" label="What People Say" />
      </div>

      <div className="edge mt-10 grid gap-6 sm:mt-14 lg:grid-cols-5 lg:gap-8">
        <Reveal className="lg:col-span-3">
          <figure className="flex h-full flex-col justify-between border border-charcoal/10 bg-white/50 p-8 sm:p-10">
            <div>
              <StarRating rating={dominant.rating} />
              <blockquote className="mt-6 font-display text-2xl font-medium leading-tight tracking-tight sm:text-3xl lg:text-4xl">
                &ldquo;{dominant.quote}&rdquo;
              </blockquote>
            </div>
            <figcaption className="mt-10 flex items-center gap-4">
              <Photo
                photo={dominant.photo}
                className="h-14 w-14 shrink-0"
                sizes="56px"
              />
              <span className="font-mono text-xs uppercase tracking-[0.1em] text-charcoal/50">
                {dominant.name} - {dominant.locationCity}
              </span>
            </figcaption>
          </figure>
        </Reveal>

        <div className="flex flex-col gap-6 lg:col-span-2">
          {rest.map((review, i) => (
            <Reveal key={review.name} delay={0.1 + i * 0.08} className={cn(i === 1 && "lg:mt-10")}>
              <figure className="flex h-full flex-col justify-between border border-charcoal/10 bg-white/40 p-6 sm:p-7">
                <div>
                  <StarRating rating={review.rating} />
                  <blockquote className="mt-4 font-display text-lg font-medium leading-snug tracking-tight">
                    &ldquo;{review.quote}&rdquo;
                  </blockquote>
                </div>
                <figcaption className="mt-6 flex items-center gap-3">
                  <Photo photo={review.photo} className="h-10 w-10 shrink-0" sizes="40px" />
                  <span className="font-mono text-xs uppercase tracking-[0.1em] text-charcoal/50">
                    {review.name} - {review.locationCity}
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

import { Photo } from "@/components/ui/Photo";
import { Kicker } from "@/components/ui/Kicker";
import { Button } from "@/components/ui/Button";
import { photos } from "@/lib/images";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[70vh] flex-col justify-center overflow-hidden bg-ink text-cream">
      <Photo
        photo={photos.notFoundFire}
        priority
        overlay="full"
        className="absolute inset-0 h-full w-full"
        sizes="100vw"
      />
      <div className="edge relative py-24">
        <Kicker index="404" label="Page Not Found" light />
        <h1 className="mt-5 max-w-2xl font-display text-[clamp(2.5rem,8vw,6rem)] font-extrabold uppercase leading-[0.92] tracking-tight text-balance">
          This one fell off the grill
        </h1>
        <p className="mt-5 max-w-md font-body text-base leading-relaxed text-cream/70">
          The page you&rsquo;re looking for doesn&rsquo;t exist, or has moved.
          Let&rsquo;s get you back to something good.
        </p>
        <div className="mt-9 flex flex-wrap items-center gap-3 sm:gap-4">
          <Button variant="ember" size="lg" href="/">
            Back to Home
          </Button>
          <Button variant="outline" size="lg" href="/locations" className="text-cream">
            Find a Location
          </Button>
          <Button variant="ghost" size="lg" href="/menu" className="text-cream/80 hover:text-cream">
            View Menu →
          </Button>
        </div>
      </div>
    </section>
  );
}

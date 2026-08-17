const PHRASES = [
  "Charcoal-Grilled Daily",
  "Family Recipes",
  "Made Fresh Daily",
  "Options For Everyone",
];

function TickerContent() {
  return (
    <div className="flex shrink-0 items-center gap-10 pr-10">
      {PHRASES.map((phrase) => (
        <span key={phrase} className="flex items-center gap-10 whitespace-nowrap">
          <span className="font-display text-2xl font-extrabold uppercase tracking-tight sm:text-3xl">
            {phrase}
          </span>
          <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-ink" />
        </span>
      ))}
    </div>
  );
}

export function BrandTicker() {
  return (
    <div className="overflow-hidden border-y border-ink/10 bg-gold py-4 text-ink">
      <div className="flex w-max animate-marquee">
        <TickerContent />
        <div aria-hidden="true">
          <TickerContent />
        </div>
      </div>
    </div>
  );
}

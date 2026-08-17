"use client";

export function OrderingPlatformLinks({
  platforms,
}: {
  platforms: { name: string; url: string }[];
}) {
  return (
    <ul className="mt-6 flex flex-col gap-2">
      {platforms.map((p) => (
        <li key={p.name}>
          <a
            href={p.url}
            onClick={(e) => e.preventDefault()}
            className="flex items-center justify-between rounded-[4px] border border-charcoal/15 px-4 py-3.5 font-body text-sm font-semibold transition hover:border-green hover:bg-green/5"
          >
            {p.name}
            <span aria-hidden className="font-mono text-xs">
              →
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}

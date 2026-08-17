export function StarRating({ rating = 5 }: { rating?: number }) {
  return (
    <div
      className="flex items-center gap-1 text-gold"
      role="img"
      aria-label={`${rating} out of 5 stars`}
    >
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          aria-hidden
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill={i < rating ? "currentColor" : "none"}
          stroke="currentColor"
          strokeWidth={1.5}
        >
          <path d="M12 2.5l2.9 6.05 6.6.85-4.85 4.6 1.3 6.6L12 17.5l-5.95 3.1 1.3-6.6-4.85-4.6 6.6-.85z" />
        </svg>
      ))}
    </div>
  );
}

/** Compact star row — falls back to a single star + numeric rating in tight spaces. */
export function RatingStars({
  rating,
  reviewCount,
  size = "sm",
  className,
}: {
  rating: number;
  reviewCount?: number;
  size?: "sm" | "md";
  className?: string;
}) {
  const stars = Array.from({ length: 5 }, (_, index) => index < Math.round(rating));

  return (
    <span
      className={`inline-flex items-center gap-1 ${className ?? ""}`}
      aria-label={`Rated ${rating} out of 5${reviewCount ? ` from ${reviewCount} reviews` : ""}`}
    >
      <span className="flex" aria-hidden="true">
        {stars.map((filled, index) => (
          <svg
            key={index}
            className={`${size === "sm" ? "size-3.5" : "size-4"} ${filled ? "text-gold" : "text-border-strong"}`}
            viewBox="0 0 20 20"
            fill="currentColor"
          >
            <path d="m10 1.6 2.5 5.2 5.7.8-4.1 4 1 5.7L10 14.6l-5.1 2.7 1-5.7-4.1-4 5.7-.8Z" />
          </svg>
        ))}
      </span>
      <span className={`${size === "sm" ? "text-xs" : "text-sm"} font-medium text-text`}>
        {rating.toFixed(1)}
      </span>
      {typeof reviewCount === "number" && (
        <span className={`${size === "sm" ? "text-xs" : "text-sm"} text-subtle`}>
          ({reviewCount})
        </span>
      )}
    </span>
  );
}

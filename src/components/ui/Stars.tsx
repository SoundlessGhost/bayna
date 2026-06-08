import { cn } from "@/lib/utils";

export function Stars({
  rating,
  count,
  className,
}: {
  rating: number;
  count?: number;
  className?: string;
}) {
  const full = Math.round(rating);
  return (
    <span className={cn("inline-flex items-center gap-1", className)}>
      <span className="inline-flex">
        {[1, 2, 3, 4, 5].map((i) => (
          <svg
            key={i}
            viewBox="0 0 20 20"
            className={cn("h-3.5 w-3.5", i <= full ? "text-rating" : "text-border")}
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M10 1.6l2.5 5.2 5.7.8-4.1 4 1 5.7L10 14.9l-5.1 2.7 1-5.7-4.1-4 5.7-.8z" />
          </svg>
        ))}
      </span>
      <span className="text-xs text-muted">
        {rating.toFixed(1)}
        {count != null ? ` (${count})` : ""}
      </span>
    </span>
  );
}

import { cn } from "@/lib/utils";

/** Product search — plain GET form (works without JS) → /search?q=… */
export function SearchBar({
  className,
  defaultValue,
}: {
  className?: string;
  defaultValue?: string;
}) {
  return (
    <form action="/search" role="search" className={cn("relative", className)}>
      <input
        type="search"
        name="q"
        defaultValue={defaultValue}
        placeholder="Search products…"
        aria-label="Search products"
        className="w-full rounded-full border border-border bg-surface py-2.5 pl-4 pr-12 text-sm outline-none transition-colors focus:border-brand focus:bg-background"
      />
      <button
        type="submit"
        aria-label="Search"
        className="absolute right-1 top-1/2 flex h-8 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-brand text-white hover:bg-brand-dark"
      >
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5" />
        </svg>
      </button>
    </form>
  );
}

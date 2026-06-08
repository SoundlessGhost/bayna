import { cn } from "@/lib/utils";

/**
 * Bayna brand wordmark — "বায়না" in the Baloo Da 2 Bengali display font.
 * Size via text utilities (e.g. `text-2xl`), color via text color (default brand).
 * Swap for the client's logo image once dropped in /public/brand.
 */
export function Logo({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "font-brand font-extrabold leading-none tracking-tight text-brand",
        className,
      )}
      aria-label="Bayna"
    >
      বায়না
    </span>
  );
}

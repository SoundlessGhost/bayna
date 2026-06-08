import Link from "next/link";
import { categories } from "@/data/categories";
import { cn } from "@/lib/utils";

/** Category filter pills. `active` = current category slug ("" for All). */
export function ShopFilter({ active = "" }: { active?: string }) {
  const items = [
    { slug: "", name: "All", href: "/shop" },
    ...categories.map((c) => ({ slug: c.slug, name: c.name, href: `/shop/${c.slug}` })),
  ];

  return (
    <div className="flex flex-wrap gap-2">
      {items.map((i) => {
        const isActive = active === i.slug;
        return (
          <Link
            key={i.href}
            href={i.href}
            aria-current={isActive ? "page" : undefined}
            className={cn(
              "rounded-full border px-4 py-2 text-sm transition-colors",
              isActive
                ? "border-brand bg-brand text-white"
                : "border-border text-foreground hover:bg-surface",
            )}
          >
            {i.name}
          </Link>
        );
      })}
    </div>
  );
}

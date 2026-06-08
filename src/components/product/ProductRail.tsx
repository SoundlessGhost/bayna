import Link from "next/link";
import type { Product } from "@/types";
import { Section } from "@/components/ui/Section";
import { ProductCard } from "./ProductCard";

export function ProductRail({
  title,
  products,
  viewAllHref = "/shop",
  className,
  limit = 5,
}: {
  title: string;
  products: Product[];
  viewAllHref?: string;
  className?: string;
  limit?: number;
}) {
  if (products.length === 0) return null;

  return (
    <Section className={className}>
      <div className="flex items-end justify-between gap-4">
        <h2 className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">
          {title}
        </h2>
        <Link
          href={viewAllHref}
          className="shrink-0 text-sm font-medium text-brand hover:underline"
        >
          View all →
        </Link>
      </div>
      <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-5">
        {products.slice(0, limit).map((p) => (
          <ProductCard key={p.slug} product={p} />
        ))}
      </div>
    </Section>
  );
}

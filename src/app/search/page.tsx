import type { Metadata } from "next";
import { Section } from "@/components/ui/Section";
import { PageHeader } from "@/components/ui/PageHeader";
import { SearchBar } from "@/components/layout/SearchBar";
import { ProductGrid } from "@/components/product/ProductGrid";
import { searchProducts } from "@/data/products";

export const metadata: Metadata = {
  title: "Search",
  description: "Search products on Bayna.",
  robots: { index: false, follow: true },
};

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q = "" } = await searchParams;
  const query = q.trim();
  const results = query ? searchProducts(query) : [];

  return (
    <main className="flex-1">
      <Section>
        <PageHeader
          title={query ? `Search results` : "Search"}
          breadcrumbs={[{ label: "Home", href: "/" }, { label: "Search" }]}
        />

        <div className="mt-6 max-w-xl">
          <SearchBar defaultValue={query} />
        </div>

        {query && (
          <p className="mt-6 text-sm text-muted">
            {results.length} result{results.length !== 1 ? "s" : ""} for{" "}
            <span className="font-medium text-foreground">“{query}”</span>
          </p>
        )}

        <div className="mt-6">
          {query ? (
            <ProductGrid products={results} />
          ) : (
            <p className="text-muted">Type something above to search products.</p>
          )}
        </div>
      </Section>
    </main>
  );
}

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Section } from "@/components/ui/Section";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ShopFilter } from "@/components/product/ShopFilter";
import { ProductGrid } from "@/components/product/ProductGrid";
import { categories, getCategory } from "@/data/categories";
import { getProductsByCategory } from "@/data/products";

type Params = { category: string };

// Only the known categories exist — any other slug is a hard 404 (no soft 404).
export const dynamicParams = false;

export function generateStaticParams() {
  return categories.map((c) => ({ category: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { category } = await params;
  const cat = getCategory(category);
  if (!cat) return {};
  return {
    title: cat.name,
    description: cat.description,
    alternates: { canonical: `/shop/${cat.slug}` },
  };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { category } = await params;
  const cat = getCategory(category);
  if (!cat) notFound();

  const items = getProductsByCategory(cat.slug);

  return (
    <main className="flex-1">
      <Section>
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Shop", href: "/shop" },
            { label: cat.name },
          ]}
        />
        <div className="mt-4">
          <h1 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
            {cat.name}
          </h1>
          {cat.description && <p className="mt-2 text-muted">{cat.description}</p>}
        </div>
        <div className="mt-6">
          <ShopFilter active={cat.slug} />
        </div>
        <div className="mt-10">
          <ProductGrid products={items} />
        </div>
      </Section>
    </main>
  );
}

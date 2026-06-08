import type { Metadata } from "next";
import { Section } from "@/components/ui/Section";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ShopFilter } from "@/components/product/ShopFilter";
import { ProductGrid } from "@/components/product/ProductGrid";
import { products } from "@/data/products";

export const metadata: Metadata = {
  title: "Shop",
  description:
    "Browse all handcrafted wooden sunglasses, eyeglasses and accessories. Cash on delivery across Bangladesh.",
  alternates: { canonical: "/shop" },
};

export default function ShopPage() {
  return (
    <main className="flex-1">
      <Section>
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Shop" }]} />
        <div className="mt-4">
          <h1 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
            All products
          </h1>
          <p className="mt-2 text-muted">Handcrafted wooden eyewear.</p>
        </div>
        <div className="mt-6">
          <ShopFilter active="" />
        </div>
        <div className="mt-10">
          <ProductGrid products={products} />
        </div>
      </Section>
    </main>
  );
}

import { HomeBanner } from "@/components/home/HomeBanner";
import { ServicesStrip } from "@/components/home/ServicesStrip";
import { CategoryGrid } from "@/components/home/CategoryGrid";
import { ProductRail } from "@/components/product/ProductRail";
import { products, popularProducts, featuredProducts } from "@/data/products";

const flashDeals = products.filter(
  (p) => p.compareAtPrice && p.compareAtPrice > p.price,
);

export default function Home() {
  return (
    <main className="flex-1">
      <HomeBanner />
      <ServicesStrip />
      <CategoryGrid />
      <ProductRail title="Flash Deals" products={flashDeals} className="bg-surface" />
      <ProductRail title="Popular Now" products={popularProducts} />
      <ProductRail title="Top Picks" products={featuredProducts} className="bg-surface" />
    </main>
  );
}

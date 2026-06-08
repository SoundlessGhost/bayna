import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Stars } from "@/components/ui/Stars";
import { ProductGallery } from "@/components/product/ProductGallery";
import { ProductPurchase } from "@/components/product/ProductPurchase";
import { ProductGrid } from "@/components/product/ProductGrid";
import { products, getProduct } from "@/data/products";
import { getCategory } from "@/data/categories";
import { formatPrice, formatCompact } from "@/lib/utils";
import { JsonLd } from "@/components/ui/JsonLd";
import { productSchema, breadcrumbSchema } from "@/lib/schema";

type Params = { slug: string };

// Only the known products exist — any other slug is a hard 404 (no soft 404).
export const dynamicParams = false;

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return {};
  return {
    title: product.name,
    description: product.description,
    alternates: { canonical: `/product/${product.slug}` },
    openGraph: {
      title: product.name,
      description: product.description,
      images: [{ url: product.images[0] ?? "/products/placeholder.svg" }],
    },
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const cat = getCategory(product.category);
  const related = products
    .filter((p) => p.category === product.category && p.slug !== product.slug)
    .slice(0, 4);

  const discount =
    product.compareAtPrice && product.compareAtPrice > product.price
      ? Math.round((1 - product.price / product.compareAtPrice) * 100)
      : 0;

  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Shop", path: "/shop" },
    ...(cat ? [{ name: cat.name, path: `/shop/${cat.slug}` }] : []),
    { name: product.name, path: `/product/${product.slug}` },
  ];

  return (
    <main className="flex-1">
      <JsonLd data={[productSchema(product), breadcrumbSchema(crumbs)]} />
      <Container className="py-10 sm:py-14">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Shop", href: "/shop" },
            ...(cat ? [{ label: cat.name, href: `/shop/${cat.slug}` }] : []),
            { label: product.name },
          ]}
        />

        <div className="mt-6 grid gap-10 lg:grid-cols-2">
          <ProductGallery images={product.images} name={product.name} />

          <div>
            {cat && (
              <p className="text-sm uppercase tracking-widest text-brand">{cat.name}</p>
            )}
            <h1 className="mt-1 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
              {product.name}
            </h1>

            {(product.rating != null || product.sold != null) && (
              <div className="mt-2 flex flex-wrap items-center gap-3">
                {product.rating != null && (
                  <Stars rating={product.rating} count={product.ratingCount} />
                )}
                {product.sold != null && (
                  <span className="text-xs text-muted">
                    {formatCompact(product.sold)} sold
                  </span>
                )}
              </div>
            )}

            <div className="mt-3 flex items-center gap-3">
              <span className="text-2xl font-semibold text-brand">
                {formatPrice(product.price)}
              </span>
              {discount > 0 && product.compareAtPrice && (
                <>
                  <span className="text-lg text-muted line-through">
                    {formatPrice(product.compareAtPrice)}
                  </span>
                  <span className="rounded-md bg-sale px-1.5 py-0.5 text-xs font-semibold text-white">
                    -{discount}%
                  </span>
                </>
              )}
            </div>

            <p className="mt-5 text-muted">{product.description}</p>

            {product.features && product.features.length > 0 && (
              <ul className="mt-5 space-y-2">
                {product.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm">
                    <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0 text-brand" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                    {f}
                  </li>
                ))}
              </ul>
            )}

            <ProductPurchase product={product} />
          </div>
        </div>

        {related.length > 0 && (
          <section className="mt-20">
            <h2 className="font-display text-2xl font-semibold tracking-tight">
              You may also like
            </h2>
            <div className="mt-8">
              <ProductGrid products={related} />
            </div>
          </section>
        )}
      </Container>
    </main>
  );
}

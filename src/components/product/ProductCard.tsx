import Link from "next/link";
import Image from "next/image";
import type { Product } from "@/types";
import { formatPrice, formatCompact } from "@/lib/utils";
import { Stars } from "@/components/ui/Stars";
import { AddToCartButton } from "@/components/cart/AddToCartButton";

export function ProductCard({ product }: { product: Product }) {
  const img = product.images[0] ?? "/products/placeholder.svg";
  const discount =
    product.compareAtPrice && product.compareAtPrice > product.price
      ? Math.round((1 - product.price / product.compareAtPrice) * 100)
      : 0;

  return (
    <div className="group flex flex-col">
      <Link href={`/product/${product.slug}`} className="block">
        <div className="relative aspect-square overflow-hidden rounded-2xl border border-border bg-surface">
          {/* `unoptimized` while images are SVG placeholders; drop for raster photos. */}
          <Image
            src={img}
            alt={product.name}
            fill
            sizes="(min-width:1024px) 25vw, (min-width:640px) 33vw, 50vw"
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            unoptimized
          />
          {discount > 0 && (
            <span className="absolute left-2 top-2 rounded-md bg-sale px-1.5 py-0.5 text-xs font-semibold text-white">
              -{discount}%
            </span>
          )}
          {!product.inStock && (
            <span className="absolute right-2 top-2 rounded-full bg-foreground/80 px-2.5 py-1 text-xs font-medium text-white">
              Sold out
            </span>
          )}
        </div>
      </Link>

      <div className="mt-2 flex flex-1 flex-col">
        <Link
          href={`/product/${product.slug}`}
          className="line-clamp-2 text-sm font-medium text-foreground transition-colors hover:text-brand"
        >
          {product.name}
        </Link>

        {product.rating != null && (
          <div className="mt-1">
            <Stars rating={product.rating} count={product.ratingCount} />
          </div>
        )}

        <div className="mt-1 flex items-baseline gap-2">
          <span className="font-semibold text-brand">{formatPrice(product.price)}</span>
          {discount > 0 && product.compareAtPrice && (
            <span className="text-xs text-muted line-through">
              {formatPrice(product.compareAtPrice)}
            </span>
          )}
        </div>

        {product.sold != null && (
          <p className="mt-0.5 text-xs text-muted">{formatCompact(product.sold)} sold</p>
        )}

        <AddToCartButton product={product} className="mt-3 w-full" />
      </div>
    </div>
  );
}

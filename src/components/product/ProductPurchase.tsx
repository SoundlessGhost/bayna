"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { Product } from "@/types";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { useCart } from "@/lib/cart/CartContext";

/** Generic option selectors (Size/Color/…), quantity, Add to Cart / Buy Now. */
export function ProductPurchase({ product }: { product: Product }) {
  const options = product.options ?? [];
  const [selected, setSelected] = useState<Record<string, string>>(() =>
    Object.fromEntries(options.map((o) => [o.name, o.values[0]])),
  );
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const cart = useCart();
  const router = useRouter();

  function addToCart() {
    cart.add({
      slug: product.slug,
      name: product.name,
      price: product.price,
      image: product.images[0] ?? "/products/placeholder.svg",
      options: options.length ? selected : null,
      quantity: qty,
    });
  }

  return (
    <div className="mt-6 space-y-5">
      {options.map((opt) => (
        <div key={opt.name}>
          <p className="mb-2 text-sm font-medium">{opt.name}</p>
          <div className="flex flex-wrap gap-2">
            {opt.values.map((val) => (
              <button
                key={val}
                type="button"
                onClick={() => setSelected((s) => ({ ...s, [opt.name]: val }))}
                aria-pressed={selected[opt.name] === val}
                className={cn(
                  "h-10 min-w-10 rounded-lg border px-3 text-sm transition-colors",
                  selected[opt.name] === val
                    ? "border-brand bg-brand text-white"
                    : "border-border hover:bg-surface",
                )}
              >
                {val}
              </button>
            ))}
          </div>
        </div>
      ))}

      <div>
        <p className="mb-2 text-sm font-medium">Quantity</p>
        <div className="inline-flex items-center rounded-lg border border-border">
          <button type="button" onClick={() => setQty((q) => Math.max(1, q - 1))} className="h-10 w-10 text-lg hover:bg-surface" aria-label="Decrease quantity">
            −
          </button>
          <span className="w-10 text-center text-sm" aria-live="polite">
            {qty}
          </span>
          <button type="button" onClick={() => setQty((q) => Math.min(20, q + 1))} className="h-10 w-10 text-lg hover:bg-surface" aria-label="Increase quantity">
            +
          </button>
        </div>
      </div>

      {product.inStock ? (
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button
            size="lg"
            variant="outline"
            className="w-full sm:w-auto"
            onClick={() => {
              addToCart();
              setAdded(true);
              window.setTimeout(() => setAdded(false), 1200);
            }}
          >
            {added ? "Added to cart ✓" : "Add to cart"}
          </Button>
          <Button
            size="lg"
            className="w-full sm:w-auto"
            onClick={() => {
              addToCart();
              router.push("/checkout");
            }}
          >
            Buy now
          </Button>
        </div>
      ) : (
        <Button size="lg" className="w-full sm:w-auto" disabled>
          Out of stock
        </Button>
      )}
    </div>
  );
}

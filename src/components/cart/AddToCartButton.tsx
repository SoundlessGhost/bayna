"use client";

import { useState } from "react";
import type { Product } from "@/types";
import { Button } from "@/components/ui/Button";
import { useCart, type CartOptions } from "@/lib/cart/CartContext";

export function AddToCartButton({
  product,
  className,
  variant = "outline",
  label = "Add to cart",
}: {
  product: Product;
  className?: string;
  variant?: "primary" | "outline" | "ghost";
  label?: string;
}) {
  const cart = useCart();
  const [added, setAdded] = useState(false);

  if (!product.inStock) {
    return (
      <Button disabled variant="outline" size="sm" className={className}>
        Out of stock
      </Button>
    );
  }

  const defaultOptions: CartOptions = product.options?.length
    ? Object.fromEntries(product.options.map((o) => [o.name, o.values[0]]))
    : null;

  return (
    <Button
      variant={variant}
      size="sm"
      className={className}
      onClick={() => {
        cart.add({
          slug: product.slug,
          name: product.name,
          price: product.price,
          image: product.images[0] ?? "/products/placeholder.svg",
          options: defaultOptions,
          quantity: 1,
        });
        setAdded(true);
        window.setTimeout(() => setAdded(false), 1200);
      }}
    >
      {added ? "Added ✓" : label}
    </Button>
  );
}

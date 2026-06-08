"use client";

import Link from "next/link";
import { useCart } from "@/lib/cart/CartContext";

export function CartButton() {
  const { count, hydrated } = useCart();

  return (
    <Link
      href="/checkout"
      aria-label={`Checkout${hydrated && count > 0 ? ` (${count} items)` : ""}`}
      className="relative inline-flex h-10 w-10 items-center justify-center rounded-full text-foreground hover:bg-surface"
    >
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round">
        <path d="M6 6h15l-1.5 9h-12z" />
        <path d="M6 6 5 3H2" />
        <circle cx="9" cy="20" r="1.4" />
        <circle cx="18" cy="20" r="1.4" />
      </svg>
      {hydrated && count > 0 && (
        <span className="absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-brand px-1 text-xs font-medium text-white">
          {count}
        </span>
      )}
    </Link>
  );
}

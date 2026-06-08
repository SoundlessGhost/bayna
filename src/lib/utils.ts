import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { siteConfig } from "@/config/site";

/** Merge conditional class names, resolving Tailwind conflicts. */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

/** Format a BDT amount, e.g. 2500 -> "৳2,500". */
export function formatPrice(amount: number): string {
  return `${siteConfig.currencySymbol}${amount.toLocaleString("en-US")}`;
}

/** Compact number, e.g. 3500 -> "3.5K" (for sold counts). */
export function formatCompact(n: number): string {
  return new Intl.NumberFormat("en-US", {
    notation: "compact",
    maximumFractionDigits: 1,
  }).format(n);
}

/** Strip a phone string down to digits (for tel:/wa.me links). */
export function digitsOnly(value: string): string {
  return value.replace(/\D/g, "");
}

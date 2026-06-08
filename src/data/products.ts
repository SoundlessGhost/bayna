import type { Product } from "@/types";
import { getCategory } from "./categories";

// Generic placeholder until real product photos land (swap paths here later).
const PLACEHOLDER = "/products/placeholder.svg";

const TSHIRT_OPTIONS = [
  { name: "Size", values: ["S", "M", "L", "XL"] },
  { name: "Color", values: ["Black", "White", "Navy"] },
];
const CHOSMA_OPTIONS = [{ name: "Size", values: ["S", "M", "L"] }];

/**
 * File-based catalog (sample data across categories; replace names/prices/
 * images with the client's real products). Marketplace fields: rating, sold,
 * compareAtPrice are all optional per product.
 */
export const products: Product[] = [
  // ── T-Shirts ──────────────────────────────────────────────
  {
    slug: "classic-cotton-tshirt",
    name: "Classic Cotton T-Shirt",
    category: "t-shirt",
    price: 550,
    compareAtPrice: 800,
    description:
      "Soft 100% cotton t-shirt with a regular fit. Breathable and durable for everyday wear.",
    features: ["100% cotton", "Regular fit", "Pre-shrunk"],
    images: [PLACEHOLDER],
    options: TSHIRT_OPTIONS,
    rating: 4.6,
    ratingCount: 120,
    sold: 3500,
    featured: true,
    popular: true,
    inStock: true,
  },
  {
    slug: "graphic-print-tee",
    name: "Graphic Print Tee",
    category: "t-shirt",
    price: 650,
    description: "Bold graphic print on a comfortable cotton-blend tee.",
    features: ["Cotton blend", "Screen print", "Unisex"],
    images: [PLACEHOLDER],
    options: TSHIRT_OPTIONS,
    rating: 4.4,
    ratingCount: 88,
    sold: 1200,
    popular: true,
    inStock: true,
  },
  {
    slug: "polo-shirt",
    name: "Polo Shirt",
    category: "t-shirt",
    price: 850,
    compareAtPrice: 1100,
    description: "Classic piqué polo with a ribbed collar. Smart-casual staple.",
    features: ["Piqué knit", "Ribbed collar", "Two-button placket"],
    images: [PLACEHOLDER],
    options: TSHIRT_OPTIONS,
    rating: 4.7,
    ratingCount: 210,
    sold: 5400,
    featured: true,
    inStock: true,
  },
  {
    slug: "oversized-tee",
    name: "Oversized Tee",
    category: "t-shirt",
    price: 700,
    description: "Relaxed oversized fit with dropped shoulders.",
    features: ["Heavy cotton", "Oversized fit", "Dropped shoulders"],
    images: [PLACEHOLDER],
    options: TSHIRT_OPTIONS,
    rating: 4.3,
    ratingCount: 45,
    sold: 600,
    inStock: true,
  },

  // ── Books ─────────────────────────────────────────────────
  {
    slug: "the-silent-river",
    name: "The Silent River",
    category: "book",
    price: 320,
    description: "A sweeping novel about family, memory and a river that remembers.",
    features: ["Paperback", "352 pages", "Bengali"],
    images: [PLACEHOLDER],
    rating: 4.8,
    ratingCount: 340,
    sold: 2200,
    featured: true,
    popular: true,
    inStock: true,
  },
  {
    slug: "mindful-mornings",
    name: "Mindful Mornings",
    category: "book",
    price: 450,
    compareAtPrice: 600,
    description: "A practical guide to calmer, more focused mornings.",
    features: ["Paperback", "210 pages", "Self-help"],
    images: [PLACEHOLDER],
    rating: 4.5,
    ratingCount: 150,
    sold: 900,
    popular: true,
    inStock: true,
  },
  {
    slug: "the-startup-playbook",
    name: "The Startup Playbook",
    category: "book",
    price: 520,
    description: "Hands-on lessons for building a company from zero to launch.",
    features: ["Paperback", "288 pages", "Business"],
    images: [PLACEHOLDER],
    rating: 4.6,
    ratingCount: 75,
    sold: 410,
    inStock: true,
  },

  // ── Wooden Chosma ─────────────────────────────────────────
  {
    slug: "doel-sunglasses",
    name: "Doel Wooden Sunglasses",
    category: "wooden-chosma",
    price: 2500,
    compareAtPrice: 3000,
    description:
      "Handcrafted wooden sunglasses with UV400-protected lenses blocking 100% of UVA/UVB rays.",
    features: ["UV400 protection", "Natural wood frame", "Lightweight"],
    images: [PLACEHOLDER],
    options: CHOSMA_OPTIONS,
    rating: 4.7,
    ratingCount: 64,
    sold: 800,
    featured: true,
    popular: true,
    inStock: true,
  },
  {
    slug: "falcon-eyeglasses",
    name: "Falcon Wooden Frame",
    category: "wooden-chosma",
    price: 1800,
    description:
      "Wooden optical frame with anti-glare, blue-light filtering lenses for all-day comfort.",
    features: ["Blue-light filter", "Anti-glare", "Natural wood frame"],
    images: [PLACEHOLDER],
    options: CHOSMA_OPTIONS,
    rating: 4.5,
    ratingCount: 40,
    sold: 300,
    popular: true,
    inStock: true,
  },
  {
    slug: "macaw-sunglasses",
    name: "Macaw Wooden Sunglasses",
    category: "wooden-chosma",
    price: 2600,
    description: "Bold wooden sunglasses with polarized UV400 lenses.",
    features: ["Polarized", "UV400 protection", "Natural wood frame"],
    images: [PLACEHOLDER],
    options: CHOSMA_OPTIONS,
    rating: 4.6,
    ratingCount: 55,
    sold: 220,
    inStock: true,
  },
];

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getProductsByCategory(slug: string): Product[] {
  return products.filter((p) => p.category === slug);
}

export function searchProducts(query: string): Product[] {
  const t = query.trim().toLowerCase();
  if (!t) return [];
  return products.filter((p) => {
    const catName = getCategory(p.category)?.name.toLowerCase() ?? "";
    return (
      p.name.toLowerCase().includes(t) ||
      p.description.toLowerCase().includes(t) ||
      p.category.toLowerCase().includes(t) ||
      catName.includes(t)
    );
  });
}

export const featuredProducts = products.filter((p) => p.featured);
export const popularProducts = products.filter((p) => p.popular);

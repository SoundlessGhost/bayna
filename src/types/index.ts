export interface Category {
  slug: string;
  name: string;
  description?: string;
  image?: string;
}

/** A selectable product option, e.g. { name: "Size", values: ["S","M","L"] }. */
export interface ProductOption {
  name: string;
  values: string[];
}

export interface Product {
  slug: string;
  name: string;
  /** Category slug (see src/data/categories.ts). */
  category: string;
  /** Price in BDT. */
  price: number;
  /** Optional original price for discount display (must be > price). */
  compareAtPrice?: number;
  description: string;
  features?: string[];
  /** Public image paths; first is the primary. */
  images: string[];
  /** Per-product variants (apparel = Size/Color; books = none). */
  options?: ProductOption[];
  /** Average rating 0–5. */
  rating?: number;
  ratingCount?: number;
  /** Units sold (marketplace badge). */
  sold?: number;
  featured?: boolean;
  popular?: boolean;
  inStock: boolean;
}

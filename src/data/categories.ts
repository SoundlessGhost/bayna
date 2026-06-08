import type { Category } from "@/types";

/** Initial categories. Add more here as the client requires. */
export const categories: Category[] = [
  {
    slug: "t-shirt",
    name: "T-Shirts",
    description: "Everyday tees, graphic prints and polos.",
  },
  {
    slug: "book",
    name: "Books",
    description: "Fiction, non-fiction and more.",
  },
  {
    slug: "wooden-chosma",
    name: "Wooden Chosma",
    description: "Handcrafted wooden sunglasses and frames.",
  },
];

export function getCategory(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}

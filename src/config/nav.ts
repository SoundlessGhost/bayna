export type NavItem = { label: string; href: string };

export const mainNav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "T-Shirts", href: "/shop/t-shirt" },
  { label: "Books", href: "/shop/book" },
  { label: "Wooden Chosma", href: "/shop/wooden-chosma" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const footerNav: Record<"shop" | "company" | "legal", NavItem[]> = {
  shop: [
    { label: "All Products", href: "/shop" },
    { label: "T-Shirts", href: "/shop/t-shirt" },
    { label: "Books", href: "/shop/book" },
    { label: "Wooden Chosma", href: "/shop/wooden-chosma" },
  ],
  company: [
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
    { label: "Track Order", href: "/track-order" },
  ],
  legal: [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms & Conditions", href: "/terms" },
    { label: "Refund Policy", href: "/refund-policy" },
  ],
};

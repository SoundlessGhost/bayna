/**
 * Single source of truth for brand + contact info.
 * Edit values here — consumed across metadata, header, footer, schema.
 */
export const siteConfig = {
  name: "Bayna",
  shortName: "Bayna",
  tagline: "Online Shopping in Bangladesh",
  description:
    "Bayna — online marketplace in Bangladesh. Shop fashion, books, accessories and more at great prices. Cash on delivery nationwide.",
  // Set NEXT_PUBLIC_SITE_URL in env for production (no trailing slash).
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://bayna.xyz",
  currency: "BDT",
  currencySymbol: "৳",
  locale: "en",
  contact: {
    phone: "01713-735888",
    email: "russelljayedi@gmail.com",
    whatsapp: "8801713735888", // digits only, for wa.me
    address:
      "Ka 51, Daroga Bari Mor (Beside Modina Tower), Dokkhin Badda, Dhaka, Bangladesh, 1212",
  },
  social: {
    facebook: "",
    instagram: "",
  },
  // COD delivery charges (BDT). Server-authoritative — see /api/order.
  delivery: {
    insideDhaka: 70,
    outsideDhaka: 150,
  },
} as const;

export type SiteConfig = typeof siteConfig;

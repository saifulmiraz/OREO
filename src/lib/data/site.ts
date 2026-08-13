export const site = {
  name: "OREO",
  legalName: "OREO Cat Care",
  tagline: "Better food. Better care. Happier cats.",
  positioning: "For every cat that deserves a better life.",
  description:
    "Cat food and cat-care essentials, delivered across Bangladesh. Built by cat people, for cat people.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://oreo.com.bd",
  country: "Bangladesh",
  locale: "en_BD",
  currency: "BDT",
  /** Set in .env — the placeholder keeps the button honest until it's real. */
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "",
  email: "hello@oreo.com.bd",
  social: {
    facebook: "https://facebook.com/oreocatcare",
    instagram: "https://instagram.com/oreocatcare",
    tiktok: "https://tiktok.com/@oreocatcare",
  },
} as const;

export const primaryNav = [
  { label: "Shop", href: "/shop" },
  { label: "Dry food", href: "/shop/dry-food" },
  { label: "Wet food", href: "/shop/wet-food" },
  { label: "Treats", href: "/shop/treats" },
  { label: "Litter", href: "/shop/cat-litter" },
  { label: "Food finder", href: "/cat-food-finder" },
  { label: "Journal", href: "/blog" },
] as const;

export const footerNav = [
  {
    heading: "Shop",
    links: [
      { label: "Dry food", href: "/shop/dry-food" },
      { label: "Wet food", href: "/shop/wet-food" },
      { label: "Treats", href: "/shop/treats" },
      { label: "Cat litter", href: "/shop/cat-litter" },
      { label: "Cat food finder", href: "/cat-food-finder" },
    ],
  },
  {
    heading: "Help",
    links: [
      { label: "Contact", href: "/contact" },
      { label: "FAQ", href: "/faq" },
      { label: "Delivery", href: "/shipping" },
      { label: "Returns", href: "/returns" },
    ],
  },
  {
    heading: "OREO",
    links: [
      { label: "Our story", href: "/oreo-story" },
      { label: "About", href: "/about" },
      { label: "Journal", href: "/blog" },
      { label: "OREO Gives", href: "/oreo-gives" },
    ],
  },
] as const;

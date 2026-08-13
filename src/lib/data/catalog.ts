import type {
  Brand,
  Category,
  JournalPost,
  NeedCollection,
  Product,
  ProductVariant,
} from "@/types/catalog";

/* ------------------------------------------------------------------ *
 * DEMO DATA
 *
 * Everything below is sample content used to build and review the
 * storefront. Brands, sizes and prices are illustrative — they are not
 * quotes, and no ingredient, analysis, certification, origin or review
 * data has been invented. Those fields stay empty until a supplier
 * provides them.
 *
 * To go live: replace the loader functions at the bottom of this file
 * with Supabase queries. Component code does not change.
 * ------------------------------------------------------------------ */

export const brands: Brand[] = [
  { id: "b_chonk", name: "Chonk", slug: "chonk", origin: null },
  { id: "b_kibblewood", name: "Kibblewood", slug: "kibblewood", origin: null },
  { id: "b_marumi", name: "Marumi", slug: "marumi", origin: null },
  { id: "b_ninebowls", name: "Nine Bowls", slug: "nine-bowls", origin: null },
  { id: "b_sundari", name: "Sundari", slug: "sundari", origin: null },
  { id: "b_pawla", name: "Pawla", slug: "pawla", origin: null },
];

const brand = Object.fromEntries(brands.map((b) => [b.slug, b])) as Record<
  string,
  Brand
>;

export const categories: Category[] = [
  {
    slug: "dry-food",
    name: "Dry food",
    blurb: "Everyday kibble, from kitten starters to senior formulas.",
    foodType: "dry",
  },
  {
    slug: "wet-food",
    name: "Wet food",
    blurb: "Pouches and cans for fussy eaters and cats who drink too little.",
    foodType: "wet",
  },
  {
    slug: "treats",
    name: "Treats",
    blurb: "Small rewards for pills, brushing and nail-clipping days.",
    foodType: "treat",
  },
  {
    slug: "cat-litter",
    name: "Cat litter",
    blurb: "Clumping and non-clumping litter, plus tray essentials.",
    foodType: "litter",
  },
  {
    slug: "accessories",
    name: "Accessories",
    blurb: "Bowls, fountains, brushes and carriers.",
    foodType: "accessory",
  },
];

export const needs: NeedCollection[] = [
  { slug: "kitten", label: "Kitten", note: "Up to 12 months", href: "/shop/kitten" },
  { slug: "adult", label: "Adult", note: "1–7 years", href: "/shop/adult" },
  { slug: "senior", label: "Senior", note: "7 years and over", href: "/shop/senior" },
  { slug: "persian", label: "Persian", note: "Flat face, long coat", href: "/shop/persian" },
  { slug: "indoor", label: "Indoor", note: "Lower activity, hairball care", href: "/shop/indoor" },
  {
    slug: "sterilised",
    label: "Sterilised",
    note: "Weight-aware formulas",
    href: "/shop/sterilised",
  },
];

/** Prices are stored as integers in poisha (BDT × 100). */
const bdt = (taka: number) => taka * 100;

let variantCounter = 0;
function variant(
  size: string,
  grams: number | null,
  taka: number,
  options: { was?: number; availability?: ProductVariant["availability"] } = {},
): ProductVariant {
  variantCounter += 1;
  return {
    id: `v_${String(variantCounter).padStart(3, "0")}`,
    size,
    grams,
    pricePoisha: bdt(taka),
    comparePricePoisha: options.was ? bdt(options.was) : null,
    availability: options.availability ?? "in_stock",
  };
}

/** Fields no supplier has filled in yet. Never guess these. */
const unverified = {
  ingredients: [] as string[],
  guaranteedAnalysis: [] as { label: string; value: string }[],
  feedingGuide: null,
  storage: null,
  countryOfOrigin: null,
  importer: null,
  rating: null,
  isDemo: true,
} as const;

export const products: Product[] = [
  {
    id: "p_001",
    slug: "chonk-adult-chicken",
    name: "Adult Chicken",
    brand: brand.chonk,
    category: "dry-food",
    foodType: "dry",
    lifeStage: "adult",
    tier: "everyday",
    summary: "An everyday kibble for adult cats. The size most owners restock monthly.",
    traits: [],
    keywords: ["chicken", "everyday", "kibble"],
    variants: [variant("1.2 kg", 1200, 940), variant("7 kg", 7000, 4650)],
    ...unverified,
  },
  {
    id: "p_002",
    slug: "kibblewood-kitten-starter",
    name: "Kitten Starter",
    brand: brand.kibblewood,
    category: "dry-food",
    foodType: "dry",
    lifeStage: "kitten",
    tier: "everyday",
    summary:
      "Small kibble for cats still growing. Softens quickly in warm water for weaning.",
    traits: [],
    keywords: ["kitten", "growth", "weaning", "small kibble"],
    variants: [
      variant("800 g", 800, 820),
      variant("2 kg", 2000, 1780, { availability: "low_stock" }),
    ],
    ...unverified,
  },
  {
    id: "p_003",
    slug: "marumi-tuna-pouches",
    name: "Tuna in Jelly Pouches",
    brand: brand.marumi,
    category: "wet-food",
    foodType: "wet",
    lifeStage: "all",
    tier: "everyday",
    summary: "Single-serve pouches. Useful for cats that ignore their water bowl.",
    traits: ["hydration"],
    keywords: ["tuna", "jelly", "pouch", "fussy", "wet"],
    variants: [variant("85 g × 12", 1020, 1290, { was: 1440 })],
    ...unverified,
  },
  {
    id: "p_004",
    slug: "nine-bowls-persian-coat",
    name: "Persian Coat & Hairball",
    brand: brand["nine-bowls"],
    category: "dry-food",
    foodType: "dry",
    lifeStage: "adult",
    tier: "premium",
    summary:
      "Flat-face kibble shape, made for long-coated indoor cats that groom a lot.",
    traits: ["persian", "hairball", "indoor"],
    keywords: ["persian", "long coat", "grooming", "flat face"],
    variants: [variant("1.5 kg", 1500, 1620), variant("4 kg", 4000, 3980)],
    ...unverified,
  },
  {
    id: "p_005",
    slug: "sundari-clumping-litter",
    name: "Clumping Litter, Unscented",
    brand: brand.sundari,
    category: "cat-litter",
    foodType: "litter",
    lifeStage: "all",
    tier: "value",
    summary:
      "Unscented bentonite that clumps hard, so the tray scoops clean in one pass.",
    traits: [],
    keywords: ["litter", "clumping", "bentonite", "unscented", "odour"],
    variants: [variant("5 L", null, 620), variant("10 L", null, 1150)],
    ...unverified,
  },
  {
    id: "p_006",
    slug: "chonk-sterilised-weight",
    name: "Sterilised Weight Care",
    brand: brand.chonk,
    category: "dry-food",
    foodType: "dry",
    lifeStage: "adult",
    tier: "everyday",
    summary:
      "For cats that gained weight after neutering and now spend the day asleep.",
    traits: ["sterilised", "weight-control", "indoor"],
    keywords: ["sterilised", "neutered", "weight", "light"],
    variants: [variant("1.5 kg", 1500, 1340), variant("4 kg", 4000, 3290)],
    ...unverified,
  },
  {
    id: "p_007",
    slug: "marumi-chicken-sticks",
    name: "Chicken Sticks",
    brand: brand.marumi,
    category: "treats",
    foodType: "treat",
    lifeStage: "all",
    tier: "value",
    summary: "Soft sticks that tear into small pieces. Handy for hiding tablets.",
    traits: [],
    keywords: ["treat", "chicken", "training", "tablet", "reward"],
    variants: [variant("12 g × 4", 48, 180)],
    ...unverified,
  },
  {
    id: "p_008",
    slug: "kibblewood-senior-seven-plus",
    name: "Senior 7+",
    brand: brand.kibblewood,
    category: "dry-food",
    foodType: "dry",
    lifeStage: "senior",
    tier: "everyday",
    summary: "Softer kibble for older cats with tired teeth and smaller appetites.",
    traits: ["sensitive-stomach"],
    keywords: ["senior", "older", "soft kibble", "teeth"],
    variants: [variant("1.2 kg", 1200, 1290, { availability: "out_of_stock" })],
    ...unverified,
  },
  {
    id: "p_009",
    slug: "pawla-kitten-chicken-gravy",
    name: "Kitten Chicken in Gravy",
    brand: brand.pawla,
    category: "wet-food",
    foodType: "wet",
    lifeStage: "kitten",
    tier: "everyday",
    summary: "Soft chunks in gravy for kittens moving off milk onto solid meals.",
    traits: ["hydration"],
    keywords: ["kitten", "gravy", "chicken", "weaning", "wet"],
    variants: [variant("70 g × 8", 560, 890)],
    ...unverified,
  },
  {
    id: "p_010",
    slug: "nine-bowls-indoor-hairball",
    name: "Indoor Hairball Control",
    brand: brand["nine-bowls"],
    category: "dry-food",
    foodType: "dry",
    lifeStage: "adult",
    tier: "premium",
    summary:
      "Higher fibre for cats that live entirely inside and bring hairballs up on the rug.",
    traits: ["indoor", "hairball", "weight-control"],
    keywords: ["indoor", "hairball", "fibre", "apartment"],
    variants: [variant("1.5 kg", 1500, 1740), variant("4 kg", 4000, 4290)],
    ...unverified,
  },
  {
    id: "p_011",
    slug: "chonk-salmon-sensitive",
    name: "Salmon Sensitive",
    brand: brand.chonk,
    category: "dry-food",
    foodType: "dry",
    lifeStage: "adult",
    tier: "premium",
    summary:
      "A single-protein salmon recipe for cats that react badly to a change of food.",
    traits: ["sensitive-stomach", "grain-free"],
    keywords: ["salmon", "sensitive", "grain free", "single protein", "allergy"],
    variants: [variant("1.5 kg", 1500, 1890), variant("3 kg", 3000, 3480)],
    ...unverified,
  },
  {
    id: "p_012",
    slug: "sundari-tofu-litter",
    name: "Tofu Litter, Clumping",
    brand: brand.sundari,
    category: "cat-litter",
    foodType: "litter",
    lifeStage: "all",
    tier: "premium",
    summary:
      "Plant-based pellets, lighter to carry up stairs and flushable in small amounts.",
    traits: [],
    keywords: ["tofu", "litter", "plant", "flushable", "light", "eco"],
    variants: [variant("6 L", null, 980, { availability: "low_stock" })],
    ...unverified,
  },
  {
    id: "p_013",
    slug: "marumi-salmon-flakes-can",
    name: "Salmon Flakes",
    brand: brand.marumi,
    category: "wet-food",
    foodType: "wet",
    lifeStage: "adult",
    tier: "value",
    summary: "Flaked salmon in broth. A cheap way to get more water into a dry-fed cat.",
    traits: ["hydration"],
    keywords: ["salmon", "can", "broth", "flakes", "wet"],
    variants: [variant("400 g", 400, 320), variant("400 g × 6", 2400, 1780, { was: 1920 })],
    ...unverified,
  },
  {
    id: "p_014",
    slug: "pawla-dental-crunch-treats",
    name: "Dental Crunch Treats",
    brand: brand.pawla,
    category: "treats",
    foodType: "treat",
    lifeStage: "adult",
    tier: "everyday",
    summary: "Hard, hollow pieces meant to be chewed rather than swallowed whole.",
    traits: ["dental"],
    keywords: ["dental", "teeth", "crunch", "treat", "breath"],
    variants: [variant("60 g", 60, 340)],
    ...unverified,
  },
  {
    id: "p_015",
    slug: "pawla-ceramic-bowl-set",
    name: "Ceramic Bowl Set",
    brand: brand.pawla,
    category: "accessories",
    foodType: "accessory",
    lifeStage: "all",
    tier: "everyday",
    summary:
      "Two wide, shallow bowls. Wide enough that long whiskers don't touch the sides.",
    traits: [],
    keywords: ["bowl", "ceramic", "whisker", "dish", "feeding"],
    variants: [variant("2 bowls", null, 1150)],
    ...unverified,
  },
  {
    id: "p_016",
    slug: "pawla-slicker-brush",
    name: "Slicker Brush",
    brand: brand.pawla,
    category: "accessories",
    foodType: "accessory",
    lifeStage: "all",
    tier: "value",
    summary:
      "Fine bent pins for working through a long coat before it turns into a mat.",
    traits: ["persian", "hairball"],
    keywords: ["brush", "grooming", "mat", "coat", "shedding", "persian"],
    variants: [variant("One size", null, 480)],
    ...unverified,
  },
];

export const journal: JournalPost[] = [
  {
    slug: "how-much-should-a-cat-eat",
    title: "How much should a cat eat?",
    category: "Nutrition",
    excerpt:
      "Portion sizes on the bag assume an average cat. Here's how to adjust for yours.",
    readingMinutes: 6,
    publishedAt: "2026-07-14",
  },
  {
    slug: "dry-food-vs-wet-food",
    title: "Dry food vs wet food",
    category: "Nutrition",
    excerpt:
      "The honest trade-offs: cost, hydration, teeth, storage and Bangladeshi weather.",
    readingMinutes: 8,
    publishedAt: "2026-07-02",
  },
  {
    slug: "how-to-transition-cat-food",
    title: "How to change your cat's food without upsetting their stomach",
    category: "Cat care",
    excerpt: "A seven-day mix, and what to do if day three goes badly.",
    readingMinutes: 5,
    publishedAt: "2026-06-21",
  },
];

/* ------------------------------------------------------------------ *
 * LOADERS — the seam between demo data and the database.
 *
 * Keep these async and keep every caller behind them. When Supabase is
 * connected, only the bodies change. If a mobile app later needs the
 * same data, wrap these in a route handler rather than duplicating them.
 * ------------------------------------------------------------------ */

export async function getAllProducts(): Promise<Product[]> {
  return products;
}

export async function getFeaturedProducts(limit = 6): Promise<Product[]> {
  return products.slice(0, limit);
}

export async function getProductsByCategory(slug: string): Promise<Product[]> {
  return products.filter((p) => p.category === slug);
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  return products.find((p) => p.slug === slug) ?? null;
}

/** Same brand, or same food type and life stage. Never the product itself. */
export async function getRelatedProducts(product: Product, limit = 4): Promise<Product[]> {
  return products
    .filter((p) => p.id !== product.id)
    .map((p) => {
      let score = 0;
      if (p.brand.id === product.brand.id) score += 2;
      if (p.foodType === product.foodType) score += 2;
      if (p.lifeStage === product.lifeStage) score += 1;
      score += p.traits.filter((t) => product.traits.includes(t)).length;
      return { p, score };
    })
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((entry) => entry.p);
}

export async function getJournalPosts(limit = 3): Promise<JournalPost[]> {
  return journal.slice(0, limit);
}

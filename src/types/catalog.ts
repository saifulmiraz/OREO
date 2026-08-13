/**
 * Domain types for the OREO catalogue.
 *
 * These mirror the tables planned for Supabase/PostgreSQL (Product,
 * ProductVariant, Brand, Category…). Everything in `src/lib/data` is demo
 * content that satisfies these types — swap the loaders in
 * `src/lib/data/catalog.ts` for database queries and nothing else changes.
 */

export type LifeStage = "kitten" | "adult" | "senior" | "all";

export type FoodType = "dry" | "wet" | "treat" | "litter" | "accessory";

export type CategorySlug =
  | "dry-food"
  | "wet-food"
  | "treats"
  | "cat-litter"
  | "accessories";

export type Availability = "in_stock" | "low_stock" | "out_of_stock" | "preorder";

/**
 * A closed vocabulary, not free text. Filters and the food finder both read
 * these, so a typo can't silently drop a product out of a collection.
 */
export type Trait =
  | "persian"
  | "indoor"
  | "outdoor"
  | "sterilised"
  | "hairball"
  | "weight-control"
  | "sensitive-stomach"
  | "hydration"
  | "grain-free"
  | "dental";

/** Rough shelf tier. Drives the "premium" and "budget" finder priorities. */
export type Tier = "value" | "everyday" | "premium";

export interface Brand {
  id: string;
  name: string;
  slug: string;
  origin: string | null;
}

export interface Category {
  slug: CategorySlug;
  name: string;
  /** One line, written for a cat owner — not a marketing tagline. */
  blurb: string;
  foodType: FoodType;
}

/** A buyable size of a product. Price is stored in poisha (integer BDT × 100). */
export interface ProductVariant {
  id: string;
  /** Human label: "1.2 kg", "85 g × 12". */
  size: string;
  /** Grams, for price-per-kg maths and reorder estimates. Null for accessories. */
  grams: number | null;
  pricePoisha: number;
  /** Set only when the supplier has an active, real discount. */
  comparePricePoisha: number | null;
  availability: Availability;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  brand: Brand;
  category: CategorySlug;
  foodType: FoodType;
  lifeStage: LifeStage;
  tier: Tier;
  /** Short shelf description. Two sentences maximum. */
  summary: string;
  /** Typed, filterable characteristics. */
  traits: Trait[];
  /** Free-text keywords for search only — never used for filtering. */
  keywords: string[];
  variants: ProductVariant[];
  /**
   * Supplier-provided detail. Left empty in demo data on purpose — we never
   * invent ingredients, analysis, feeding numbers or origin claims.
   */
  ingredients: string[];
  guaranteedAnalysis: { label: string; value: string }[];
  feedingGuide: string | null;
  storage: string | null;
  countryOfOrigin: string | null;
  importer: string | null;
  /** Aggregate of verified customer reviews only. Null until reviews exist. */
  rating: { average: number; count: number } | null;
  /** Demo record — shown with a "sample" marker in the UI. */
  isDemo: boolean;
}

export interface NeedCollection {
  slug: string;
  label: string;
  /** Why an owner would pick this — plain language. */
  note: string;
  href: string;
}

export interface JournalPost {
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  readingMinutes: number;
  publishedAt: string;
}

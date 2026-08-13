import type { Product } from "@/types/catalog";
import { categories } from "@/lib/data/catalog";

/**
 * Search over the loaded catalogue.
 *
 * Deliberately simple and explainable: every term in the query must match
 * something on the product, and where it matches decides the rank. "kitten
 * chicken" finds kitten food with chicken in it because both terms hit.
 *
 * When the catalogue outgrows this — a few hundred products — move it to
 * Postgres full-text search behind the same function signature.
 */

const FIELD_WEIGHTS = {
  name: 6,
  brand: 5,
  keyword: 4,
  trait: 3,
  lifeStage: 3,
  category: 2,
  summary: 1,
} as const;

/** Words people type that mean something specific on our shelves. */
const SYNONYMS: Record<string, string[]> = {
  neutered: ["sterilised"],
  spayed: ["sterilised"],
  fixed: ["sterilised"],
  baby: ["kitten"],
  old: ["senior"],
  elderly: ["senior"],
  fur: ["hairball"],
  furball: ["hairball"],
  pouch: ["wet"],
  can: ["wet"],
  tin: ["wet"],
  kibble: ["dry"],
  biscuit: ["dry"],
  sand: ["litter"],
  teeth: ["dental"],
};

function normalise(value: string): string {
  return value.toLowerCase().replace(/[^a-z0-9\s+]/g, " ").replace(/\s+/g, " ").trim();
}

function expand(term: string): string[] {
  return [term, ...(SYNONYMS[term] ?? [])];
}

function scoreTerm(product: Product, term: string): number {
  const variants = expand(term);
  const categoryName =
    categories.find((c) => c.slug === product.category)?.name.toLowerCase() ?? "";

  let best = 0;
  for (const t of variants) {
    if (normalise(product.name).includes(t)) best = Math.max(best, FIELD_WEIGHTS.name);
    if (normalise(product.brand.name).includes(t)) best = Math.max(best, FIELD_WEIGHTS.brand);
    if (product.keywords.some((k) => normalise(k).includes(t)))
      best = Math.max(best, FIELD_WEIGHTS.keyword);
    if (product.traits.some((trait) => trait.includes(t)))
      best = Math.max(best, FIELD_WEIGHTS.trait);
    if (product.lifeStage.includes(t) || product.foodType.includes(t))
      best = Math.max(best, FIELD_WEIGHTS.lifeStage);
    if (categoryName.includes(t) || product.category.includes(t))
      best = Math.max(best, FIELD_WEIGHTS.category);
    if (normalise(product.summary).includes(t)) best = Math.max(best, FIELD_WEIGHTS.summary);
  }
  return best;
}

export function searchProducts(products: Product[], query: string): Product[] {
  const terms = normalise(query).split(" ").filter(Boolean);
  if (!terms.length) return [];

  return products
    .map((product) => {
      const scores = terms.map((term) => scoreTerm(product, term));
      // Every term has to land somewhere, or it isn't this product.
      if (scores.some((s) => s === 0)) return null;
      return { product, score: scores.reduce((a, b) => a + b, 0) };
    })
    .filter((entry): entry is { product: Product; score: number } => entry !== null)
    .sort((a, b) => b.score - a.score)
    .map((entry) => entry.product);
}

/** Shown when a search returns nothing, so the page still offers a way forward. */
export const popularSearches = [
  "kitten chicken",
  "hairball",
  "clumping litter",
  "wet food",
  "persian",
  "sterilised",
];

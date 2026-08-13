import type { Product } from "@/types/catalog";
import { isBuyable } from "@/lib/utils/availability";

/**
 * Filtering and sorting are pure functions over an already-loaded product
 * list. That keeps the shop page a server component and the filter UI a thin
 * client shell — no data fetching moves to the browser.
 */

export type SortKey = "relevance" | "price-asc" | "price-desc" | "name";

export interface ShopFilters {
  brands: string[];
  foodTypes: string[];
  lifeStages: string[];
  traits: string[];
  /** Upper bound in poisha. Null means no ceiling. */
  maxPricePoisha: number | null;
  inStockOnly: boolean;
  sort: SortKey;
}

export const emptyFilters: ShopFilters = {
  brands: [],
  foodTypes: [],
  lifeStages: [],
  traits: [],
  maxPricePoisha: null,
  inStockOnly: false,
  sort: "relevance",
};

/** Cheapest variant, used for price filtering and for sorting. */
export function lowestPrice(product: Product): number {
  return Math.min(...product.variants.map((v) => v.pricePoisha));
}

export function hasStock(product: Product): boolean {
  return product.variants.some((v) => isBuyable(v.availability));
}

export function applyFilters(products: Product[], filters: ShopFilters): Product[] {
  const filtered = products.filter((product) => {
    if (filters.brands.length && !filters.brands.includes(product.brand.slug)) return false;
    if (filters.foodTypes.length && !filters.foodTypes.includes(product.foodType)) return false;
    if (filters.lifeStages.length) {
      // "all" products belong on every life-stage shelf.
      const matches =
        filters.lifeStages.includes(product.lifeStage) || product.lifeStage === "all";
      if (!matches) return false;
    }
    if (filters.traits.length && !filters.traits.every((t) => product.traits.includes(t as never)))
      return false;
    if (filters.maxPricePoisha !== null && lowestPrice(product) > filters.maxPricePoisha)
      return false;
    if (filters.inStockOnly && !hasStock(product)) return false;
    return true;
  });

  return sortProducts(filtered, filters.sort);
}

export function sortProducts(products: Product[], sort: SortKey): Product[] {
  const sorted = [...products];
  switch (sort) {
    case "price-asc":
      return sorted.sort((a, b) => lowestPrice(a) - lowestPrice(b));
    case "price-desc":
      return sorted.sort((a, b) => lowestPrice(b) - lowestPrice(a));
    case "name":
      return sorted.sort((a, b) =>
        `${a.brand.name} ${a.name}`.localeCompare(`${b.brand.name} ${b.name}`),
      );
    default:
      // Relevance keeps catalogue order, but sold-out products sink.
      return sorted.sort((a, b) => Number(hasStock(b)) - Number(hasStock(a)));
  }
}

export function countActiveFilters(filters: ShopFilters): number {
  return (
    filters.brands.length +
    filters.foodTypes.length +
    filters.lifeStages.length +
    filters.traits.length +
    (filters.maxPricePoisha !== null ? 1 : 0) +
    (filters.inStockOnly ? 1 : 0)
  );
}

import type { Availability } from "@/types/catalog";

/**
 * Stock language stays factual. We never manufacture urgency — "Low stock"
 * appears only when inventory actually reports it.
 */
export const availabilityLabel: Record<Availability, string> = {
  in_stock: "In stock",
  low_stock: "Low stock",
  out_of_stock: "Sold out",
  preorder: "Pre-order",
};

export const availabilityTone: Record<Availability, string> = {
  in_stock: "text-care",
  low_stock: "text-orange",
  out_of_stock: "text-ink/45",
  preorder: "text-ink/60",
};

export function isBuyable(a: Availability): boolean {
  return a === "in_stock" || a === "low_stock" || a === "preorder";
}

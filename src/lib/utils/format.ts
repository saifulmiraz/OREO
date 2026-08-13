/** Currency and unit formatting for a Bangladesh-first storefront. */

const taka = new Intl.NumberFormat("en-BD", {
  style: "currency",
  currency: "BDT",
  currencyDisplay: "narrowSymbol",
  minimumFractionDigits: 0,
  maximumFractionDigits: 0,
});

/** Prices are stored in poisha (BDT × 100) to keep money in integers. */
export function formatPrice(poisha: number): string {
  return taka.format(poisha / 100).replace(/^BDT\s?/, "৳");
}

/** Used on shelf cards so 7 kg bags can be compared with 1.2 kg bags. */
export function pricePerKg(poisha: number, grams: number | null): string | null {
  if (!grams || grams <= 0) return null;
  return `${formatPrice(Math.round((poisha / grams) * 1000))}/kg`;
}

export function discountPercent(
  price: number,
  comparePrice: number | null,
): number | null {
  if (!comparePrice || comparePrice <= price) return null;
  return Math.round(((comparePrice - price) / comparePrice) * 100);
}

export function cn(...classes: (string | false | null | undefined)[]): string {
  return classes.filter(Boolean).join(" ");
}

"use client";

import { useEffect, useMemo, useState } from "react";
import type { Product } from "@/types/catalog";
import { ProductCard } from "@/components/ui/ProductCard";
import { EmptyState } from "@/components/ui/EmptyState";
import { CloseIcon } from "@/components/ui/icons";
import {
  applyFilters,
  countActiveFilters,
  emptyFilters,
  lowestPrice,
  type ShopFilters,
  type SortKey,
} from "@/lib/shop/filter";
import { cn, formatPrice } from "@/lib/utils/format";

/**
 * The full product list arrives from the server already loaded, so filtering
 * is instant and nothing is fetched in the browser. On mobile the same panel
 * slides up as a sheet — one implementation, two presentations.
 */

interface FacetOption {
  value: string;
  label: string;
  count: number;
}

const SORT_OPTIONS: { value: SortKey; label: string }[] = [
  { value: "relevance", label: "Featured" },
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
  { value: "name", label: "Name A–Z" },
];

const FOOD_TYPE_LABELS: Record<string, string> = {
  dry: "Dry food",
  wet: "Wet food",
  treat: "Treats",
  litter: "Litter",
  accessory: "Accessories",
};

const LIFE_STAGE_LABELS: Record<string, string> = {
  kitten: "Kitten",
  adult: "Adult",
  senior: "Senior",
  all: "Any age",
};

const TRAIT_LABELS: Record<string, string> = {
  persian: "Persian",
  indoor: "Indoor",
  outdoor: "Outdoor",
  sterilised: "Sterilised",
  hairball: "Hairball",
  "weight-control": "Weight control",
  "sensitive-stomach": "Sensitive stomach",
  hydration: "Hydration",
  "grain-free": "Grain free",
  dental: "Dental",
};

function facet(
  products: Product[],
  pick: (p: Product) => string[],
  labels: Record<string, string> | null,
): FacetOption[] {
  const counts = new Map<string, number>();
  for (const product of products) {
    for (const value of pick(product)) {
      counts.set(value, (counts.get(value) ?? 0) + 1);
    }
  }
  return [...counts.entries()]
    .map(([value, count]) => ({ value, count, label: labels?.[value] ?? value }))
    .sort((a, b) => b.count - a.count || a.label.localeCompare(b.label));
}

function CheckboxRow({
  option,
  checked,
  onToggle,
}: {
  option: FacetOption;
  checked: boolean;
  onToggle: () => void;
}) {
  return (
    <label className="flex cursor-pointer items-center gap-3 py-2 text-[0.9375rem]">
      <input
        type="checkbox"
        checked={checked}
        onChange={onToggle}
        className="h-4 w-4 shrink-0 accent-[#171717]"
      />
      <span className="flex-1 text-ink/80">{option.label}</span>
      <span className="tabular text-xs text-ink/40">{option.count}</span>
    </label>
  );
}

function FilterGroup({
  legend,
  options,
  selected,
  onToggle,
}: {
  legend: string;
  options: FacetOption[];
  selected: string[];
  onToggle: (value: string) => void;
}) {
  if (!options.length) return null;
  return (
    <fieldset className="border-t border-ink/10 py-5 first:border-t-0 first:pt-0">
      <legend className="label mb-2 text-ink/45">{legend}</legend>
      {options.map((option) => (
        <CheckboxRow
          key={option.value}
          option={option}
          checked={selected.includes(option.value)}
          onToggle={() => onToggle(option.value)}
        />
      ))}
    </fieldset>
  );
}

export function ShopBrowser({
  products,
  /** Hidden where the collection already implies it — no "Dry food" filter on /shop/dry-food. */
  hideFacets = [],
}: {
  products: Product[];
  hideFacets?: ("foodType" | "lifeStage" | "trait")[];
}) {
  const [filters, setFilters] = useState<ShopFilters>(emptyFilters);
  const [sheetOpen, setSheetOpen] = useState(false);

  const facets = useMemo(
    () => ({
      brands: facet(products, (p) => [p.brand.slug], Object.fromEntries(products.map((p) => [p.brand.slug, p.brand.name]))),
      foodTypes: facet(products, (p) => [p.foodType], FOOD_TYPE_LABELS),
      lifeStages: facet(products, (p) => [p.lifeStage], LIFE_STAGE_LABELS),
      traits: facet(products, (p) => p.traits, TRAIT_LABELS),
    }),
    [products],
  );

  const priceCeiling = useMemo(() => {
    const highest = Math.max(...products.map(lowestPrice));
    return Math.ceil(highest / 10000) * 10000; // round up to the nearest ৳100
  }, [products]);

  const results = useMemo(() => applyFilters(products, filters), [products, filters]);
  const activeCount = countActiveFilters(filters);

  useEffect(() => {
    document.body.style.overflow = sheetOpen ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setSheetOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [sheetOpen]);

  const toggle = (key: "brands" | "foodTypes" | "lifeStages" | "traits") => (value: string) =>
    setFilters((f) => ({
      ...f,
      [key]: f[key].includes(value) ? f[key].filter((v) => v !== value) : [...f[key], value],
    }));

  const panel = (
    <div>
      <FilterGroup
        legend="Brand"
        options={facets.brands}
        selected={filters.brands}
        onToggle={toggle("brands")}
      />
      {!hideFacets.includes("foodType") ? (
        <FilterGroup
          legend="Type"
          options={facets.foodTypes}
          selected={filters.foodTypes}
          onToggle={toggle("foodTypes")}
        />
      ) : null}
      {!hideFacets.includes("lifeStage") ? (
        <FilterGroup
          legend="Age"
          options={facets.lifeStages.filter((o) => o.value !== "all")}
          selected={filters.lifeStages}
          onToggle={toggle("lifeStages")}
        />
      ) : null}
      {!hideFacets.includes("trait") ? (
        <FilterGroup
          legend="Suited to"
          options={facets.traits}
          selected={filters.traits}
          onToggle={toggle("traits")}
        />
      ) : null}

      <fieldset className="border-t border-ink/10 py-5">
        <legend className="label mb-3 text-ink/45">Price</legend>
        <label className="block text-sm text-ink/70" htmlFor="price-range">
          Up to{" "}
          <span className="tabular font-semibold text-ink">
            {formatPrice(filters.maxPricePoisha ?? priceCeiling)}
          </span>
        </label>
        <input
          id="price-range"
          type="range"
          min={10000}
          max={priceCeiling}
          step={10000}
          value={filters.maxPricePoisha ?? priceCeiling}
          onChange={(e) =>
            setFilters((f) => ({
              ...f,
              maxPricePoisha:
                Number(e.target.value) >= priceCeiling ? null : Number(e.target.value),
            }))
          }
          className="mt-3 w-full accent-[#F28C28]"
        />
      </fieldset>

      <fieldset className="border-t border-ink/10 py-5">
        <legend className="label mb-2 text-ink/45">Availability</legend>
        <label className="flex cursor-pointer items-center gap-3 py-2 text-[0.9375rem]">
          <input
            type="checkbox"
            checked={filters.inStockOnly}
            onChange={() => setFilters((f) => ({ ...f, inStockOnly: !f.inStockOnly }))}
            className="h-4 w-4 accent-[#171717]"
          />
          <span className="text-ink/80">In stock only</span>
        </label>
      </fieldset>

      {activeCount > 0 ? (
        <button
          type="button"
          onClick={() => setFilters((f) => ({ ...emptyFilters, sort: f.sort }))}
          className="mt-2 text-sm font-semibold underline decoration-ink/25 underline-offset-4 transition-colors hover:decoration-ink"
        >
          Clear all filters
        </button>
      ) : null}
    </div>
  );

  return (
    <div className="mx-auto max-w-[88rem] px-5 py-10 lg:px-8 lg:py-14">
      <div className="lg:grid lg:grid-cols-[16rem_1fr] lg:gap-12">
        <aside className="hidden lg:block">
          <h2 className="sr-only">Filters</h2>
          <div className="sticky top-28">{panel}</div>
        </aside>

        <div>
          <div className="flex items-center justify-between gap-4 border-b border-ink/10 pb-4">
            <p className="tabular text-sm text-ink/60" aria-live="polite">
              {results.length} {results.length === 1 ? "product" : "products"}
            </p>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setSheetOpen(true)}
                className="btn btn-ghost px-4 py-2.5 text-sm lg:hidden"
              >
                Filters
                {activeCount > 0 ? (
                  <span className="tabular grid h-5 min-w-5 place-items-center rounded-full bg-ink px-1 text-[0.625rem] text-cream">
                    {activeCount}
                  </span>
                ) : null}
              </button>

              <label className="flex items-center gap-2 text-sm">
                <span className="sr-only sm:not-sr-only sm:text-ink/55">Sort</span>
                <select
                  value={filters.sort}
                  onChange={(e) =>
                    setFilters((f) => ({ ...f, sort: e.target.value as SortKey }))
                  }
                  className="rounded-full border border-ink/20 bg-transparent py-2.5 pl-4 pr-8 text-sm font-medium text-ink"
                >
                  {SORT_OPTIONS.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </label>
            </div>
          </div>

          {results.length > 0 ? (
            <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-12 sm:gap-x-6 lg:grid-cols-3">
              {results.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="mt-10">
              <EmptyState
                title="Nothing matches all of those."
                body="Try removing a filter — or tell us about your cat and we'll narrow the shelf down for you."
                action={{ label: "Use the food finder", href: "/cat-food-finder" }}
              />
            </div>
          )}
        </div>
      </div>

      {/* Mobile filter sheet */}
      <div
        className={cn("fixed inset-0 z-70 lg:hidden", sheetOpen ? "" : "pointer-events-none")}
        aria-hidden={!sheetOpen}
      >
        <button
          type="button"
          tabIndex={-1}
          aria-label="Close filters"
          onClick={() => setSheetOpen(false)}
          className={cn(
            "absolute inset-0 bg-ink/45 transition-opacity duration-300",
            sheetOpen ? "opacity-100" : "opacity-0",
          )}
        />
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Filters"
          className={cn(
            "absolute inset-x-0 bottom-0 flex max-h-[85dvh] flex-col rounded-t-[1.75rem] bg-cream transition-transform duration-400 ease-(--ease-bowl)",
            sheetOpen ? "translate-y-0" : "translate-y-full",
          )}
        >
          <div className="flex items-center justify-between border-b border-ink/10 px-5 py-4">
            <h2 className="font-display text-lg font-extrabold tracking-[-0.03em]">Filters</h2>
            <button
              type="button"
              onClick={() => setSheetOpen(false)}
              aria-label="Close filters"
              className="-mr-2 grid h-11 w-11 place-items-center rounded-full"
            >
              <CloseIcon className="h-5 w-5" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto px-5 py-5">{panel}</div>

          <div className="border-t border-ink/10 p-5 pb-[calc(1.25rem+env(safe-area-inset-bottom))]">
            <button
              type="button"
              onClick={() => setSheetOpen(false)}
              className="btn btn-primary w-full"
            >
              Show {results.length} {results.length === 1 ? "product" : "products"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

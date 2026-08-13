import type { Metadata } from "next";
import Link from "next/link";
import { getAllProducts } from "@/lib/data/catalog";
import { popularSearches, searchProducts } from "@/lib/shop/search";
import { SearchInput } from "@/components/shop/SearchInput";
import { ProductCard } from "@/components/ui/ProductCard";
import { EmptyState } from "@/components/ui/EmptyState";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";

export const metadata: Metadata = {
  title: "Search",
  description: "Search cat food, treats, litter and accessories at OREO.",
  robots: { index: false, follow: true },
};

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string | string[] }>;
}) {
  const params = await searchParams;
  const raw = Array.isArray(params.q) ? params.q[0] : params.q;
  // Cap the length: this string is echoed back into the page.
  const query = (raw ?? "").slice(0, 80);

  const results = query ? searchProducts(await getAllProducts(), query) : [];

  return (
    <>
      <div className="shelf border-t-0 bg-beige/40">
        <div className="mx-auto max-w-[88rem] px-5 py-10 lg:px-8 lg:py-14">
          <Breadcrumbs trail={[{ name: "Search", path: "/search" }]} />
          <h1 className="mt-6 text-[2.25rem] leading-[1.02] sm:text-[3rem]">
            {query ? <>Results for &ldquo;{query}&rdquo;</> : "Search"}
          </h1>
          <div className="mt-7 max-w-2xl">
            <SearchInput initialQuery={query} />
          </div>
          {query ? (
            <p className="tabular mt-4 text-sm text-ink/55" aria-live="polite">
              {results.length} {results.length === 1 ? "match" : "matches"}
            </p>
          ) : null}
        </div>
      </div>

      <div className="mx-auto max-w-[88rem] px-5 py-12 lg:px-8 lg:py-16">
        {!query ? (
          <div>
            <h2 className="label text-ink/45">Common searches</h2>
            <ul className="mt-5 flex flex-wrap gap-2">
              {popularSearches.map((term) => (
                <li key={term}>
                  <Link
                    href={`/search?q=${encodeURIComponent(term)}`}
                    className="inline-block rounded-full border border-ink/20 px-4 py-2 text-sm text-ink/75 transition-colors hover:border-ink hover:text-ink"
                  >
                    {term}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ) : results.length ? (
          <div className="grid grid-cols-2 gap-x-4 gap-y-12 sm:gap-x-6 lg:grid-cols-4">
            {results.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <EmptyState
            title="Nothing matched that."
            body="Try fewer words, or a brand name. If we don't stock it yet, tell us — we buy what customers keep asking for."
            action={{ label: "Browse everything", href: "/shop" }}
          />
        )}
      </div>
    </>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { getAllProducts } from "@/lib/data/catalog";
import { collections } from "@/lib/shop/collections";
import { ShopBrowser } from "@/components/shop/ShopBrowser";
import { PageHeader } from "@/components/ui/PageHeader";

export const metadata: Metadata = {
  title: "Shop cat food and cat care",
  description:
    "Dry food, wet food, treats, litter and accessories for cats in Bangladesh. Filter by brand, age, price and what your cat needs.",
  alternates: { canonical: "/shop" },
};

export default async function ShopPage() {
  const products = await getAllProducts();
  const shelves = collections.filter((c) => c.kind !== "category");

  return (
    <>
      <PageHeader
        eyebrow="Shop"
        title="Everything we stock."
        intro="Sizes, prices and stock come from our inventory. If it says sold out, it's sold out."
        trail={[{ name: "Shop", path: "/shop" }]}
      />

      <nav aria-label="Collections" className="border-b border-ink/10 bg-beige/40">
        <ul className="no-scrollbar mx-auto flex max-w-[88rem] gap-2 overflow-x-auto px-5 pb-5 lg:px-8">
          {shelves.map((collection) => (
            <li key={collection.slug}>
              <Link
                href={`/shop/${collection.slug}`}
                className="inline-block whitespace-nowrap rounded-full border border-ink/20 bg-cream px-4 py-2 text-sm font-medium text-ink/75 transition-colors hover:border-ink hover:text-ink"
              >
                {collection.name}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <ShopBrowser products={products} />
    </>
  );
}

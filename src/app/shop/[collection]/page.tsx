import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getAllProducts } from "@/lib/data/catalog";
import { collections, getCollection } from "@/lib/shop/collections";
import { ShopBrowser } from "@/components/shop/ShopBrowser";
import { PageHeader } from "@/components/ui/PageHeader";
import { EmptyState } from "@/components/ui/EmptyState";

type Params = { collection: string };

export function generateStaticParams(): Params[] {
  return collections.map((c) => ({ collection: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { collection: slug } = await params;
  const collection = getCollection(slug);
  if (!collection) return {};

  return {
    title: collection.heading,
    description: collection.intro,
    alternates: { canonical: `/shop/${collection.slug}` },
    openGraph: { title: `${collection.heading} · OREO`, description: collection.intro },
  };
}

export default async function CollectionPage({ params }: { params: Promise<Params> }) {
  const { collection: slug } = await params;
  const collection = getCollection(slug);
  if (!collection) notFound();

  const products = (await getAllProducts()).filter(collection.matches);

  // A collection already answers one question — don't ask it again in the filters.
  const hideFacets =
    collection.kind === "category"
      ? (["foodType"] as const)
      : collection.kind === "life-stage"
        ? (["lifeStage"] as const)
        : ([] as const);

  return (
    <>
      <PageHeader
        eyebrow={collection.kind === "category" ? "Category" : "Collection"}
        title={collection.heading}
        intro={collection.intro}
        trail={[
          { name: "Shop", path: "/shop" },
          { name: collection.name, path: `/shop/${collection.slug}` },
        ]}
      />

      {products.length > 0 ? (
        <ShopBrowser products={products} hideFacets={[...hideFacets]} />
      ) : (
        <div className="mx-auto max-w-[88rem] px-5 py-16 lg:px-8">
          <EmptyState
            title="This shelf is empty for now."
            body="We haven't stocked anything in this collection yet. The rest of the shop is open."
            action={{ label: "Browse everything", href: "/shop" }}
          />
        </div>
      )}
    </>
  );
}

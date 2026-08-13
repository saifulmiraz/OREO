import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProductBySlug, getRelatedProducts, products } from "@/lib/data/catalog";
import { categories } from "@/lib/data/catalog";
import { site } from "@/lib/data/site";
import { PackArt } from "@/components/art/PackArt";
import { ProductBuyBox } from "@/components/product/ProductBuyBox";
import { ProductDetails } from "@/components/product/ProductDetails";
import { ProductCard } from "@/components/ui/ProductCard";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { JsonLd } from "@/lib/seo/schema";
import { isBuyable } from "@/lib/utils/availability";
import { formatPrice } from "@/lib/utils/format";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) return {};

  const title = `${product.brand.name} ${product.name}`;
  return {
    title,
    description: product.summary,
    alternates: { canonical: `/product/${product.slug}` },
    openGraph: {
      type: "website",
      title: `${title} · OREO`,
      description: product.summary,
    },
  };
}

export default async function ProductPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) notFound();

  const related = await getRelatedProducts(product);
  const category = categories.find((c) => c.slug === product.category);
  const cheapest = Math.min(...product.variants.map((v) => v.pricePoisha));
  const dearest = Math.max(...product.variants.map((v) => v.pricePoisha));
  const inStock = product.variants.some((v) => isBuyable(v.availability));

  /**
   * Product schema carries offers only. No aggregateRating until verified
   * reviews exist, and no invented nutrition properties.
   */
  const productSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: `${product.brand.name} ${product.name}`,
    description: product.summary,
    brand: { "@type": "Brand", name: product.brand.name },
    category: category?.name,
    url: `${site.url}/product/${product.slug}`,
    offers: {
      "@type": "AggregateOffer",
      priceCurrency: "BDT",
      lowPrice: (cheapest / 100).toFixed(0),
      highPrice: (dearest / 100).toFixed(0),
      offerCount: product.variants.length,
      availability: inStock
        ? "https://schema.org/InStock"
        : "https://schema.org/OutOfStock",
    },
  };

  return (
    <>
      <JsonLd data={productSchema} />

      <div className="mx-auto max-w-[88rem] px-5 pt-8 lg:px-8">
        <Breadcrumbs
          trail={[
            { name: "Shop", path: "/shop" },
            ...(category ? [{ name: category.name, path: `/shop/${category.slug}` }] : []),
            { name: product.name, path: `/product/${product.slug}` },
          ]}
        />
      </div>

      <article className="mx-auto max-w-[88rem] px-5 py-10 lg:px-8 lg:py-14">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <div className="overflow-hidden rounded-bowl bg-beige">
              <PackArt
                foodType={product.foodType}
                brand={product.brand.name}
                seed={product.id}
                className="aspect-square w-full"
              />
            </div>
            {product.isDemo ? (
              <p className="mt-4 text-xs leading-relaxed text-ink/45">
                Sample listing. Product photography and full pack details are
                added when this line is stocked.
              </p>
            ) : null}
          </div>

          <div className="lg:pt-4">
            <p className="label text-ink/45">{product.brand.name}</p>
            <h1 className="mt-3 text-[2.25rem] leading-[1.02] sm:text-[2.75rem]">
              {product.name}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-ink/70">{product.summary}</p>

            <div className="mt-8">
              <ProductBuyBox product={product} />
            </div>
          </div>
        </div>

        <div className="mt-16 grid gap-10 lg:mt-24 lg:grid-cols-[1fr_20rem] lg:gap-16">
          <ProductDetails product={product} />

          <aside className="lg:pt-7">
            <div className="rounded-bowl border border-ink/12 bg-beige/40 p-6">
              <h2 className="text-base font-bold tracking-[-0.01em]">Reviews</h2>
              <p className="mt-3 text-sm leading-relaxed text-ink/60">
                No reviews yet. Once you&rsquo;ve bought this, you can leave one —
                and only orders we&rsquo;ve actually delivered get the verified
                badge.
              </p>
              <p className="tabular mt-4 text-xs text-ink/45">
                {product.rating
                  ? `${product.rating.average} average from ${product.rating.count} verified buyers`
                  : "0 reviews"}
              </p>
            </div>

            <div className="mt-4 rounded-bowl border border-ink/12 p-6">
              <h2 className="text-base font-bold tracking-[-0.01em]">Not sure yet?</h2>
              <p className="mt-3 text-sm leading-relaxed text-ink/60">
                Tell us about your cat and we&rsquo;ll show you what fits, with
                the reasoning.
              </p>
              <Link href="/cat-food-finder" className="btn btn-ghost mt-5 w-full">
                Find food for my cat
              </Link>
            </div>

            <p className="tabular mt-4 px-6 text-xs text-ink/40">
              From {formatPrice(cheapest)}
            </p>
          </aside>
        </div>
      </article>

      {related.length > 0 ? (
        <section className="shelf">
          <div className="mx-auto max-w-[88rem] px-5 py-16 lg:px-8 lg:py-20">
            <h2 className="text-[1.75rem] sm:text-[2.25rem]">Goes with this.</h2>
            <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-12 sm:gap-x-6 lg:grid-cols-4">
              {related.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </>
  );
}

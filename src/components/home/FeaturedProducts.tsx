import { getFeaturedProducts } from "@/lib/data/catalog";
import { ProductCard } from "@/components/ui/ProductCard";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export async function FeaturedProducts() {
  const products = await getFeaturedProducts(6);
  const hasDemoData = products.some((p) => p.isDemo);

  return (
    <section className="shelf">
      <div className="mx-auto max-w-[88rem] px-5 py-16 lg:px-8 lg:py-24">
        <SectionHeading
          eyebrow="On the shelf"
          title="What cat owners restock most."
          intro="Sizes, prices and stock come straight from our inventory. If it says sold out, it's sold out."
          link={{ label: "See everything", href: "/shop" }}
        />

        {hasDemoData ? (
          <p className="mt-8 inline-flex items-center gap-2 rounded-full border border-ink/15 bg-beige/60 px-4 py-2 text-xs font-medium text-ink/65">
            <span className="h-1.5 w-1.5 rounded-full bg-orange" aria-hidden="true" />
            Sample catalogue — real supplier products and prices replace these at launch.
          </p>
        ) : null}

        <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-12 sm:gap-x-6 lg:grid-cols-3 xl:grid-cols-3">
          {products.map((product, i) => (
            <Reveal key={product.id} delay={(i % 3) * 60}>
              <ProductCard product={product} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

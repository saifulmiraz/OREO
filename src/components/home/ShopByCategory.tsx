import Link from "next/link";
import { categories } from "@/lib/data/catalog";
import { PackArt } from "@/components/art/PackArt";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ArrowIcon } from "@/components/ui/icons";

export function ShopByCategory() {
  return (
    <section className="shelf">
      <div className="mx-auto max-w-[88rem] px-5 py-16 lg:px-8 lg:py-24">
        <SectionHeading eyebrow="Browse" title="By category." />

        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {categories.map((category, i) => (
            <Reveal as="li" key={category.slug} delay={i * 40}>
              <Link
                href={`/shop/${category.slug}`}
                className="group relative flex h-full flex-col overflow-hidden rounded-bowl bg-beige/60 p-6 transition-colors duration-300 hover:bg-beige"
              >
                <PackArt
                  foodType={category.foodType}
                  brand={category.name}
                  seed={category.slug}
                  className="pointer-events-none absolute -right-6 -top-6 h-32 w-32 rounded-full opacity-70 transition-transform duration-500 ease-(--ease-bowl) group-hover:scale-105"
                />
                <h3 className="relative mt-24 text-xl tracking-[-0.03em]">
                  {category.name}
                </h3>
                <p className="relative mt-2 text-sm leading-relaxed text-ink/60">
                  {category.blurb}
                </p>
                <span className="relative mt-6 inline-flex items-center gap-2 text-sm font-semibold">
                  Shop
                  <ArrowIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </span>
              </Link>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

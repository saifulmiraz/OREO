import Link from "next/link";
import { needs } from "@/lib/data/catalog";
import { NeedGlyph } from "@/components/art/NeedGlyph";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

/**
 * Owners don't shop by protein — they shop by the cat sitting next to them.
 * Each tile is a real collection, and the note under it is the plain-language
 * rule that decides whether it's the right one.
 */
export function ShopByNeed() {
  return (
    <section className="shelf">
      <div className="mx-auto max-w-[88rem] px-5 py-16 lg:px-8 lg:py-24">
        <SectionHeading
          eyebrow="Start here"
          title="Find what your cat needs."
          intro="Six shelves, sorted the way you'd describe your cat to a friend."
        />

        <ul className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6 lg:gap-4">
          {needs.map((need, i) => (
            <Reveal as="li" key={need.slug} delay={i * 45}>
              <Link
                href={need.href}
                className="group flex h-full flex-col justify-between rounded-bowl border border-ink/12 bg-paper p-5 transition-all duration-300 ease-(--ease-bowl) hover:-translate-y-1 hover:border-ink/25 hover:shadow-[0_14px_30px_-18px_rgba(23,23,23,0.35)]"
              >
                <span className="grid h-11 w-11 place-items-center rounded-full bg-beige text-ink transition-colors duration-300 group-hover:bg-orange group-hover:text-white">
                  <NeedGlyph slug={need.slug} className="h-6 w-6" />
                </span>
                <span className="mt-8 block">
                  <span className="block font-display text-lg font-extrabold tracking-[-0.03em]">
                    {need.label}
                  </span>
                  <span className="mt-1 block text-xs text-ink/55">{need.note}</span>
                </span>
              </Link>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

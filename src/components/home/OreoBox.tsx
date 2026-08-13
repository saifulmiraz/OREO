import { SectionHeading } from "@/components/ui/SectionHeading";

const boxes = [
  { name: "Essential", contents: "Dry food + treats" },
  { name: "Complete", contents: "Dry food + wet food + treats" },
  { name: "Complete + Litter", contents: "Dry food + wet food + treats + litter" },
];

/**
 * Announced, not sold. There is no recurring billing behind this yet, so the
 * section says so plainly and collects nothing.
 */
export function OreoBox() {
  return (
    <section className="shelf bg-beige/45">
      <div className="mx-auto max-w-[88rem] px-5 py-16 lg:px-8 lg:py-24">
        <SectionHeading
          eyebrow="Coming soon"
          title="The OREO Box."
          intro="One monthly delivery with everything your cat gets through. We're building it now — nothing to sign up for yet."
        />

        <ul className="mt-12 grid gap-4 md:grid-cols-3">
          {boxes.map((box) => (
            <li
              key={box.name}
              className="rounded-bowl border border-dashed border-ink/25 bg-cream/60 p-7"
            >
              <div className="flex items-start justify-between gap-4">
                <h3 className="text-xl tracking-[-0.03em]">{box.name}</h3>
                <span className="label rounded-full border border-ink/15 px-2.5 py-1 text-[0.5625rem] text-ink/50">
                  Not live
                </span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-ink/60">{box.contents}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

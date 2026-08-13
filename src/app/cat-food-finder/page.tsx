import type { Metadata } from "next";
import { FinderWizard } from "@/components/shop/FinderWizard";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";

export const metadata: Metadata = {
  title: "Cat food finder",
  description:
    "Answer eight questions about your cat and we'll show you the foods that fit, with the reasoning behind each one.",
  alternates: { canonical: "/cat-food-finder" },
};

export default function FinderPage() {
  return (
    <>
      <div className="shelf border-t-0 bg-beige/40">
        <div className="mx-auto max-w-[88rem] px-5 py-10 lg:px-8 lg:py-12">
          <Breadcrumbs trail={[{ name: "Cat food finder", path: "/cat-food-finder" }]} />
          <p className="label mt-6 text-ink/45">Cat food finder</p>
          <h1 className="mt-3 max-w-2xl text-[2.25rem] leading-[1.02] sm:text-[3rem]">
            Find the right food for your cat.
          </h1>
        </div>
      </div>

      <div className="mx-auto max-w-[88rem] px-5 py-14 lg:px-8 lg:py-20">
        <FinderWizard />

        <p className="mx-auto mt-16 max-w-2xl border-t border-ink/10 pt-6 text-xs leading-relaxed text-ink/45">
          The finder follows simple published feeding rules and tells you which
          rule produced each result. It is not a diagnosis and it does not handle
          prescription diets. For medical conditions or a specialised diet,
          consult a qualified veterinarian.
        </p>
      </div>
    </>
  );
}

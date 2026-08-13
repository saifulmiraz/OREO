import type { Metadata } from "next";
import Link from "next/link";
import { getAllProducts } from "@/lib/data/catalog";
import { paramsToAnswers, recommend } from "@/lib/finder/engine";
import { ProductCard } from "@/components/ui/ProductCard";
import { EmptyState } from "@/components/ui/EmptyState";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { CheckIcon } from "@/components/ui/icons";

export const metadata: Metadata = {
  title: "Food finder results",
  // Results are personal and infinite in combination — keep them out of the index.
  robots: { index: false, follow: true },
};

export default async function FinderResultsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const answers = paramsToAnswers(params);

  if (!answers) {
    return (
      <div className="mx-auto max-w-[88rem] px-5 py-16 lg:px-8">
        <EmptyState
          title="We didn't get the answers."
          body="The link may be incomplete. Run through the questions again and we'll rebuild the list."
          action={{ label: "Start the finder", href: "/cat-food-finder" }}
        />
      </div>
    );
  }

  const results = recommend(await getAllProducts(), answers);
  const summary = [
    answers.age,
    answers.breed.toLowerCase(),
    answers.lifestyle,
    answers.sterilised ? "sterilised" : "not sterilised",
    answers.weightKg ? `${answers.weightKg} kg` : null,
  ].filter(Boolean);

  return (
    <>
      <div className="shelf border-t-0 bg-beige/40">
        <div className="mx-auto max-w-[88rem] px-5 py-10 lg:px-8 lg:py-14">
          <Breadcrumbs
            trail={[
              { name: "Cat food finder", path: "/cat-food-finder" },
              { name: "Results", path: "/cat-food-finder/results" },
            ]}
          />
          <p className="label mt-6 text-ink/45">Food finder</p>
          <h1 className="mt-3 text-[2.25rem] leading-[1.02] sm:text-[3rem]">
            What we&rsquo;d feed {answers.name}.
          </h1>

          <ul className="mt-6 flex flex-wrap gap-2">
            {summary.map((item) => (
              <li
                key={item}
                className="rounded-full border border-ink/15 bg-cream px-3.5 py-1.5 text-sm capitalize text-ink/70"
              >
                {item}
              </li>
            ))}
          </ul>

          <Link
            href="/cat-food-finder"
            className="mt-6 inline-block text-sm font-semibold underline decoration-ink/25 underline-offset-4 transition-colors hover:decoration-ink"
          >
            Change the answers
          </Link>
        </div>
      </div>

      <div className="mx-auto max-w-[88rem] px-5 py-12 lg:px-8 lg:py-16">
        {results.length ? (
          <>
            <p className="max-w-2xl text-[0.9375rem] leading-relaxed text-ink/65">
              {results.length} {results.length === 1 ? "food" : "foods"} fit what you
              told us, ranked. Every reason below is a rule we applied — if you
              disagree with one, ignore that result.
            </p>

            <ul className="mt-12 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
              {results.map((result, index) => (
                <li key={result.product.id}>
                  {index === 0 ? (
                    <p className="label mb-4 text-orange">Best match</p>
                  ) : null}
                  <ProductCard product={result.product} />
                  <ul className="mt-5 space-y-2 border-t border-ink/10 pt-4">
                    {result.reasons.map((reason) => (
                      <li key={reason} className="flex gap-2.5 text-sm text-ink/65">
                        <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-care" />
                        {reason}
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          </>
        ) : (
          <EmptyState
            title="Nothing on our shelves fits that yet."
            body="We're still building the range. Message us about your cat and we'll tell you what we'd order in."
            action={{ label: "Browse everything", href: "/shop" }}
          />
        )}

        <p className="mt-16 max-w-2xl border-t border-ink/10 pt-6 text-xs leading-relaxed text-ink/45">
          These are shopping suggestions based on the answers you gave, not
          veterinary advice. We don&rsquo;t calculate portions — follow the
          feeding chart on the pack. For medical conditions or a prescription
          diet, consult a qualified veterinarian.
        </p>
      </div>
    </>
  );
}

import Link from "next/link";
import { ArrowIcon } from "@/components/ui/icons";

const questions = [
  "Name",
  "Age",
  "Breed",
  "Weight",
  "Indoor or outdoor",
  "Sterilised",
  "Current food",
  "What matters most",
];

export function FinderTeaser() {
  return (
    <section className="bg-ink text-cream">
      <div className="mx-auto grid max-w-[88rem] gap-12 px-5 py-16 lg:grid-cols-[1fr_1fr] lg:items-center lg:gap-20 lg:px-8 lg:py-24">
        <div>
          <p className="label text-cream/45">Cat food finder</p>
          <h2 className="mt-5 text-[2.25rem] leading-[1.02] sm:text-[3rem]">
            Eight questions.
            <br />
            One shortlist.
          </h2>
          <p className="mt-6 max-w-md text-[0.9375rem] leading-relaxed text-cream/70">
            Tell us about your cat and we&rsquo;ll show you the foods that fit —
            and explain why each one made the list. No guessing at the shop, no
            scrolling through forty bags.
          </p>

          <Link href="/cat-food-finder" className="btn mt-9 bg-orange text-white hover:bg-cream hover:text-ink">
            Find food for my cat
            <ArrowIcon className="h-4 w-4" />
          </Link>

          <p className="mt-8 max-w-md text-xs leading-relaxed text-cream/45">
            The finder uses simple, published feeding rules — it is not a
            diagnosis. For medical conditions or specialised diets, consult a
            qualified veterinarian.
          </p>
        </div>

        <ol className="grid grid-cols-2 gap-x-6 gap-y-0 sm:gap-x-10">
          {questions.map((q, i) => (
            <li
              key={q}
              className="flex items-baseline gap-4 border-b border-cream/12 py-4"
            >
              <span className="tabular text-xs font-semibold text-orange">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="text-[0.9375rem] text-cream/85">{q}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

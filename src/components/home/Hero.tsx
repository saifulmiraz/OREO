import Link from "next/link";
import { CatPortrait } from "@/components/art/CatPortrait";
import { ArrowIcon } from "@/components/ui/icons";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="mx-auto grid max-w-[88rem] gap-12 px-5 pb-14 pt-12 lg:grid-cols-[7fr_5fr] lg:items-center lg:gap-16 lg:px-8 lg:pb-24 lg:pt-20">
        <div className="max-w-2xl">
          <p className="label text-ink/45">Cat food &amp; cat care · Bangladesh</p>

          <h1 className="mt-6 text-[3.25rem] leading-[0.94] sm:text-[4.25rem] lg:text-[5.25rem]">
            Better food.
            <br />
            Better care.
            <br />
            <span className="text-orange">Happier cats.</span>
          </h1>

          <p className="mt-7 max-w-md text-base leading-relaxed text-ink/70 sm:text-lg">
            Trusted cat food and essentials, delivered to your door across
            Bangladesh. Pay when it arrives.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link href="/shop" className="btn btn-primary">
              Shop cat food
              <ArrowIcon className="h-4 w-4" />
            </Link>
            <Link href="/cat-food-finder" className="btn btn-ghost">
              Find food for my cat
            </Link>
          </div>

          <p className="mt-8 text-sm text-ink/55">
            Not sure what to buy?{" "}
            <Link
              href="/cat-food-finder"
              className="font-semibold text-ink underline decoration-ink/25 underline-offset-4 transition-colors hover:decoration-ink"
            >
              Answer eight questions
            </Link>{" "}
            and we&rsquo;ll narrow the shelf down for you.
          </p>
        </div>

        <div className="relative mx-auto w-full max-w-md lg:max-w-none">
          {/* The bowl: an orange arc that only closes on hover of nothing —
              it is decorative, so it stays perfectly still. */}
          <svg
            viewBox="0 0 400 400"
            className="absolute inset-0 h-full w-full -rotate-12"
            aria-hidden="true"
          >
            <circle
              cx="200"
              cy="200"
              r="186"
              fill="none"
              stroke="#F28C28"
              strokeWidth="2"
              strokeDasharray="4 340 260 400"
              strokeLinecap="round"
            />
          </svg>
          <CatPortrait className="relative w-full drop-shadow-[0_18px_40px_rgba(23,23,23,0.10)]" />

          <p className="mt-6 text-center text-xs text-ink/45">
            Illustration of Oreo, the cat this company is named after.
          </p>
        </div>
      </div>
    </section>
  );
}

import Link from "next/link";
import { CatMark } from "@/components/brand/Logo";
import { ArrowIcon } from "@/components/ui/icons";

/**
 * The homepage mentions Oreo once, briefly, and then gets out of the way.
 * The full story lives on /oreo-story for people who want it.
 */
export function StoryStrip() {
  return (
    <section className="shelf">
      <div className="mx-auto max-w-[88rem] px-5 py-16 lg:px-8 lg:py-24">
        <div className="grid gap-10 lg:grid-cols-[auto_1fr_auto] lg:items-center lg:gap-16">
          <CatMark className="h-14 w-14 shrink-0 text-ink" />

          <div className="max-w-2xl">
            <p className="label text-ink/45">Why we&rsquo;re called OREO</p>
            <p className="mt-5 font-display text-[1.75rem] leading-[1.15] tracking-[-0.035em] sm:text-[2.125rem]">
              Oreo was a rescued cat, gentle to the end, and we lost him to an
              illness we caught too late.
            </p>
            <p className="mt-5 max-w-xl text-[0.9375rem] leading-relaxed text-ink/65">
              We can&rsquo;t change his story. We started this company to help
              make other cats&rsquo; stories better — with food owners can trust
              and answers they can actually get hold of.
            </p>
          </div>

          <Link href="/oreo-story" className="btn btn-ghost shrink-0">
            Read his story
            <ArrowIcon className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

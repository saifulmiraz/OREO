import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-2xl flex-col items-start px-5 py-28 lg:px-8 lg:py-40">
      <p className="label text-ink/45">404</p>
      <h1 className="mt-5 text-[2.5rem] leading-[1.02] sm:text-[3.5rem]">
        This page has wandered off.
      </h1>
      <p className="mt-5 text-base leading-relaxed text-ink/65">
        The link may be old, or the page may have moved. The shop is still where
        you left it.
      </p>
      <div className="mt-9 flex flex-col gap-3 sm:flex-row">
        <Link href="/shop" className="btn btn-primary">
          Shop cat food
        </Link>
        <Link href="/" className="btn btn-ghost">
          Back to home
        </Link>
      </div>
    </div>
  );
}

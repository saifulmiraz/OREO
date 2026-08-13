"use client";

import { useEffect } from "react";

/**
 * Errors explain what happened and what to do next. The joke is one line and
 * never replaces the instruction.
 */
export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Wire to your logger in Phase 7. Never log request bodies or customer data.
    console.error(error);
  }, [error]);

  return (
    <div className="mx-auto flex max-w-2xl flex-col items-start px-5 py-28 lg:px-8 lg:py-40">
      <p className="label text-ink/45">Something went wrong</p>
      <h1 className="mt-5 text-[2.5rem] leading-[1.02] sm:text-[3.5rem]">
        We couldn&rsquo;t load this page.
      </h1>
      <p className="mt-5 text-base leading-relaxed text-ink/65">
        Your cat probably didn&rsquo;t do it. Try again — if it keeps happening,
        message us and we&rsquo;ll sort it out.
      </p>
      <div className="mt-9 flex flex-col gap-3 sm:flex-row">
        <button type="button" onClick={reset} className="btn btn-primary">
          Try again
        </button>
        <a href="/contact" className="btn btn-ghost">
          Contact us
        </a>
      </div>
      {error.digest ? (
        <p className="tabular mt-8 text-xs text-ink/40">Reference: {error.digest}</p>
      ) : null}
    </div>
  );
}

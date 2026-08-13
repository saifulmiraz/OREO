import Link from "next/link";
import { ArrowIcon } from "./icons";

/**
 * Every section is introduced the same way: an eyebrow that says what kind of
 * content follows, a heading that says the one thing, and an optional exit.
 */
export function SectionHeading({
  eyebrow,
  title,
  intro,
  link,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  link?: { label: string; href: string };
}) {
  return (
    <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
      <div className="max-w-xl">
        <p className="label text-ink/45">{eyebrow}</p>
        <h2 className="mt-4 text-[2rem] sm:text-[2.75rem]">{title}</h2>
        {intro ? (
          <p className="mt-4 text-[0.9375rem] leading-relaxed text-ink/65">{intro}</p>
        ) : null}
      </div>
      {link ? (
        <Link
          href={link.href}
          className="group inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-ink"
        >
          {link.label}
          <ArrowIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
        </Link>
      ) : null}
    </div>
  );
}

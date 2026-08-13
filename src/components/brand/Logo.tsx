import Link from "next/link";

/**
 * The mark is a bowl seen from above with two ears — the same circle the hero
 * portrait sits in. It must never read as a cookie: no filling, no ridged
 * edge, no two-disc stack, and never the snack brand's blue.
 */
export function CatMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
      <path d="M8 13 L6.5 3.5 L15 8.5 Z" fill="currentColor" />
      <path d="M32 13 L33.5 3.5 L25 8.5 Z" fill="currentColor" />
      <circle cx="20" cy="24" r="14" fill="currentColor" />
      <circle cx="14.6" cy="21" r="2.6" fill="#F28C28" />
      <circle cx="25.4" cy="21" r="2.6" fill="#F28C28" />
      <path
        d="M20 27 v2.4 M20 29.4 c0 2.6 -3.2 3.2 -4.6 1.5 M20 29.4 c0 2.6 3.2 3.2 4.6 1.5"
        stroke="#F7F3EA"
        strokeWidth="1.5"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}

export function Logo({
  className = "",
  href = "/",
}: {
  className?: string;
  href?: string;
}) {
  return (
    <Link
      href={href}
      className={`group inline-flex items-center gap-2.5 ${className}`}
      aria-label="OREO — home"
    >
      <CatMark className="h-8 w-8 text-ink transition-colors duration-300 group-hover:text-orange" />
      <span className="font-display text-[1.375rem] font-extrabold tracking-[-0.06em] leading-none">
        OREO
      </span>
    </Link>
  );
}

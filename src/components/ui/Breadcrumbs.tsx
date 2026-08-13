import Link from "next/link";
import { JsonLd, breadcrumbSchema } from "@/lib/seo/schema";

export interface Crumb {
  name: string;
  path: string;
}

/** Renders the trail and its structured data together, so they can't drift. */
export function Breadcrumbs({ trail }: { trail: Crumb[] }) {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, ...trail])} />
      <nav aria-label="Breadcrumb">
        <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-ink/50">
          <li>
            <Link href="/" className="transition-colors hover:text-ink">
              Home
            </Link>
          </li>
          {trail.map((crumb, i) => {
            const last = i === trail.length - 1;
            return (
              <li key={crumb.path} className="flex items-center gap-2">
                <span aria-hidden="true" className="text-ink/25">
                  /
                </span>
                {last ? (
                  <span className="text-ink/70">{crumb.name}</span>
                ) : (
                  <Link href={crumb.path} className="transition-colors hover:text-ink">
                    {crumb.name}
                  </Link>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}

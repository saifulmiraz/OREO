import Link from "next/link";
import { CatMark } from "@/components/brand/Logo";
import { footerNav, site } from "@/lib/data/site";

const socials = [
  { label: "Facebook", href: site.social.facebook },
  { label: "Instagram", href: site.social.instagram },
  { label: "TikTok", href: site.social.tiktok },
];

export function Footer() {
  return (
    <footer className="shelf bg-cream">
      <div className="mx-auto max-w-[88rem] px-5 py-16 lg:px-8 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_repeat(3,1fr)_1fr]">
          <div className="max-w-xs">
            <CatMark className="h-10 w-10 text-ink" />
            <p className="mt-5 font-display text-[1.75rem] leading-[1.05] tracking-[-0.04em]">
              For every cat that deserves a better life.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-ink/60">
              OREO is a cat-food and cat-care company in Bangladesh, named after
              a cat we loved.
            </p>
            <Link
              href="/oreo-story"
              className="mt-4 inline-block text-sm font-semibold underline decoration-ink/25 underline-offset-4 transition-colors hover:decoration-ink"
            >
              Read his story
            </Link>
          </div>

          {footerNav.map((column) => (
            <nav key={column.heading} aria-label={column.heading}>
              <h2 className="label text-ink/45">{column.heading}</h2>
              <ul className="mt-5 space-y-3">
                {column.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-[0.9375rem] text-ink/70 transition-colors hover:text-ink"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <nav aria-label="Follow">
            <h2 className="label text-ink/45">Follow</h2>
            <ul className="mt-5 space-y-3">
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[0.9375rem] text-ink/70 transition-colors hover:text-ink"
                  >
                    {s.label}
                  </a>
                </li>
              ))}
              <li>
                <Link
                  href="/contact"
                  className="text-[0.9375rem] text-ink/70 transition-colors hover:text-ink"
                >
                  WhatsApp
                </Link>
              </li>
            </ul>
          </nav>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-ink/10 pt-8 text-xs text-ink/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} OREO · Bangladesh</p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            <li>
              <Link href="/privacy" className="transition-colors hover:text-ink">
                Privacy
              </Link>
            </li>
            <li>
              <Link href="/terms" className="transition-colors hover:text-ink">
                Terms
              </Link>
            </li>
            <li>
              <Link href="/returns" className="transition-colors hover:text-ink">
                Returns
              </Link>
            </li>
          </ul>
        </div>

        <p className="mt-6 max-w-2xl text-[0.6875rem] leading-relaxed text-ink/40">
          OREO sells cat food and cat-care products. Nothing on this site is
          veterinary advice. For medical conditions or prescription diets,
          please consult a qualified veterinarian.
        </p>
      </div>
    </footer>
  );
}

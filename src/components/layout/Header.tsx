"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Logo } from "@/components/brand/Logo";
import { primaryNav, site } from "@/lib/data/site";
import { cn } from "@/lib/utils/format";
import { useCart } from "@/components/ui/CartProvider";
import { CartIcon, CloseIcon, MenuIcon, SearchIcon, UserIcon } from "@/components/ui/icons";

export function Header() {
  const [open, setOpen] = useState(false);
  const [lifted, setLifted] = useState(false);
  const { count, ready } = useCart();

  useEffect(() => {
    const onScroll = () => setLifted(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // The drawer traps the page behind it; Escape always gets you out.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-100 focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-cream"
      >
        Skip to content
      </a>

      <div className="bg-ink text-cream">
        <p className="mx-auto flex max-w-[88rem] items-center justify-center gap-2 px-5 py-2.5 text-center text-[0.75rem] font-medium tracking-wide">
          Cash on delivery across Bangladesh
          <span aria-hidden="true" className="text-cream/35">
            ·
          </span>
          <span className="hidden sm:inline text-cream/70">
            Questions about your cat? Message us.
          </span>
        </p>
      </div>

      <header
        className={cn(
          "sticky top-0 z-50 bg-cream/92 backdrop-blur transition-shadow duration-300",
          lifted ? "shadow-[0_1px_0_0_rgba(23,23,23,0.14)]" : "border-b border-ink/10",
        )}
      >
        <div className="mx-auto flex h-16 max-w-[88rem] items-center gap-4 px-5 md:h-20 lg:px-8">
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            aria-expanded={open}
            className="-ml-2 grid h-11 w-11 place-items-center rounded-full text-ink lg:hidden"
          >
            <MenuIcon className="h-6 w-6" />
          </button>

          <Logo className="lg:mr-8" />

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-7">
              {primaryNav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="relative py-2 text-[0.9375rem] font-medium text-ink/75 transition-colors hover:text-ink after:absolute after:bottom-0 after:left-0 after:h-px after:w-0 after:bg-ink after:transition-all after:duration-300 hover:after:w-full"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="ml-auto flex items-center gap-1">
            <Link
              href="/search"
              aria-label="Search products"
              className="grid h-11 w-11 place-items-center rounded-full text-ink transition-colors hover:bg-ink/6"
            >
              <SearchIcon className="h-5 w-5" />
            </Link>
            <Link
              href="/account"
              aria-label="Your account"
              className="hidden h-11 w-11 place-items-center rounded-full text-ink transition-colors hover:bg-ink/6 sm:grid"
            >
              <UserIcon className="h-5 w-5" />
            </Link>
            <Link
              href="/cart"
              className="relative grid h-11 w-11 place-items-center rounded-full text-ink transition-colors hover:bg-ink/6"
              aria-label={ready && count > 0 ? `Cart, ${count} items` : "Cart, empty"}
            >
              <CartIcon className="h-5 w-5" />
              {ready && count > 0 ? (
                <span className="tabular absolute right-1 top-1 grid h-[18px] min-w-[18px] place-items-center rounded-full bg-orange px-1 text-[0.625rem] font-bold text-white">
                  {count}
                </span>
              ) : null}
            </Link>
          </div>
        </div>
      </header>

      {/* Mobile drawer */}
      <div
        className={cn(
          "fixed inset-0 z-70 lg:hidden",
          open ? "pointer-events-auto" : "pointer-events-none",
        )}
        aria-hidden={!open}
      >
        <button
          type="button"
          tabIndex={-1}
          aria-label="Close menu"
          onClick={() => setOpen(false)}
          className={cn(
            "absolute inset-0 bg-ink/45 transition-opacity duration-300",
            open ? "opacity-100" : "opacity-0",
          )}
        />
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className={cn(
            "absolute inset-y-0 left-0 flex w-[85%] max-w-sm flex-col bg-cream transition-transform duration-400 ease-(--ease-bowl)",
            open ? "translate-x-0" : "-translate-x-full",
          )}
        >
          <div className="flex h-16 items-center justify-between border-b border-ink/10 px-5">
            <Logo />
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close menu"
              className="-mr-2 grid h-11 w-11 place-items-center rounded-full"
            >
              <CloseIcon className="h-6 w-6" />
            </button>
          </div>

          <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-5 py-6">
            <ul className="space-y-1">
              {primaryNav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="block rounded-2xl px-3 py-3.5 font-display text-xl font-extrabold tracking-[-0.03em] transition-colors hover:bg-ink/5"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-8 border-t border-ink/10 pt-6">
              <ul className="space-y-1">
                {[
                  { label: "Our story", href: "/oreo-story" },
                  { label: "Delivery", href: "/shipping" },
                  { label: "Contact", href: "/contact" },
                ].map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className="block px-3 py-2.5 text-[0.9375rem] text-ink/70"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </nav>

          <div className="border-t border-ink/10 p-5">
            <Link
              href="/account"
              onClick={() => setOpen(false)}
              className="btn btn-primary w-full"
            >
              Sign in
            </Link>
            <p className="mt-4 text-center text-xs text-ink/50">
              {site.email}
            </p>
          </div>
        </div>
      </div>
    </>
  );
}

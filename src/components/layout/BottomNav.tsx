"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCart } from "@/components/ui/CartProvider";
import { cn } from "@/lib/utils/format";
import { CartIcon, HomeIcon, SearchIcon, ShopIcon, UserIcon } from "@/components/ui/icons";

const items = [
  { label: "Home", href: "/", Icon: HomeIcon },
  { label: "Shop", href: "/shop", Icon: ShopIcon },
  { label: "Search", href: "/search", Icon: SearchIcon },
  { label: "Cart", href: "/cart", Icon: CartIcon },
  { label: "Account", href: "/account", Icon: UserIcon },
];

/**
 * Phones are the primary device here, so the five things people do most get a
 * permanent home. Hidden from large screens, where the header already has them.
 */
export function BottomNav() {
  const pathname = usePathname();
  const { count, ready } = useCart();

  return (
    <nav
      aria-label="Quick navigation"
      className="fixed inset-x-0 bottom-0 z-60 border-t border-ink/10 bg-cream/95 pb-[env(safe-area-inset-bottom)] backdrop-blur md:hidden"
    >
      <ul className="flex">
        {items.map(({ label, href, Icon }) => {
          const active = href === "/" ? pathname === "/" : pathname.startsWith(href);
          return (
            <li key={href} className="flex-1">
              <Link
                href={href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "relative flex flex-col items-center gap-1 py-2.5 text-[0.625rem] font-semibold transition-colors",
                  active ? "text-ink" : "text-ink/50",
                )}
              >
                <span className="relative">
                  <Icon className="h-[22px] w-[22px]" />
                  {label === "Cart" && ready && count > 0 ? (
                    <span className="tabular absolute -right-2 -top-1 grid h-4 min-w-4 place-items-center rounded-full bg-orange px-1 text-[0.5625rem] font-bold text-white">
                      {count}
                    </span>
                  ) : null}
                </span>
                {label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

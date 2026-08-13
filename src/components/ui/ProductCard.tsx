"use client";

import Link from "next/link";
import { useState } from "react";
import type { Product } from "@/types/catalog";
import { PackArt } from "@/components/art/PackArt";
import { availabilityLabel, availabilityTone, isBuyable } from "@/lib/utils/availability";
import { cn, discountPercent, formatPrice, pricePerKg } from "@/lib/utils/format";
import { CheckIcon, HeartIcon, PlusIcon } from "./icons";
import { useCart } from "./CartProvider";

export function ProductCard({ product }: { product: Product }) {
  const [variantIndex, setVariantIndex] = useState(0);
  const [justAdded, setJustAdded] = useState(false);
  const [saved, setSaved] = useState(false);
  const { add } = useCart();

  const variant = product.variants[variantIndex];
  const discount = discountPercent(variant.pricePoisha, variant.comparePricePoisha);
  const perKg = pricePerKg(variant.pricePoisha, variant.grams);
  const buyable = isBuyable(variant.availability);

  function handleAdd() {
    add({ productId: product.id, variantId: variant.id });
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1600);
  }

  return (
    <article className="group relative flex h-full flex-col">
      <div className="relative overflow-hidden rounded-(--radius-bowl) bg-beige">
        <Link href={`/product/${product.slug}`} tabIndex={-1} aria-hidden="true">
          <PackArt
            foodType={product.foodType}
            brand={product.brand.name}
            seed={product.id}
            className="aspect-square w-full transition-transform duration-500 ease-(--ease-bowl) group-hover:scale-[1.03]"
          />
        </Link>

        {discount ? (
          <span className="absolute left-4 top-4 rounded-full bg-orange px-3 py-1 text-[0.6875rem] font-bold text-white">
            −{discount}%
          </span>
        ) : null}

        <button
          type="button"
          onClick={() => setSaved((s) => !s)}
          aria-pressed={saved}
          aria-label={saved ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
          className="absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-full bg-paper/85 text-ink backdrop-blur transition hover:bg-paper"
        >
          <HeartIcon className={cn("h-[18px] w-[18px]", saved && "text-orange")} filled={saved} />
        </button>
      </div>

      <div className="flex flex-1 flex-col pt-5">
        <p className="label text-ink/45">{product.brand.name}</p>

        <h3 className="mt-2 text-lg leading-tight tracking-[-0.02em]">
          <Link href={`/product/${product.slug}`} className="after:absolute after:inset-0 after:content-['']">
            {product.name}
          </Link>
        </h3>

        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-ink/60">
          {product.summary}
        </p>

        {product.variants.length > 1 ? (
          <div className="relative z-10 mt-4 flex flex-wrap gap-2" role="group" aria-label="Choose a size">
            {product.variants.map((v, i) => (
              <button
                key={v.id}
                type="button"
                onClick={() => setVariantIndex(i)}
                aria-pressed={i === variantIndex}
                className={cn(
                  "rounded-full border px-3 py-1.5 text-xs font-semibold transition",
                  i === variantIndex
                    ? "border-ink bg-ink text-cream"
                    : "border-ink/20 text-ink/70 hover:border-ink/50",
                )}
              >
                {v.size}
              </button>
            ))}
          </div>
        ) : (
          <p className="mt-4 text-xs font-semibold text-ink/55">{variant.size}</p>
        )}

        <div className="mt-auto flex items-end justify-between gap-3 pt-5">
          <div>
            <div className="flex items-baseline gap-2">
              <span className="tabular text-lg font-bold">{formatPrice(variant.pricePoisha)}</span>
              {variant.comparePricePoisha ? (
                <span className="tabular text-sm text-ink/40 line-through">
                  {formatPrice(variant.comparePricePoisha)}
                </span>
              ) : null}
            </div>
            <p className="mt-1 flex items-center gap-2 text-[0.6875rem] font-medium">
              <span className={availabilityTone[variant.availability]}>
                {availabilityLabel[variant.availability]}
              </span>
              {perKg ? <span className="tabular text-ink/40">{perKg}</span> : null}
            </p>
          </div>

          <button
            type="button"
            onClick={handleAdd}
            disabled={!buyable}
            aria-label={`Add ${product.brand.name} ${product.name}, ${variant.size}, to cart`}
            className={cn(
              "relative z-10 grid h-11 w-11 shrink-0 place-items-center rounded-full transition duration-300",
              buyable
                ? "bg-ink text-cream hover:bg-orange hover:text-white"
                : "cursor-not-allowed bg-ink/8 text-ink/30",
            )}
          >
            {justAdded ? <CheckIcon className="h-5 w-5" /> : <PlusIcon className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <span className="sr-only" role="status">
        {justAdded ? `${product.name} added to cart` : ""}
      </span>
    </article>
  );
}

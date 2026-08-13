"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { Product } from "@/types/catalog";
import { useCart } from "@/components/ui/CartProvider";
import { CheckIcon, HeartIcon } from "@/components/ui/icons";
import { availabilityLabel, availabilityTone, isBuyable } from "@/lib/utils/availability";
import { cn, discountPercent, formatPrice, pricePerKg } from "@/lib/utils/format";

export function ProductBuyBox({ product }: { product: Product }) {
  const [variantIndex, setVariantIndex] = useState(() =>
    Math.max(
      0,
      product.variants.findIndex((v) => isBuyable(v.availability)),
    ),
  );
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const [saved, setSaved] = useState(false);
  const { add } = useCart();
  const router = useRouter();

  const variant = product.variants[variantIndex];
  const buyable = isBuyable(variant.availability);
  const discount = discountPercent(variant.pricePoisha, variant.comparePricePoisha);
  const perKg = pricePerKg(variant.pricePoisha, variant.grams);

  function addToCart() {
    add({ productId: product.id, variantId: variant.id, quantity });
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1800);
  }

  function buyNow() {
    add({ productId: product.id, variantId: variant.id, quantity });
    router.push("/cart");
  }

  return (
    <div>
      <div className="flex items-baseline gap-3">
        <span className="tabular text-3xl font-bold">{formatPrice(variant.pricePoisha)}</span>
        {variant.comparePricePoisha ? (
          <>
            <span className="tabular text-lg text-ink/40 line-through">
              {formatPrice(variant.comparePricePoisha)}
            </span>
            {discount ? (
              <span className="rounded-full bg-orange px-2.5 py-1 text-xs font-bold text-white">
                −{discount}%
              </span>
            ) : null}
          </>
        ) : null}
      </div>

      <p className="mt-2 flex items-center gap-3 text-sm">
        <span className={cn("font-semibold", availabilityTone[variant.availability])}>
          {availabilityLabel[variant.availability]}
        </span>
        {perKg ? <span className="tabular text-ink/45">{perKg}</span> : null}
      </p>

      <fieldset className="mt-8">
        <legend className="label mb-3 text-ink/45">Size</legend>
        <div className="flex flex-wrap gap-2">
          {product.variants.map((v, i) => {
            const selectable = isBuyable(v.availability);
            return (
              <button
                key={v.id}
                type="button"
                onClick={() => setVariantIndex(i)}
                aria-pressed={i === variantIndex}
                className={cn(
                  "rounded-full border px-4 py-2.5 text-sm font-semibold transition",
                  i === variantIndex
                    ? "border-ink bg-ink text-cream"
                    : "border-ink/20 text-ink/75 hover:border-ink/50",
                  !selectable && "line-through opacity-45",
                )}
              >
                {v.size}
              </button>
            );
          })}
        </div>
      </fieldset>

      <div className="mt-7 flex items-center gap-4">
        <label htmlFor="quantity" className="label text-ink/45">
          Qty
        </label>
        <div className="flex items-center rounded-full border border-ink/20">
          <button
            type="button"
            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
            disabled={quantity <= 1}
            aria-label="Decrease quantity"
            className="grid h-11 w-11 place-items-center rounded-full text-lg disabled:opacity-30"
          >
            −
          </button>
          <input
            id="quantity"
            type="number"
            min={1}
            max={99}
            value={quantity}
            onChange={(e) =>
              setQuantity(Math.min(99, Math.max(1, Number(e.target.value) || 1)))
            }
            className="tabular w-12 border-none bg-transparent text-center text-sm font-semibold [appearance:textfield] focus:outline-none [&::-webkit-inner-spin-button]:appearance-none"
          />
          <button
            type="button"
            onClick={() => setQuantity((q) => Math.min(99, q + 1))}
            aria-label="Increase quantity"
            className="grid h-11 w-11 place-items-center rounded-full text-lg"
          >
            +
          </button>
        </div>
      </div>

      <div className="mt-8 flex flex-col gap-3">
        <div className="flex gap-3">
          <button
            type="button"
            onClick={addToCart}
            disabled={!buyable}
            className={cn(
              "btn flex-1",
              buyable ? "btn-primary" : "cursor-not-allowed bg-ink/8 text-ink/35",
            )}
          >
            {added ? (
              <>
                <CheckIcon className="h-4 w-4" />
                Added
              </>
            ) : buyable ? (
              "Add to cart"
            ) : (
              "Sold out"
            )}
          </button>

          <button
            type="button"
            onClick={() => setSaved((s) => !s)}
            aria-pressed={saved}
            aria-label={saved ? "Remove from wishlist" : "Save to wishlist"}
            className="btn btn-ghost w-14 px-0"
          >
            <HeartIcon className={cn("h-5 w-5", saved && "text-orange")} filled={saved} />
          </button>
        </div>

        {buyable ? (
          <button type="button" onClick={buyNow} className="btn btn-ghost w-full">
            Buy now
          </button>
        ) : null}
      </div>

      <p className="sr-only" role="status">
        {added ? `${product.name} added to cart` : ""}
      </p>

      <p className="mt-6 text-sm leading-relaxed text-ink/55">
        Cash on delivery. We confirm every order by phone before it ships.
      </p>
    </div>
  );
}

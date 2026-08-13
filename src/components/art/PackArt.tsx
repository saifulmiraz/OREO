import type { FoodType } from "@/types/catalog";

/**
 * Stand-in packaging for demo products.
 *
 * Each food type gets its own silhouette so a shelf of six products still
 * reads at a glance. When supplier photography arrives, swap this component
 * for next/image inside ProductCard — the aspect ratio is already 1:1.
 */
export function PackArt({
  foodType,
  brand,
  seed,
  className = "",
}: {
  foodType: FoodType;
  brand: string;
  /** Product id — keeps the tint stable between server and client renders. */
  seed: string;
  className?: string;
}) {
  const tints = ["#E8DCCB", "#EFE6D6", "#DED2C0", "#E4DACE"];
  const tint = tints[[...seed].reduce((a, c) => a + c.charCodeAt(0), 0) % tints.length];
  const initial = brand.charAt(0).toUpperCase();

  return (
    <svg
      viewBox="0 0 300 300"
      className={className}
      role="presentation"
      aria-hidden="true"
    >
      <rect width="300" height="300" fill={tint} />

      {foodType === "dry" && (
        <g>
          <path
            d="M92 96 h116 a10 10 0 0 1 10 10 v134 a10 10 0 0 1 -10 10 h-116 a10 10 0 0 1 -10 -10 v-134 a10 10 0 0 1 10 -10 z"
            fill="#171717"
          />
          <path d="M92 96 l24 -22 h68 l24 22 z" fill="#171717" opacity="0.72" />
          <rect x="104" y="150" width="92" height="30" rx="6" fill="#F7F3EA" />
          <circle cx="150" cy="126" r="13" fill="#F28C28" />
        </g>
      )}

      {foodType === "wet" && (
        <g>
          <path
            d="M96 92 h108 a8 8 0 0 1 8 8 v146 a8 8 0 0 1 -8 8 h-108 a8 8 0 0 1 -8 -8 v-146 a8 8 0 0 1 8 -8 z"
            fill="#171717"
          />
          <path d="M88 92 h124 v14 h-124 z" fill="#F28C28" />
          <rect x="108" y="160" width="84" height="26" rx="5" fill="#F7F3EA" />
        </g>
      )}

      {foodType === "treat" && (
        <g>
          <path
            d="M110 104 h80 a12 12 0 0 1 12 12 v112 a12 12 0 0 1 -12 12 h-80 a12 12 0 0 1 -12 -12 v-112 a12 12 0 0 1 12 -12 z"
            fill="#171717"
          />
          <circle cx="150" cy="150" r="18" fill="#F28C28" />
          <rect x="116" y="188" width="68" height="22" rx="5" fill="#F7F3EA" />
        </g>
      )}

      {foodType === "litter" && (
        <g>
          <path
            d="M84 110 c22 -14 110 -14 132 0 v122 c-22 14 -110 14 -132 0 z"
            fill="#171717"
          />
          <rect x="108" y="164" width="84" height="28" rx="6" fill="#F7F3EA" />
          <circle cx="150" cy="136" r="11" fill="#718C72" />
        </g>
      )}

      {foodType === "accessory" && (
        <g>
          <path
            d="M70 150 h160 c0 46 -36 78 -80 78 s-80 -32 -80 -78 z"
            fill="#171717"
          />
          <ellipse cx="150" cy="150" rx="80" ry="20" fill="#F28C28" />
        </g>
      )}

      <text
        x="150"
        y="288"
        textAnchor="middle"
        fontSize="13"
        fontWeight="700"
        letterSpacing="4"
        fill="#171717"
        opacity="0.35"
      >
        {initial}
      </text>
    </svg>
  );
}

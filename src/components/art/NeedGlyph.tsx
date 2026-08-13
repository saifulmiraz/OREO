/**
 * One glyph per collection, drawn from the same head shape so the set reads as
 * a family. Differences carry the meaning: size for life stage, a wider head
 * for Persian, a roof for indoor, a bowl line for sterilised.
 */
const stroke = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

function Head({ scale = 1, wide = 1 }: { scale?: number; wide?: number }) {
  const rx = 8 * scale * wide;
  const ry = 7 * scale;
  return (
    <g transform="translate(20 21)">
      <path d={`M${-rx * 0.82} ${-ry * 0.55} L${-rx * 0.95} ${-ry - 5 * scale} L${-rx * 0.15} ${-ry * 0.92} Z`} {...stroke} />
      <path d={`M${rx * 0.82} ${-ry * 0.55} L${rx * 0.95} ${-ry - 5 * scale} L${rx * 0.15} ${-ry * 0.92} Z`} {...stroke} />
      <ellipse cx="0" cy="0" rx={rx} ry={ry} {...stroke} />
    </g>
  );
}

export function NeedGlyph({ slug, className = "" }: { slug: string; className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
      {slug === "kitten" && (
        <>
          <Head scale={0.7} />
          <circle cx="17" cy="20" r="1.1" fill="currentColor" />
          <circle cx="23" cy="20" r="1.1" fill="currentColor" />
        </>
      )}

      {slug === "adult" && (
        <>
          <Head />
          <circle cx="16.5" cy="20" r="1.3" fill="currentColor" />
          <circle cx="23.5" cy="20" r="1.3" fill="currentColor" />
        </>
      )}

      {slug === "senior" && (
        <>
          <Head />
          <path d="M14.5 20.5 q2 1.6 4 0 M21.5 20.5 q2 1.6 4 0" {...stroke} />
        </>
      )}

      {slug === "persian" && (
        <>
          <Head wide={1.22} />
          <circle cx="16" cy="20" r="1.3" fill="currentColor" />
          <circle cx="24" cy="20" r="1.3" fill="currentColor" />
          <path d="M20 23.5 v1.5" {...stroke} />
        </>
      )}

      {slug === "indoor" && (
        <>
          <path d="M6 18 L20 7 L34 18 V33 H6 Z" {...stroke} opacity="0.5" />
          <g transform="translate(0 4) scale(0.78) translate(5.6 5.6)">
            <Head scale={0.9} />
          </g>
        </>
      )}

      {slug === "sterilised" && (
        <>
          <Head scale={0.85} />
          <path d="M9 31 q11 5 22 0" {...stroke} />
          <path d="M9 31 h22" {...stroke} opacity="0.4" />
        </>
      )}
    </svg>
  );
}

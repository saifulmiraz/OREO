import type { Product } from "@/types/catalog";
import { categories } from "@/lib/data/catalog";

/**
 * Supplier information.
 *
 * Each block renders only what the supplier has actually given us. Where a
 * field is empty we say so plainly instead of hiding the section — an owner
 * checking for ingredients deserves to know the answer is "we don't have it
 * yet", not to be left wondering whether they missed it.
 */

const TRAIT_COPY: Record<string, string> = {
  persian: "Persian and other flat-faced breeds",
  indoor: "Cats that live entirely indoors",
  outdoor: "Cats that go outside",
  sterilised: "Sterilised or neutered cats",
  hairball: "Cats that bring up hairballs",
  "weight-control": "Cats that need to lose or hold weight",
  "sensitive-stomach": "Cats with a sensitive stomach",
  hydration: "Cats that don't drink much water",
  "grain-free": "Grain-free diets",
  dental: "Cats that need help with tartar",
};

const LIFE_STAGE_COPY: Record<string, string> = {
  kitten: "Kittens under 1 year",
  adult: "Adult cats, 1–7 years",
  senior: "Senior cats, 7 years and over",
  all: "Cats of any age",
};

function Block({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="border-t border-ink/10 py-7">
      <h3 className="text-base font-bold tracking-[-0.01em]">{title}</h3>
      <div className="mt-3 text-[0.9375rem] leading-relaxed text-ink/70">{children}</div>
    </section>
  );
}

function Pending({ what }: { what: string }) {
  return (
    <p className="text-ink/50">
      We haven&rsquo;t received {what} from the supplier yet, so we&rsquo;re not
      printing any. Message us and we&rsquo;ll check the pack for you.
    </p>
  );
}

export function ProductDetails({ product }: { product: Product }) {
  const categoryName = categories.find((c) => c.slug === product.category)?.name ?? "";

  return (
    <div>
      <Block title="About this product">
        <p>{product.summary}</p>
        <dl className="mt-5 grid gap-x-8 gap-y-3 sm:grid-cols-2">
          <div className="flex justify-between gap-4 border-b border-ink/8 pb-2">
            <dt className="text-ink/50">Brand</dt>
            <dd className="font-medium">{product.brand.name}</dd>
          </div>
          <div className="flex justify-between gap-4 border-b border-ink/8 pb-2">
            <dt className="text-ink/50">Category</dt>
            <dd className="font-medium">{categoryName}</dd>
          </div>
          <div className="flex justify-between gap-4 border-b border-ink/8 pb-2">
            <dt className="text-ink/50">Sizes</dt>
            <dd className="font-medium">{product.variants.map((v) => v.size).join(", ")}</dd>
          </div>
          <div className="flex justify-between gap-4 border-b border-ink/8 pb-2">
            <dt className="text-ink/50">Life stage</dt>
            <dd className="font-medium">{LIFE_STAGE_COPY[product.lifeStage]}</dd>
          </div>
        </dl>
      </Block>

      <Block title="Suitable for">
        {product.traits.length ? (
          <ul className="flex flex-wrap gap-2">
            {[product.lifeStage, ...product.traits].map((key) => {
              const copy = TRAIT_COPY[key] ?? LIFE_STAGE_COPY[key];
              if (!copy) return null;
              return (
                <li
                  key={key}
                  className="rounded-full border border-ink/15 bg-beige/50 px-3.5 py-1.5 text-sm"
                >
                  {copy}
                </li>
              );
            })}
          </ul>
        ) : (
          <p>{LIFE_STAGE_COPY[product.lifeStage]}.</p>
        )}
      </Block>

      <Block title="Ingredients">
        {product.ingredients.length ? (
          <p>{product.ingredients.join(", ")}.</p>
        ) : (
          <Pending what="the ingredient list" />
        )}
      </Block>

      <Block title="Guaranteed analysis">
        {product.guaranteedAnalysis.length ? (
          <dl className="grid gap-x-8 gap-y-2 sm:grid-cols-2">
            {product.guaranteedAnalysis.map((row) => (
              <div key={row.label} className="flex justify-between gap-4 border-b border-ink/8 pb-2">
                <dt className="text-ink/50">{row.label}</dt>
                <dd className="tabular font-medium">{row.value}</dd>
              </div>
            ))}
          </dl>
        ) : (
          <Pending what="the guaranteed analysis" />
        )}
      </Block>

      <Block title="Feeding guidance">
        {product.feedingGuide ? (
          <p>{product.feedingGuide}</p>
        ) : (
          <p className="text-ink/50">
            Follow the feeding chart printed on the pack — it&rsquo;s matched to
            this exact recipe. If you&rsquo;re switching foods, mix the new one
            in over about a week rather than changing in a day.
          </p>
        )}
      </Block>

      <Block title="Storage">
        {product.storage ? (
          <p>{product.storage}</p>
        ) : (
          <p className="text-ink/50">
            Keep the pack sealed, dry and out of direct sun. Dhaka humidity turns
            an open bag of kibble stale faster than the date on it suggests.
          </p>
        )}
      </Block>

      <Block title="Origin and importer">
        {product.countryOfOrigin || product.importer ? (
          <dl className="grid gap-2">
            {product.countryOfOrigin ? (
              <div className="flex justify-between gap-4 border-b border-ink/8 pb-2">
                <dt className="text-ink/50">Country of origin</dt>
                <dd className="font-medium">{product.countryOfOrigin}</dd>
              </div>
            ) : null}
            {product.importer ? (
              <div className="flex justify-between gap-4 border-b border-ink/8 pb-2">
                <dt className="text-ink/50">Importer</dt>
                <dd className="font-medium">{product.importer}</dd>
              </div>
            ) : null}
          </dl>
        ) : (
          <Pending what="origin and importer details" />
        )}
      </Block>

      <Block title="Expiry and batch">
        <p className="text-ink/50">
          Expiry and batch numbers are printed on each pack and vary by delivery.
          We ship the longest-dated stock we hold. Ask us before you order if you
          need a specific date.
        </p>
      </Block>

      <p className="border-t border-ink/10 pt-7 text-xs leading-relaxed text-ink/45">
        Nothing on this page is veterinary advice. For medical conditions or a
        prescription diet, talk to a qualified veterinarian.
      </p>
    </div>
  );
}

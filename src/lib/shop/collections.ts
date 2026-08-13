import type { Product, Trait } from "@/types/catalog";
import { categories } from "@/lib/data/catalog";

/**
 * A collection is any shelf that has its own URL under /shop.
 *
 * Three kinds live here — categories, life stages and traits — because from a
 * customer's side of the screen they are the same thing: a named shelf. Keeping
 * them in one list means /shop/[collection] has a single lookup and the sitemap
 * has a single source.
 */
export interface Collection {
  slug: string;
  name: string;
  /** Page heading. Usually the same as name, occasionally longer. */
  heading: string;
  /** One or two sentences under the heading. Plain language, no selling. */
  intro: string;
  kind: "category" | "life-stage" | "trait";
  matches: (product: Product) => boolean;
}

const categoryCollections: Collection[] = categories.map((category) => ({
  slug: category.slug,
  name: category.name,
  heading: category.name,
  intro: category.blurb,
  kind: "category",
  matches: (product) => product.category === category.slug,
}));

const lifeStageCollections: Collection[] = [
  {
    slug: "kitten",
    name: "Kitten",
    heading: "Food for kittens",
    intro:
      "Up to about twelve months. Kittens eat far more for their size than adults do, and they eat it in small amounts all day.",
    kind: "life-stage",
    matches: (p) => p.lifeStage === "kitten",
  },
  {
    slug: "adult",
    name: "Adult",
    heading: "Food for adult cats",
    intro:
      "Roughly one to seven years. Most cats stay on the same adult food for years, so the size you buy matters as much as the recipe.",
    kind: "life-stage",
    matches: (p) => p.lifeStage === "adult",
  },
  {
    slug: "senior",
    name: "Senior",
    heading: "Food for senior cats",
    intro:
      "Seven years and over. Older cats often eat less, drink less and chew less comfortably than they used to.",
    kind: "life-stage",
    matches: (p) => p.lifeStage === "senior",
  },
];

const traitCollections: { slug: string; trait: Trait; name: string; heading: string; intro: string }[] = [
  {
    slug: "persian",
    trait: "persian",
    name: "Persian",
    heading: "For Persian cats",
    intro:
      "Flat faces struggle with ordinary kibble shapes, and long coats swallow a lot of hair during grooming.",
  },
  {
    slug: "indoor",
    trait: "indoor",
    name: "Indoor",
    heading: "For indoor cats",
    intro:
      "Cats that never go out move less and groom more. These are the foods built around that.",
  },
  {
    slug: "sterilised",
    trait: "sterilised",
    name: "Sterilised",
    heading: "For sterilised cats",
    intro:
      "Appetite often goes up after neutering while activity goes down. These formulas are lighter for the same bowl size.",
  },
  {
    slug: "hairball",
    trait: "hairball",
    name: "Hairball",
    heading: "Hairball control",
    intro: "Higher fibre, to move swallowed hair through instead of back up.",
  },
  {
    slug: "sensitive-stomach",
    trait: "sensitive-stomach",
    name: "Sensitive stomach",
    heading: "For sensitive stomachs",
    intro:
      "Simpler recipes for cats that react to a change of food. Change food slowly regardless — a week of mixing, not a day.",
  },
];

export const collections: Collection[] = [
  ...categoryCollections,
  ...lifeStageCollections,
  ...traitCollections.map<Collection>((t) => ({
    slug: t.slug,
    name: t.name,
    heading: t.heading,
    intro: t.intro,
    kind: "trait",
    matches: (p) => p.traits.includes(t.trait),
  })),
];

export function getCollection(slug: string): Collection | null {
  return collections.find((c) => c.slug === slug) ?? null;
}

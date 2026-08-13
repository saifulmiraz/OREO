import type { Product } from "@/types/catalog";
import { lowestPrice } from "@/lib/shop/filter";

/**
 * The cat food finder.
 *
 * Rule-based on purpose. Every recommendation carries the reasons that
 * produced it, so an owner can disagree with the reasoning rather than
 * trusting a black box — and so we can never accidentally imply a diagnosis.
 *
 * What this does NOT do, deliberately:
 *   - calculate portions or calories (that needs data the supplier hasn't given us)
 *   - handle medical conditions or prescription diets
 *   - rank by anything we can't explain in one sentence
 */

export type Age = "kitten" | "adult" | "senior";
export type Lifestyle = "indoor" | "outdoor" | "mixed";
export type Priority = "budget" | "everyday" | "premium" | "weight";

export interface CatAnswers {
  name: string;
  age: Age;
  breed: string;
  /** Kilograms. Optional — the finder works without it. */
  weightKg: number | null;
  lifestyle: Lifestyle;
  sterilised: boolean;
  currentFood: string;
  priority: Priority;
}

export interface Recommendation {
  product: Product;
  score: number;
  /** Plain sentences, shown to the owner in this order. */
  reasons: string[];
}

export const AGE_OPTIONS: { value: Age; label: string; note: string }[] = [
  { value: "kitten", label: "Kitten", note: "Under 1 year" },
  { value: "adult", label: "Adult", note: "1–7 years" },
  { value: "senior", label: "Senior", note: "7 years and over" },
];

export const BREED_OPTIONS = [
  "Persian",
  "Domestic",
  "Siamese",
  "British Shorthair",
  "Other",
];

export const LIFESTYLE_OPTIONS: { value: Lifestyle; label: string; note: string }[] = [
  { value: "indoor", label: "Indoor", note: "Never goes out" },
  { value: "outdoor", label: "Outdoor", note: "Comes and goes" },
  { value: "mixed", label: "Mixed", note: "Balcony or supervised" },
];

export const PRIORITY_OPTIONS: { value: Priority; label: string; note: string }[] = [
  { value: "budget", label: "Budget", note: "Lowest cost per kilo" },
  { value: "everyday", label: "Everyday nutrition", note: "Solid, no fuss" },
  { value: "premium", label: "Premium", note: "Best I can buy" },
  { value: "weight", label: "Weight management", note: "Lighter formulas" },
];

/**
 * Life stage is the only hard rule. Everything else adjusts the ranking,
 * because an owner is allowed to buy food we wouldn't have ranked first.
 */
function matchesLifeStage(product: Product, age: Age): boolean {
  return product.lifeStage === age || product.lifeStage === "all";
}

export function recommend(products: Product[], answers: CatAnswers): Recommendation[] {
  const isPersian = answers.breed.toLowerCase() === "persian";

  const eligible = products.filter(
    (p) =>
      (p.foodType === "dry" || p.foodType === "wet") && matchesLifeStage(p, answers.age),
  );

  const cheapestPerKg = Math.min(
    ...eligible
      .flatMap((p) => p.variants)
      .filter((v) => v.grams)
      .map((v) => (v.pricePoisha / (v.grams as number)) * 1000),
  );

  const scored = eligible.map<Recommendation>((product) => {
    const reasons: string[] = [];
    let score = 0;

    if (product.lifeStage === answers.age) {
      score += 5;
      reasons.push(`Made for the ${answers.age} stage.`);
    }

    if (isPersian && product.traits.includes("persian")) {
      score += 4;
      reasons.push("Kibble shape and coat support suit a Persian.");
    }

    if (answers.lifestyle === "indoor" && product.traits.includes("indoor")) {
      score += 3;
      reasons.push("Built for cats that stay inside all day.");
    }

    if (answers.sterilised && product.traits.includes("sterilised")) {
      score += 3;
      reasons.push("Lighter formula for a sterilised cat's appetite.");
    }

    if (
      (isPersian || answers.lifestyle === "indoor") &&
      product.traits.includes("hairball")
    ) {
      score += 2;
      reasons.push("Extra fibre helps with swallowed hair.");
    }

    switch (answers.priority) {
      case "budget": {
        const perKgValues = product.variants
          .filter((v) => v.grams)
          .map((v) => (v.pricePoisha / (v.grams as number)) * 1000);
        const perKg = perKgValues.length ? Math.min(...perKgValues) : null;
        if (perKg !== null && perKg <= cheapestPerKg * 1.35) {
          score += 4;
          reasons.push("One of the lower costs per kilo on the shelf.");
        }
        if (product.tier === "value") score += 2;
        break;
      }
      case "premium":
        if (product.tier === "premium") {
          score += 4;
          reasons.push("Top of our range.");
        }
        break;
      case "weight":
        if (product.traits.includes("weight-control")) {
          score += 5;
          reasons.push("Formulated for weight control.");
        }
        break;
      case "everyday":
        if (product.tier === "everyday") {
          score += 3;
          reasons.push("A straightforward everyday food.");
        }
        break;
    }

    // Don't recommend the food they already buy back to them.
    const current = answers.currentFood.trim().toLowerCase();
    if (
      current &&
      (`${product.brand.name} ${product.name}`.toLowerCase().includes(current) ||
        current.includes(product.name.toLowerCase()))
    ) {
      score -= 6;
      reasons.push("This looks like what you already feed.");
    }

    // Wet food is worth suggesting alongside dry, never instead of it.
    if (product.foodType === "wet" && product.traits.includes("hydration")) {
      score += 1;
      reasons.push("Adds water to the diet, alongside a dry food.");
    }

    return { product, score, reasons };
  });

  return scored
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score || lowestPrice(a.product) - lowestPrice(b.product))
    .slice(0, 6);
}

/* ---------- URL state ---------- *
 * Answers live in the query string so a result page can be bookmarked,
 * shared with a partner, or sent to us over WhatsApp. Nothing is stored
 * server-side, and no cat data is written anywhere in this phase.
 */

export function answersToParams(answers: CatAnswers): URLSearchParams {
  const params = new URLSearchParams({
    name: answers.name,
    age: answers.age,
    breed: answers.breed,
    lifestyle: answers.lifestyle,
    sterilised: answers.sterilised ? "yes" : "no",
    priority: answers.priority,
  });
  if (answers.weightKg !== null) params.set("weight", String(answers.weightKg));
  if (answers.currentFood) params.set("food", answers.currentFood);
  return params;
}

const AGES: Age[] = ["kitten", "adult", "senior"];
const LIFESTYLES: Lifestyle[] = ["indoor", "outdoor", "mixed"];
const PRIORITIES: Priority[] = ["budget", "everyday", "premium", "weight"];

/**
 * Parses and validates URL state. Anything unrecognised is dropped rather than
 * trusted — these values reach the engine, and one of them is echoed on screen.
 */
export function paramsToAnswers(
  params: Record<string, string | string[] | undefined>,
): CatAnswers | null {
  const read = (key: string): string => {
    const value = params[key];
    return (Array.isArray(value) ? value[0] : value) ?? "";
  };

  const age = read("age") as Age;
  const lifestyle = read("lifestyle") as Lifestyle;
  const priority = read("priority") as Priority;

  if (!AGES.includes(age) || !LIFESTYLES.includes(lifestyle) || !PRIORITIES.includes(priority)) {
    return null;
  }

  const weightRaw = Number(read("weight"));
  const breed = read("breed");

  return {
    // Cap the length; this string is rendered back to the page.
    name: read("name").slice(0, 40),
    age,
    breed: BREED_OPTIONS.includes(breed) ? breed : "Other",
    weightKg: Number.isFinite(weightRaw) && weightRaw > 0 && weightRaw < 40 ? weightRaw : null,
    lifestyle,
    sterilised: read("sterilised") === "yes",
    currentFood: read("food").slice(0, 60),
    priority,
  };
}

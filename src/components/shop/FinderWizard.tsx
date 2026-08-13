"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import {
  AGE_OPTIONS,
  BREED_OPTIONS,
  LIFESTYLE_OPTIONS,
  PRIORITY_OPTIONS,
  answersToParams,
  type Age,
  type CatAnswers,
  type Lifestyle,
  type Priority,
} from "@/lib/finder/engine";
import { cn } from "@/lib/utils/format";
import { ArrowIcon } from "@/components/ui/icons";

/**
 * Eight questions, one per screen, because this runs mostly on phones and a
 * long form is where people give up. Answers go into the URL on submit — the
 * results page is then shareable, and nothing about anyone's cat is stored.
 */

type Draft = {
  name: string;
  age: Age | null;
  breed: string | null;
  weight: string;
  lifestyle: Lifestyle | null;
  sterilised: boolean | null;
  currentFood: string;
  priority: Priority | null;
};

const emptyDraft: Draft = {
  name: "",
  age: null,
  breed: null,
  weight: "",
  lifestyle: null,
  sterilised: null,
  currentFood: "",
  priority: null,
};

const TOTAL_STEPS = 8;

function Choice({
  label,
  note,
  selected,
  onSelect,
}: {
  label: string;
  note?: string;
  selected: boolean;
  onSelect: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={selected}
      className={cn(
        "flex w-full items-center justify-between gap-4 rounded-2xl border px-5 py-4 text-left transition duration-200",
        selected
          ? "border-ink bg-ink text-cream"
          : "border-ink/18 bg-paper hover:border-ink/45",
      )}
    >
      <span>
        <span className="block font-display text-lg font-extrabold tracking-[-0.03em]">
          {label}
        </span>
        {note ? (
          <span className={cn("mt-0.5 block text-sm", selected ? "text-cream/65" : "text-ink/55")}>
            {note}
          </span>
        ) : null}
      </span>
    </button>
  );
}

export function FinderWizard() {
  const [step, setStep] = useState(0);
  const [draft, setDraft] = useState<Draft>(emptyDraft);
  const router = useRouter();

  const set = <K extends keyof Draft>(key: K, value: Draft[K]) =>
    setDraft((d) => ({ ...d, [key]: value }));

  /** Advance automatically on single-choice steps; typed steps need Next. */
  const choose = <K extends keyof Draft>(key: K, value: Draft[K]) => {
    set(key, value);
    window.setTimeout(() => setStep((s) => Math.min(TOTAL_STEPS - 1, s + 1)), 180);
  };

  const canContinue = [
    true, // name is optional
    draft.age !== null,
    draft.breed !== null,
    true, // weight optional
    draft.lifestyle !== null,
    draft.sterilised !== null,
    true, // current food optional
    draft.priority !== null,
  ][step];

  function submit() {
    if (draft.age === null || draft.lifestyle === null || draft.priority === null) return;

    const answers: CatAnswers = {
      name: draft.name.trim() || "Your cat",
      age: draft.age,
      breed: draft.breed ?? "Other",
      weightKg: draft.weight ? Number(draft.weight) : null,
      lifestyle: draft.lifestyle,
      sterilised: draft.sterilised === true,
      currentFood: draft.currentFood.trim(),
      priority: draft.priority,
    };

    router.push(`/cat-food-finder/results?${answersToParams(answers).toString()}`);
  }

  const catName = draft.name.trim() || "your cat";

  const steps = [
    {
      question: "What's your cat's name?",
      hint: "Optional — it just makes the results easier to read.",
      body: (
        <input
          type="text"
          value={draft.name}
          maxLength={40}
          autoFocus
          placeholder="Milo"
          onChange={(e) => set("name", e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && setStep(1)}
          className="w-full rounded-2xl border border-ink/18 bg-paper px-5 py-4 font-display text-xl font-extrabold tracking-[-0.03em] placeholder:text-ink/25 focus:border-ink focus:outline-none"
        />
      ),
    },
    {
      question: `How old is ${catName}?`,
      hint: "This is the one answer that changes which foods are shown at all.",
      body: (
        <div className="grid gap-3">
          {AGE_OPTIONS.map((option) => (
            <Choice
              key={option.value}
              label={option.label}
              note={option.note}
              selected={draft.age === option.value}
              onSelect={() => choose("age", option.value)}
            />
          ))}
        </div>
      ),
    },
    {
      question: "What breed?",
      hint: "If you're not sure, Domestic covers most cats in Bangladesh.",
      body: (
        <div className="grid gap-3 sm:grid-cols-2">
          {BREED_OPTIONS.map((breed) => (
            <Choice
              key={breed}
              label={breed}
              selected={draft.breed === breed}
              onSelect={() => choose("breed", breed)}
            />
          ))}
        </div>
      ),
    },
    {
      question: `How much does ${catName} weigh?`,
      hint: "Optional, in kilograms. Skip it if you haven't weighed them.",
      body: (
        <div className="flex items-center gap-3">
          <input
            type="number"
            inputMode="decimal"
            min={0.2}
            max={20}
            step={0.1}
            value={draft.weight}
            autoFocus
            placeholder="4.2"
            onChange={(e) => set("weight", e.target.value)}
            className="tabular w-40 rounded-2xl border border-ink/18 bg-paper px-5 py-4 font-display text-xl font-extrabold tracking-[-0.03em] placeholder:text-ink/25 focus:border-ink focus:outline-none"
          />
          <span className="font-display text-xl font-extrabold text-ink/45">kg</span>
        </div>
      ),
    },
    {
      question: "Indoor or outdoor?",
      hint: "Indoor cats move less and swallow more hair while grooming.",
      body: (
        <div className="grid gap-3">
          {LIFESTYLE_OPTIONS.map((option) => (
            <Choice
              key={option.value}
              label={option.label}
              note={option.note}
              selected={draft.lifestyle === option.value}
              onSelect={() => choose("lifestyle", option.value)}
            />
          ))}
        </div>
      ),
    },
    {
      question: "Sterilised?",
      hint: "Neutered and spayed both count.",
      body: (
        <div className="grid gap-3 sm:grid-cols-2">
          <Choice
            label="Yes"
            selected={draft.sterilised === true}
            onSelect={() => choose("sterilised", true)}
          />
          <Choice
            label="No"
            selected={draft.sterilised === false}
            onSelect={() => choose("sterilised", false)}
          />
        </div>
      ),
    },
    {
      question: "What are you feeding now?",
      hint: "Optional. We'll leave it out of the results rather than suggest it back to you.",
      body: (
        <input
          type="text"
          value={draft.currentFood}
          maxLength={60}
          autoFocus
          placeholder="Chonk Adult Chicken"
          onChange={(e) => set("currentFood", e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && setStep(7)}
          className="w-full rounded-2xl border border-ink/18 bg-paper px-5 py-4 font-display text-xl font-extrabold tracking-[-0.03em] placeholder:text-ink/25 focus:border-ink focus:outline-none"
        />
      ),
    },
    {
      question: "What matters most?",
      hint: "This decides the order we rank things in.",
      body: (
        <div className="grid gap-3 sm:grid-cols-2">
          {PRIORITY_OPTIONS.map((option) => (
            <Choice
              key={option.value}
              label={option.label}
              note={option.note}
              selected={draft.priority === option.value}
              onSelect={() => set("priority", option.value)}
            />
          ))}
        </div>
      ),
    },
  ];

  const current = steps[step];
  const isLast = step === TOTAL_STEPS - 1;

  return (
    <div className="mx-auto max-w-2xl">
      <div className="flex items-center gap-4">
        <div
          className="h-1 flex-1 overflow-hidden rounded-full bg-ink/10"
          role="progressbar"
          aria-valuenow={step + 1}
          aria-valuemin={1}
          aria-valuemax={TOTAL_STEPS}
          aria-label="Progress"
        >
          <div
            className="h-full rounded-full bg-orange transition-[width] duration-400 ease-(--ease-bowl)"
            style={{ width: `${((step + 1) / TOTAL_STEPS) * 100}%` }}
          />
        </div>
        <span className="tabular text-xs font-semibold text-ink/45">
          {step + 1} / {TOTAL_STEPS}
        </span>
      </div>

      <div className="mt-10">
        <h2 className="text-[1.75rem] leading-tight sm:text-[2.25rem]">{current.question}</h2>
        <p className="mt-3 text-sm leading-relaxed text-ink/55">{current.hint}</p>
        <div className="mt-8">{current.body}</div>
      </div>

      <div className="mt-10 flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => setStep((s) => Math.max(0, s - 1))}
          disabled={step === 0}
          className="text-sm font-semibold text-ink/60 transition-colors hover:text-ink disabled:opacity-0"
        >
          Back
        </button>

        {isLast ? (
          <button
            type="button"
            onClick={submit}
            disabled={!canContinue}
            className="btn btn-primary disabled:cursor-not-allowed disabled:opacity-40"
          >
            See what fits
            <ArrowIcon className="h-4 w-4" />
          </button>
        ) : (
          <button
            type="button"
            onClick={() => setStep((s) => Math.min(TOTAL_STEPS - 1, s + 1))}
            disabled={!canContinue}
            className="btn btn-ghost disabled:cursor-not-allowed disabled:opacity-40"
          >
            {["name", "weight", "currentFood"].includes(
              ["name", "age", "breed", "weight", "lifestyle", "sterilised", "currentFood", "priority"][step],
            )
              ? "Skip"
              : "Next"}
            <ArrowIcon className="h-4 w-4" />
          </button>
        )}
      </div>
    </div>
  );
}

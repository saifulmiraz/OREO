"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { SearchIcon } from "@/components/ui/icons";

/** Navigates on submit, so results are a real URL people can share or bookmark. */
export function SearchInput({ initialQuery = "" }: { initialQuery?: string }) {
  const [value, setValue] = useState(initialQuery);
  const router = useRouter();

  function submit() {
    const trimmed = value.trim();
    router.push(trimmed ? `/search?q=${encodeURIComponent(trimmed)}` : "/search");
  }

  return (
    <div className="flex items-center gap-2 rounded-full border border-ink/20 bg-paper px-5 py-1 focus-within:border-ink">
      <SearchIcon className="h-5 w-5 shrink-0 text-ink/45" />
      <label htmlFor="site-search" className="sr-only">
        Search products
      </label>
      <input
        id="site-search"
        type="search"
        value={value}
        autoComplete="off"
        placeholder="Try “kitten chicken” or “clumping litter”"
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && submit()}
        className="w-full bg-transparent py-3.5 text-[0.9375rem] placeholder:text-ink/35 focus:outline-none"
      />
      <button
        type="button"
        onClick={submit}
        className="btn btn-primary shrink-0 px-5 py-2.5 text-sm"
      >
        Search
      </button>
    </div>
  );
}

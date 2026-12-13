"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, Search } from "lucide-react";
import { cn } from "@/lib/utils";
import { isQuizCompleted } from "@/lib/quiz-trigger";

const CATEGORIES = [
  { label: "Internships", href: "/internships" },
  { label: "Scholarships", href: "/scholarships" },
  { label: "Competitions", href: "/competitions" },
];

const SUGGESTIONS = ["Summer", "Paid", "Research", "Online", "For 11th"];

type Props = {
  className?: string;
  onSearch?: (q: string) => void;
  showPopular?: boolean;
};

/**
 * The hero's one control: a white field with a hairline, the category split
 * built into the bar, the keyboard shortcut spelled out, and one cobalt
 * action. `/` or ⌘K focuses it from anywhere on the page.
 */
export function HeroSearch({ className, onSearch, showPopular = true }: Props) {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const typing = /^(input|textarea|select)$/i.test(
        (event.target as HTMLElement | null)?.tagName ?? "",
      );
      const isSlash = event.key === "/" && !typing;
      const isK = (event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k";
      if (!isSlash && !isK) return;
      event.preventDefault();
      inputRef.current?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const handleSubmit = () => {
    const q = query.trim();
    if (!q) return;
    if (onSearch) {
      onSearch(q);
      return;
    }
    // Onboarding first: the quiz is the product's front door. Once it is done,
    // the field behaves like a normal search.
    if (!isQuizCompleted()) {
      const open = window.__openFindYourPath;
      if (typeof open === "function" && open()) return;
    }
    router.push(`/search?q=${encodeURIComponent(q)}`);
  };

  return (
    <div className={cn("w-full", className)}>
      <form
        onSubmit={(event) => {
          event.preventDefault();
          handleSubmit();
        }}
        role="search"
        className="lp-search"
      >
        <Search className="h-4 w-4 shrink-0 text-ink/35" strokeWidth={1.75} />
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          aria-label="Search opportunities"
          placeholder="Search a program, a field or a city"
          className="min-w-0 flex-1 bg-transparent py-2.5 text-[15px] text-ink outline-none placeholder:text-ink/40"
        />

        <span
          aria-hidden
          className="hidden h-5 w-px shrink-0 bg-line lg:block"
        />

        <div className="hidden items-center gap-1 lg:flex">
          {CATEGORIES.map((category) => (
            <Link
              key={category.href}
              href={category.href}
              className="rounded-[4px] px-2 py-1.5 text-[12.5px] font-medium text-ink/55 transition-colors duration-200 ease-out hover:bg-paper hover:text-ink"
            >
              {category.label}
            </Link>
          ))}
        </div>

        <kbd className="lp-kbd" aria-hidden>
          ⌘K
        </kbd>

        <button
          type="submit"
          className="inline-flex shrink-0 items-center gap-1.5 rounded-[5px] bg-brand px-4 py-2.5 text-[13.5px] font-medium text-white transition-colors duration-200 ease-out hover:bg-[#1d4ed8]"
        >
          <span className="hidden sm:inline">Search</span>
          <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
        </button>
      </form>

      {showPopular && (
        <div className="mt-3 flex flex-wrap items-center justify-center gap-1.5">
          <span className="lp-eyebrow mr-1">Try</span>
          {SUGGESTIONS.map((tag) => (
            <button
              key={tag}
              type="button"
              onClick={() => {
                setQuery(tag);
                inputRef.current?.focus();
              }}
              className="lp-chip"
            >
              {tag}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

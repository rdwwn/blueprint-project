"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowUpRight, ChevronDown, Mail } from "lucide-react";
import { cn } from "@/lib/utils";

const QUESTIONS = [
  {
    q: "What is Blueprint?",
    a: "Blueprint is a free database of verified opportunities for high school students: internships, scholarships, competitions, and research programs.",
  },
  {
    q: "How do I find opportunities?",
    a: "Use the search page to filter by field, category, location, and deadline. Or take the Find Your Path quiz to get personalized recommendations.",
  },
  {
    q: "Is it really free?",
    a: "Yes. Every opportunity in our database is free to apply to. We only list programs that don't charge application fees.",
  },
  {
    q: "How are opportunities verified?",
    a: "Every program is hand-researched and verified by our team. We check that it's free, currently accepting applications, and legitimate.",
  },
] as const;

/**
 * Line-item accordions: one border between rows, a chevron that turns in
 * 200ms, and a body that opens by animating its grid track so the list never
 * jumps.
 */
export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="relative border-t border-line pt-10 sm:pt-12">
      <div className="grid gap-8 lg:grid-cols-[minmax(0,20rem)_minmax(0,1fr)] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className="lp-eyebrow">Questions</p>
          <h2 className="lp-section-title mt-3">Common questions</h2>
          <p className="mt-4 max-w-sm text-[13.5px] leading-relaxed text-ink/50">
            How listings are verified, what it costs, and how to use the
            database.
          </p>

          <div className="lp-card mt-6 p-5">
            <p className="flex items-center gap-2 text-[13px] font-semibold text-ink">
              <Mail className="h-3.5 w-3.5 text-ink/50" strokeWidth={1.5} />
              Still stuck?
            </p>
            <p className="mt-1.5 text-[12.5px] leading-relaxed text-ink/50">
              Email us and a person, not a bot, will answer.
            </p>
            <a
              href="mailto:contact@blueprintproject.app"
              className="mt-2 inline-block text-[12.5px] font-medium text-brand hover:underline"
            >
              contact@blueprintproject.app
            </a>
          </div>
        </div>

        <ol className="border-t border-line">
          {QUESTIONS.map((item, i) => {
            const isOpen = openIndex === i;
            return (
              <li key={item.q} className="border-b border-line">
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="group flex w-full items-start gap-4 py-5 text-left"
                >
                  <span
                    className={cn(
                      "mt-[0.3rem] w-6 shrink-0 font-mono text-[10.5px] tabular-nums tracking-[0.1em] transition-colors duration-200 ease-out",
                      isOpen ? "text-brand" : "text-ink/30",
                    )}
                  >
                    0{i + 1}
                  </span>
                  <span
                    className={cn(
                      "flex-1 text-[15.5px] font-medium leading-snug tracking-[-0.01em] transition-colors duration-200 ease-out",
                      isOpen
                        ? "text-ink"
                        : "text-ink/80 group-hover:text-ink",
                    )}
                  >
                    {item.q}
                  </span>
                  <motion.span
                    aria-hidden
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.2, ease: "easeOut" }}
                    className={cn(
                      "mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-[4px] border transition-colors duration-200 ease-out",
                      isOpen
                        ? "border-transparent bg-ink text-white"
                        : "border-line text-ink/40 group-hover:border-ink/25 group-hover:text-ink/70",
                    )}
                  >
                    <ChevronDown className="h-3.5 w-3.5" strokeWidth={1.75} />
                  </motion.span>
                </button>

                <div
                  className={cn(
                    "grid transition-[grid-template-rows,opacity] duration-200 ease-out",
                    isOpen
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0",
                  )}
                >
                  <div className="overflow-hidden">
                    <p className="max-w-2xl pb-6 pl-10 pr-10 text-[13.5px] leading-relaxed text-ink/55">
                      {item.a}
                    </p>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </div>

      <Link
        href="/mission"
        className="group mt-6 inline-flex items-center gap-1.5 text-[12.5px] font-medium text-ink/60 transition-colors duration-200 ease-out hover:text-brand"
      >
        Read the full story
        <ArrowUpRight
          className="h-3.5 w-3.5 transition-transform duration-200 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          strokeWidth={1.75}
        />
      </Link>
    </section>
  );
}

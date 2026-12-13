"use client";

import Link from "next/link";
import { Compass } from "lucide-react";
import { alwaysOpenQuiz } from "@/lib/quiz-trigger";

/** Footer row that opens the Find Your Path quiz rather than the index. The
 *  icon is rendered here, not passed in: an icon component is a function and
 *  cannot cross the server/client boundary as a prop. */
export function QuizLink({ label, hint }: { label: string; hint?: string }) {
  return (
    <Link
      href="/opportunities"
      onClick={(event) => alwaysOpenQuiz(event)}
      className="group -mx-2 flex items-center gap-2 rounded-lg px-2 py-1.5 text-sm text-muted-foreground transition hover:bg-white hover:text-primary"
    >
      <Compass className="h-3.5 w-3.5 shrink-0 text-foreground/35 transition group-hover:text-primary" />
      <span className="truncate">{label}</span>
      {hint && (
        <span className="ml-auto hidden shrink-0 rounded-full pill-sky px-1.5 py-0.5 text-[10px] font-semibold text-primary/80 sm:block">
          {hint}
        </span>
      )}
    </Link>
  );
}

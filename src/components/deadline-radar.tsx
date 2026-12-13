"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { OrgFavicon } from "@/components/org-favicon";
import { cn } from "@/lib/utils";

export type DeadlineRow = {
  name: string;
  slug: string;
  deadlineAt: number;
  org?: string | null;
  host?: string | null;
  field?: string | null;
};

const DAY = 86_400_000;

function useNow(intervalMs = 60_000) {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), intervalMs);
    return () => clearInterval(id);
  }, [intervalMs]);
  return now;
}

/**
 * A high-density editorial table: hairline rows, fixed height, a countdown
 * pill, and a trailing action that fades in on hover without moving anything.
 */
export function DeadlineRadar({ rows }: { rows: DeadlineRow[] }) {
  const now = useNow();

  if (rows.length === 0) return null;

  return (
    <section id="deadlines" className="relative border-t border-line pt-10 sm:pt-12">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="lp-eyebrow">Live deadline tracker</p>
          <h2 className="lp-section-title mt-3">Know what closes next.</h2>
        </div>
        <p className="max-w-sm text-[13.5px] leading-relaxed text-ink/50 sm:text-right">
          Sorted by how soon the application shuts. Dates are read at the
          source, then rechecked each cycle.
        </p>
      </div>

      <div className="lp-card mt-7 overflow-hidden">
        <div className="flex items-center justify-between gap-3 border-b border-line px-5 py-3 sm:px-6">
          <span className="lp-eyebrow">Closing soonest</span>
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink/35">
            Next {rows.length}
          </span>
        </div>

        <div className="lp-thead" aria-hidden>
          <span>#</span>
          <span>Program</span>
          <span>Deadline</span>
          <span>Time left</span>
          <span />
        </div>

        <div>
          {rows.map((row, i) => {
            const days = Math.max(
              0,
              Math.round((row.deadlineAt - now) / DAY),
            );
            const meta = [row.org, row.field].filter(Boolean).join(" · ");

            return (
              <Link
                key={row.slug}
                href={`/opportunity/${row.slug}`}
                className="lp-row group"
              >
                <span className="font-mono text-[10.5px] tabular-nums text-ink/30">
                  {String(i + 1).padStart(2, "0")}
                </span>

                <span className="flex min-w-0 items-center gap-3">
                  <OrgFavicon
                    host={row.host}
                    name={row.org ?? row.name}
                    size={26}
                    className="rounded-[4px] border border-line"
                  />
                  <span className="min-w-0">
                    <span className="block truncate text-[14px] font-medium text-ink transition-colors duration-160 ease-out group-hover:text-brand">
                      {row.name}
                    </span>
                    <span className="mt-0.5 block truncate text-[11.5px] text-ink/45">
                      {meta || "Open to high school students"}
                    </span>
                  </span>
                </span>

                <span className="hidden font-mono text-[11.5px] tabular-nums text-ink/50 sm:block">
                  {new Date(row.deadlineAt).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                  })}
                </span>

                <span
                  className={cn(
                    "justify-self-end rounded-full px-2.5 py-1 font-mono text-[10.5px] font-semibold tabular-nums sm:justify-self-start",
                    days <= 7
                      ? "bg-brand text-white"
                      : "border border-line bg-paper text-ink/60",
                  )}
                >
                  {days === 0
                    ? "Today"
                    : days === 1
                      ? "1 day"
                      : `${days} days`}
                </span>

                <span className="lp-row__action hidden items-center justify-end sm:flex">
                  <span className="inline-flex items-center gap-1 rounded-[4px] border border-line bg-white px-2 py-1 text-[11.5px] font-medium text-ink/70 transition-colors duration-200 ease-out group-hover:border-brand/30 group-hover:text-brand">
                    View
                    <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                  </span>
                </span>
              </Link>
            );
          })}
        </div>

        <div className="flex items-center justify-between gap-3 border-t border-line px-5 py-3 sm:px-6">
          <span className="lp-eyebrow">Countdowns update every minute</span>
          <Link
            href="/opportunities"
            className="inline-flex items-center gap-1 text-[12px] font-medium text-ink/60 transition-colors duration-200 ease-out hover:text-brand"
          >
            All deadlines
            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
          </Link>
        </div>
      </div>
    </section>
  );
}

import Link from "next/link";
import { ArrowUpRight, BadgeCheck, CalendarClock, MapPin } from "lucide-react";
import type { Opportunity } from "@/data/opportunities";
import { FEATURED_NAMES } from "@/lib/featured-names";
import { OrgFavicon } from "@/components/org-favicon";
import { Eyebrow } from "@/components/eyebrow";
import { slugify } from "@/lib/slug";

/**
 * Curated starting points. Six cards, no carousel: a grid lets a student see
 * every option at once, and the counter chrome made the section read like a
 * dev tool. No stock photos either — a monogram, a field tint and the real
 * deadline say more than a generic Unsplash frame.
 */
export function Featured({ rows }: { rows: Opportunity[] }) {
  const featured = FEATURED_NAMES.map((name) => rows.find((o) => o.name === name)).filter(
    (o): o is Opportunity => Boolean(o),
  );

  return (
    <section id="featured">
      <div className="mx-auto max-w-6xl px-6 py-20 sm:py-24">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <Eyebrow icon={<BadgeCheck className="h-3.5 w-3.5" />}>Featured</Eyebrow>
            <h2 className="mt-4 text-[2rem] font-semibold leading-[1.08] tracking-[-0.025em] sm:text-[2.5rem]">
              Start with the classics
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground sm:text-base">
              Well-known, well-regarded programs worth having on your radar,
              hand-picked from the database — every one free to apply.
            </p>
          </div>
          <Link
            href="/opportunities"
            className="inline-flex h-11 w-fit items-center gap-2 rounded-full border border-[rgba(0,28,46,0.1)] bg-white px-5 text-sm font-semibold text-foreground transition hover:border-primary/40 hover:text-primary"
          >
            All programs
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((o) => {
            const href = `/opportunity/${slugify(o.name)}`;
            return (
              <Link
                key={o.name}
                href={href}
                className="group flex flex-col rounded-2xl border border-[rgba(0,28,46,0.08)] bg-card p-5 shadow-[0_1px_2px_rgba(0,28,46,0.03)] transition duration-300 hover:-translate-y-1 hover:border-primary/25 hover:shadow-[0_28px_50px_-36px_rgba(0,86,168,0.7)]"
              >
                <div className="flex items-start gap-3">
                  <OrgFavicon
                    host={o.host}
                    name={o.org ?? o.name}
                    size={40}
                    className="rounded-xl border border-[rgba(0,28,46,0.08)]"
                  />
                  <div className="min-w-0 flex-1">
                    {o.field && (
                      <span className="inline-flex rounded-full pill-sky px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.06em] text-primary">
                        {o.field}
                      </span>
                    )}
                    <h3 className="mt-1.5 line-clamp-2 text-[15px] font-semibold leading-snug tracking-[-0.01em] group-hover:text-primary">
                      {o.name}
                    </h3>
                  </div>
                </div>

                {o.org && (
                  <p className="mt-2.5 truncate text-[12.5px] text-muted-foreground">{o.org}</p>
                )}

                <div className="mt-auto flex flex-wrap items-center gap-x-3 gap-y-1 pt-4 text-[11.5px] text-muted-foreground">
                  <span className="inline-flex items-center gap-1">
                    <CalendarClock className="h-3 w-3" />
                    {o.deadline && o.deadline !== "Varies" ? o.deadline : "Rolling"}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3 w-3" />
                    {o.location || "Online"}
                  </span>
                  <span className="ml-auto inline-flex items-center gap-1 font-semibold text-primary opacity-0 transition group-hover:opacity-100">
                    View
                    <ArrowUpRight className="h-3 w-3" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

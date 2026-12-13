"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  CalendarClock,
  Check,
  Clock,
  Layers,
  MapPin,
  Search,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { OrgFavicon } from "@/components/org-favicon";
import { slugify } from "@/lib/slug";
import { publicCount } from "@/lib/format";
import { cn } from "@/lib/utils";

const ease = [0.21, 0.47, 0.32, 1] as const;

/** Countdowns read from a ticking clock instead of calling Date.now() during
 *  render, so a re-render can never produce a different number mid-paint. */
function useNow(intervalMs = 60_000) {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), intervalMs);
    return () => clearInterval(id);
  }, [intervalMs]);
  return now;
}

/* ------------------------------------------------------------------ *
 * Shared bits
 * ------------------------------------------------------------------ */

/* ------------------------------------------------------------------ *
 * Hero product panel — billow's "go on, play with it" frame.
 * Three real views behind one tab strip, so it behaves like the app.
 * ------------------------------------------------------------------ */

export type PanelRow = {
  name: string;
  deadline?: string | null;
  /** Absolute deadline, so the panel can count down for real. */
  deadlineAt?: number;
  host?: string | null;
  org?: string | null;
  field?: string | null;
};

/** The hero panel is a product shot, so every figure in it is measured from the
 *  live dataset — nothing here is a decorative placeholder. */
export type PanelStats = {
  total: number;
  closing7: number;
  free: number;
  online: number;
};

export type PanelBucket = { label: string; count: number };
export type PanelField = { label: string; count: number };

const TABS = ["Discover", "Deadlines", "Fields"] as const;

export function HeroPanel({
  rows,
  stats,
  buckets,
  fields,
}: {
  rows: PanelRow[];
  stats: PanelStats;
  buckets: PanelBucket[];
  fields: PanelField[];
}) {
  const [tab, setTab] = useState<(typeof TABS)[number]>("Discover");

  return (
    <div className="group/panel relative">
      <div className="relative overflow-hidden rounded-md border border-line bg-white shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
        {/* Window chrome: the app's real URL and a real count, not three fake
            traffic lights. */}
        <div className="flex items-center justify-between gap-3 border-b border-line bg-white px-3 py-2 sm:px-4">
          <span className="truncate font-mono text-[10px] tracking-[0.06em] text-ink/40">
            theblueprintproject.app
          </span>
          <span className="shrink-0 font-mono text-[10px] uppercase tracking-[0.14em] text-ink/35">
            {publicCount(stats.total)} listings
          </span>
        </div>
        {/* Tab strip */}
        <div className="flex flex-wrap items-center gap-1.5 border-b border-line bg-paper px-2.5 py-2 sm:px-4 sm:py-2.5">
          <span className="mr-2 hidden font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground sm:block">
            The index
          </span>
          <div className="flex items-center gap-0.5 sm:ml-1">
            {TABS.map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setTab(t)}
                aria-pressed={tab === t}
                className={cn(
                  "relative rounded px-2.5 py-1 text-[11.5px] font-medium transition-colors duration-200 ease-out",
                  tab === t
                    ? "bg-ink text-white"
                    : "text-ink/55 hover:bg-white hover:text-ink",
                )}
              >
                {t}
              </button>
            ))}
          </div>
          <Link
            href="/opportunities"
            className="ml-auto hidden items-center gap-1.5 rounded border border-line bg-white px-2.5 py-1 text-[11px] font-medium text-ink/60 transition-colors duration-200 ease-out hover:border-ink/20 hover:text-ink sm:flex"
          >
            Open the full app
            <ArrowUpRight className="h-3 w-3" />
          </Link>
        </div>

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={tab}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.25, ease }}
          >
            {tab === "Discover" && <DiscoverView rows={rows} stats={stats} buckets={buckets} />}
            {tab === "Deadlines" && <DeadlinesView rows={rows} />}
            {tab === "Fields" && <FieldsView fields={fields} />}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

function DiscoverView({
  rows,
  stats,
  buckets,
}: {
  rows: PanelRow[];
  stats: PanelStats;
  buckets: PanelBucket[];
}) {
  const peak = buckets.reduce((a, b) => (b.count > a.count ? b : a), buckets[0]);
  const max = Math.max(1, ...buckets.map((b) => b.count));
  const now = useNow();

  return (
    <div className="grid gap-4 p-3.5 sm:p-5 lg:grid-cols-[1.3fr_1fr]">
      <div className="min-w-0 space-y-3.5">
        <div className="relative overflow-hidden rounded-md border border-line bg-paper p-4">
          <div className="mb-4 flex items-start justify-between gap-3">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                Where the catalogue sits
              </p>
              <p className="mt-1 flex items-baseline gap-1.5">
                <span className="text-[26px] font-semibold leading-none tracking-tight tabular-nums">
                  {publicCount(stats.total)}
                </span>
                <span className="text-[11px] text-muted-foreground">programs tracked</span>
              </p>
            </div>
            <span className="hidden shrink-0 items-center gap-1 rounded border border-line bg-white px-2 py-0.5 text-[10px] font-medium text-ink/55 sm:inline-flex">
              <TrendingUp className="h-3 w-3" />
              busiest: {peak.label}
            </span>
          </div>
          <div className="relative flex h-24 items-end gap-1.5 sm:h-28">
            {[0, 1, 2, 3].map((i) => (
              <span
                key={i}
                aria-hidden
                className="absolute inset-x-0 border-t border-dashed border-border/70"
                style={{ bottom: `${(i + 1) * 20}%` }}
              />
            ))}
            {buckets.map((b, i) => (
              <div key={`${b.label}-${i}`} className="relative flex h-full flex-1 flex-col justify-end gap-1.5">
                <motion.div
                  initial={{ height: 0 }}
                  animate={{ height: `${Math.max(6, Math.round((b.count / max) * 100))}%` }}
                  transition={{ duration: 0.7, delay: 0.1 + i * 0.045, ease }}
                  className={cn(
                    "w-full rounded-sm",
                    b.count === peak.count && peak.count > 0 ? "bg-brand" : "bg-ink/12",
                  )}
                />
                <span className="truncate text-center text-[9px] font-medium leading-tight text-muted-foreground">
                  {b.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2">
          {[
            { label: "Closing in 7 days", value: stats.closing7, icon: Clock },
            { label: "Free to apply", value: stats.free, icon: BadgeCheck },
            { label: "Online & national", value: stats.online, icon: Sparkles },
          ].map((k) => (
            <div key={k.label} className="rounded-md border border-line bg-white px-3 py-2.5">
              <k.icon className="mb-1.5 h-3.5 w-3.5 text-brand" strokeWidth={1.5} />
              <p className="text-base font-semibold leading-none tracking-tight tabular-nums">
                {k.value.toLocaleString("en-US")}
              </p>
              <p className="mt-1 text-[10px] font-medium text-muted-foreground">{k.label}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="min-w-0 overflow-hidden rounded-md border border-line bg-white">
        <div className="flex items-center justify-between border-b border-border px-3.5 py-2.5">
          <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
            Closing soon
          </p>
          <Link
            href="/opportunities"
            className="text-[11px] font-medium text-primary hover:underline"
          >
            View all
          </Link>
        </div>
        <div className="divide-y divide-border">
          {rows.slice(0, 4).map((o) => {
            const d = o.deadlineAt
              ? Math.max(0, Math.round((o.deadlineAt - now) / 86_400_000))
              : null;
            return (
              <Link
                key={o.name}
                href={`/opportunity/${slugify(o.name)}`}
                className="flex items-center gap-2.5 px-3 py-2.5 transition-colors duration-200 ease-out hover:bg-paper"
              >
                <OrgFavicon
                  host={o.host}
                  name={o.org ?? o.name}
                  size={26}
                  className="rounded-md border border-border"
                />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-xs font-medium">{o.name}</p>
                  <p className="flex items-center gap-1 truncate text-[10px] text-muted-foreground">
                    <CalendarClock className="h-2.5 w-2.5" />
                    {o.deadline ?? "Rolling"}
                  </p>
                </div>
                <span
                  className={cn(
                    "shrink-0 rounded-full px-2 py-0.5 text-[10px] font-semibold tabular-nums",
                    d === null
                      ? "border border-line bg-white text-ink/50"
                      : d <= 7
                        ? "bg-ink text-white"
                        : "border border-line bg-paper text-ink/65",
                  )}
                >
                  {d === null ? "Rolling" : `${d}d`}
                </span>
              </Link>
            );
          })}
        </div>
        <div className="border-t border-line bg-paper px-3 py-2">
          <p className="flex items-center gap-1.5 text-[10px] text-muted-foreground">
            <BadgeCheck className="h-3 w-3 text-primary" />
            Every deadline checked against the source
          </p>
        </div>
      </div>
    </div>
  );
}

function DeadlinesView({ rows }: { rows: PanelRow[] }) {
  const now = useNow();

  return (
    <div className="p-3.5 sm:p-5">
      <div className="mb-3 flex items-center justify-between px-1">
        <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
          Your next 6 deadlines
        </p>
        <span className="inline-flex items-center gap-1 text-[10px] text-muted-foreground">
          <Layers className="h-3 w-3" /> sorted by urgency
        </span>
      </div>
      <div className="space-y-2">
        {rows.map((o) => {
          const d = o.deadlineAt
            ? Math.max(0, Math.round((o.deadlineAt - now) / 86_400_000))
            : null;
          const urgency = d === null ? 0.35 : Math.max(0.12, 1 - d / 120);
          return (
            <Link
              key={o.name}
              href={`/opportunity/${slugify(o.name)}`}
              className="group/row flex items-center gap-3 rounded-md border border-line bg-white px-3 py-2.5 transition-colors duration-200 ease-out hover:border-ink/20 hover:bg-paper"
            >
              <span className="w-9 shrink-0 text-center">
                <span className="block text-[9px] font-semibold uppercase tracking-wider text-muted-foreground">
                  {o.deadline?.slice(0, 3) ?? "—"}
                </span>
                <span className="block text-sm font-semibold leading-tight tabular-nums">
                  {o.deadline?.match(/\d{1,2}/)?.[0] ?? "–"}
                </span>
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-xs font-medium group-hover/row:text-primary">
                  {o.name}
                </p>
                <span className="mt-1 block h-1 overflow-hidden rounded-full bg-muted">
                  <span
                    className={cn("block h-full rounded-full bg-primary")}
                    style={{ width: `${Math.round(urgency * 100)}%` }}
                  />
                </span>
              </div>
              <span
                className={cn(
                  "shrink-0 rounded-full px-2 py-1 text-[10px] font-semibold tabular-nums",
                  d === null
                    ? "border border-line bg-white text-ink/50"
                    : d <= 7
                      ? "bg-ink text-white"
                      : "border border-line bg-paper text-ink/65",
                )}
              >
                {d === null ? "Open" : `${d}d left`}
              </span>
            </Link>
          );
        })}
      </div>
      <div className="mt-3 flex items-center justify-between px-1">
        <p className="text-[10px] text-muted-foreground">
          Countdowns update every minute
        </p>
        <Link
          href="/opportunities"
          className="inline-flex items-center gap-1 text-[11px] font-semibold text-primary"
        >
          All deadlines <ArrowRight className="h-3 w-3" />
        </Link>
      </div>
    </div>
  );
}

/** There are no accounts yet, so there is no "saved" list to show. This tab
 *  shows the field mix instead — a real shape of the catalogue. */
function FieldsView({ fields }: { fields: PanelField[] }) {
  const max = Math.max(1, ...fields.map((f) => f.count));

  return (
    <div className="p-3.5 sm:p-5">
      <div className="mb-3 flex items-center justify-between px-1">
        <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
          Where the programs are
        </p>
        <Link href="/opportunities" className="text-[10px] font-medium text-primary hover:underline">
          Browse by field
        </Link>
      </div>
      <div className="grid gap-2 md:grid-cols-2">
        {fields.map((field) => (
          <Link
            key={field.label}
            href={`/opportunities?field=${encodeURIComponent(field.label)}`}
            className="group/field block rounded-md border border-line bg-white px-3 py-2.5 transition-colors duration-200 ease-out hover:border-ink/20 hover:bg-paper"
          >
            <div className="flex items-baseline justify-between gap-2">
              <p className="truncate text-xs font-medium group-hover/field:text-primary">
                {field.label}
              </p>
              <span className="shrink-0 text-[10px] tabular-nums text-muted-foreground">
                {field.count.toLocaleString("en-US")}
              </span>
            </div>
            <span className="mt-1.5 block h-1 overflow-hidden rounded-full bg-muted">
              <span
                className="block h-full rounded-full bg-brand"
                style={{ width: `${Math.round((field.count / max) * 100)}%` }}
              />
            </span>
          </Link>
        ))}
      </div>
      <p className="mt-3 px-1 text-[10px] text-muted-foreground">
        Field tags are taken from the listing itself.
      </p>
    </div>
  );
}

/* ------------------------------------------------------------------ *
 * Getting started — three numbered cards, each with a small UI mock.
 * ------------------------------------------------------------------ */

const STEPS = [
  {
    n: "01",
    title: "Describe what you're into",
    body: "Search a field, a city, or a program name. Filter by grade, cost, and deadline.",
  },
  {
    n: "02",
    title: "Compare the real details",
    body: "Every listing shows eligibility, cost, stipend, time commitment, and how competitive it is.",
  },
  {
    n: "03",
    title: "Track what you apply to",
    body: "Save programs and watch deadlines count down, so nothing slips while you're busy.",
  },
];

export function Steps() {
  return (
    <section id="steps" className="mx-auto max-w-6xl px-6 py-20 sm:py-28">
      <div className="mb-12 max-w-3xl">
        <h2 className="serif reveal-wipe text-[clamp(2.4rem,5vw,4.4rem)] text-ink">
          Find your first program in minutes
        </h2>
        <p className="mt-5 max-w-xl text-[17px] leading-[1.5] text-ink/70">
          No account, no onboarding, no sales call. Built to get you from
          &ldquo;I don&rsquo;t know what&rsquo;s out there&rdquo; to an application.
        </p>
      </div>

      {/* Bento, not three equal cards: 7 / 5 on the first line, then one
          full-width block. Unequal spans are what stop the page reading like a
          template row. */}
      <div className="relative grid gap-3 md:grid-cols-12">
        {STEPS.map((s, i) => (
          <div
            key={s.n}
            className={cn(
              "group spring relative flex flex-col overflow-hidden rounded-xl border border-ink/10 p-6",
              i === 0 && "bg-water md:col-span-7",
              i === 1 && "bg-primrose md:col-span-5",
              i === 2 && "bg-derby md:col-span-12 md:flex-row md:items-center md:gap-10",
            )}
          >
            <div className="relative mb-5 flex items-center gap-2">
              <span className="font-mono text-[11px] tracking-[0.18em] text-muted-foreground">
                {s.n}
              </span>
              <span className="h-px flex-1 bg-gradient-to-r from-border to-transparent" />
            </div>

            <div
              className={cn(
                "mb-5 flex h-[118px] flex-col justify-center rounded-lg border border-ink/10 bg-white/70 p-3",
                i === 2 && "md:order-2 md:mb-0 md:h-[104px] md:w-[40%]",
              )}
            >
              {i === 0 && (
                <div className="space-y-2">
                  <div className="flex items-center gap-2 rounded-lg border border-border bg-white px-2.5 py-1.5 shadow-[0_1px_2px_rgba(0,28,46,0.04)]">
                    <Search className="h-3 w-3 text-muted-foreground" />
                    <span className="text-[12.5px] text-muted-foreground">robotics, boston…</span>
                    <span className="ml-auto h-3 w-px bg-primary" />
                  </div>
                  {["FIRST Robotics", "MIT Beaver Works"].map((r) => (
                    <div key={r} className="flex items-center gap-2 px-1">
                      <span className="h-3.5 w-3.5 rounded bg-primary/15" />
                      <span className="truncate text-[11.5px] font-medium text-foreground/85">{r}</span>
                      <span className="ml-auto rounded-full bg-muted px-1.5 text-[9px] text-muted-foreground">
                        open
                      </span>
                    </div>
                  ))}
                </div>
              )}
              {i === 1 && (
                <div className="space-y-2.5">
                  <div className="flex flex-wrap gap-1.5">
                    {["Grade 11", "Free", "Fixed deadline"].map((c, ci) => (
                      <span
                        key={c}
                        className={cn(
                          "rounded-full border px-2 py-0.5 text-[10px] font-medium",
                          ci === 1
                            ? "border-primary/25 bg-primary/10 text-primary"
                            : "border-border bg-white text-muted-foreground",
                        )}
                      >
                        {c}
                      </span>
                    ))}
                  </div>
                  <div className="rounded-lg border border-border bg-white p-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-semibold text-foreground/85">Cost</span>
                      <span className="text-[10px] font-semibold text-primary">$0</span>
                    </div>
                    <div className="mt-1.5 flex items-center justify-between">
                      <span className="text-[10px] font-semibold text-foreground/85">Stipend</span>
                      <span className="text-[10px] font-semibold text-primary">$3,500</span>
                    </div>
                  </div>
                </div>
              )}
              {i === 2 && (
                <div className="space-y-2.5">
                  {[
                    { p: "MITES Summer", w: 85, d: "12d" },
                    { p: "picoCTF", w: 40, d: "34d" },
                  ].map((r) => (
                    <div key={r.p}>
                      <div className="mb-1 flex items-center justify-between">
                        <span className="truncate text-[10px] font-medium text-foreground/85">
                          {r.p}
                        </span>
                        <span className="text-[9px] tabular-nums text-muted-foreground">{r.d}</span>
                      </div>
                      <span className="block h-1 overflow-hidden rounded-full bg-muted">
                        <span
                          className="block h-full rounded-full bg-brand"
                          style={{ width: `${r.w}%` }}
                        />
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className={cn(i === 2 && "md:order-1 md:flex-1")}>
              <h3 className="serif text-[19px] leading-snug text-ink">{s.title}</h3>
              <p className="mt-1.5 max-w-xl text-[13.5px] leading-relaxed text-ink/60">{s.body}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ *
 * Who it's for — billow's audience tab switcher.
 * ------------------------------------------------------------------ */

const AUDIENCES = [
  {
    tab: "Students",
    heading: "Your next four years, finally sorted.",
    body: "Stop stitching together Reddit threads, TikToks, and dead links. One place that tells you what's open, what it costs, and when it closes.",
    points: [
      "Search the full database by field and grade",
      "Only free-to-apply, currently open listings",
      "Deadline countdowns on everything you save",
    ],
  },
  {
    tab: "Parents",
    heading: "Know what's worth the drive.",
    body: "See the cost, stipend, time commitment, and selectivity of every program before your student applies, in language that isn't buried in a PDF.",
    points: [
      "Cost and stipend shown on every listing",
      "Eligibility checked by hand, not scraped",
      "No paid placements or sponsored results",
    ],
  },
  {
    tab: "Counselors",
    heading: "A database that keeps up with you.",
    body: "Hand your caseload a single link instead of a spreadsheet that goes stale. Every deadline is verified against the source and rechecked each cycle.",
    points: [
      "Shareable links for any program or search",
      "Deadlines grouped by how soon they close",
      "Covers 50+ fields, not just STEM",
    ],
  },
  {
    tab: "Teachers",
    heading: "Turn curiosity into a next step.",
    body: "When a student asks what they can actually do with a subject, point them at real programs with real deadlines instead of a vague suggestion.",
    points: [
      "Filter by field to match your subject",
      "Free programs only, so cost isn't the barrier",
      "Open to freshmen through seniors",
    ],
  },
];

export function AudienceTabs() {
  const [active, setActive] = useState(0);
  const tabs = AUDIENCES.filter((item) => /student|counselor/i.test(item.tab));
  const list = tabs.length === 2 ? tabs : AUDIENCES.slice(0, 2);
  const a = list[Math.min(active, list.length - 1)];

  return (
    <section className="relative overflow-hidden bg-water">
      <div className="mx-auto max-w-[112rem] px-5 py-20 sm:px-8 sm:py-28">
        <div className="mb-9 max-w-3xl">
          <h2 className="serif reveal-wipe text-[clamp(2.4rem,5vw,4.4rem)] text-ink">
            Built around the people doing the searching
          </h2>
        </div>

        <div className="mb-8 flex w-fit flex-wrap justify-center gap-1 rounded-full border border-ink/10 bg-white p-1">
          {list.map((item, i) => (
            <button
              key={item.tab}
              type="button"
              onClick={() => setActive(i)}
              aria-pressed={i === active}
              className={cn(
                                    "rounded-full px-5 py-2 text-[14px] font-medium transition-colors duration-300 ease-out",
                i === active
                  ? "bg-ink text-white"
                  : "text-ink/55 hover:text-ink",
              )}
            >
              {item.tab}
            </button>
          ))}
        </div>

        <div className="grid gap-8 rounded-md border border-line bg-white p-6 sm:p-10 lg:grid-cols-[1.15fr_1fr] lg:items-center">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={a.tab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease }}
            >
              <h3 className="serif text-[1.7rem] leading-[1.1] sm:text-[2.2rem]">
                {a.heading}
              </h3>
              <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">{a.body}</p>
              <Link
                href="/opportunities"
                className="group mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-primary"
              >
                <span className="underline decoration-primary/30 underline-offset-4 transition group-hover:decoration-primary">
                  Browse all programs
                </span>
                <ArrowUpRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </motion.div>
          </AnimatePresence>

          <div className="rounded-md border border-line bg-paper p-5">
            <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
              What you get
            </p>
            <ul className="space-y-3">
              {a.points.map((p) => (
                <li key={p} className="flex items-start gap-2.5 text-sm">
                  <span className="mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-brand">
                    <Check className="h-2.5 w-2.5 text-primary-foreground" strokeWidth={3.5} />
                  </span>
                  <span className="text-foreground/85">{p}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ *
 * Feature checklist grid — billow's "everything you get" block.
 * ------------------------------------------------------------------ */

/* Small helper kept local so page.tsx stays about layout, not data. */
export function ProgramMeta({
  location,
  deadline,
}: {
  location?: string | null;
  deadline?: string | null;
}) {
  return (
    <span className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
      <span className="inline-flex items-center gap-1">
        <MapPin className="h-3 w-3" />
        {location || "Online"}
      </span>
      <span className="inline-flex items-center gap-1">
        <CalendarClock className="h-3 w-3" />
        {deadline || "Rolling"}
      </span>
    </span>
  );
}

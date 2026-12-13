import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { HeroSearch } from "@/components/hero-search";
import { HeroPanel } from "@/components/home-billow";
import type {
  PanelBucket,
  PanelField,
  PanelRow,
  PanelStats,
} from "@/components/home-billow";
import { publicCount } from "@/lib/format";

type Props = {
  programs: number;
  states: number;
  online: number;
  rows: PanelRow[];
  stats: PanelStats;
  buckets: PanelBucket[];
  fields: PanelField[];
};

/**
 * The hero: one serif headline, the subtitle said plainly, the search as the
 * focal point, then the actual dashboard underneath — real counts and live
 * countdowns, not a stock illustration. A centred hairline carries the eye
 * from the panel down to the directory divider.
 */
export function Hero({
  programs,
  states,
  online,
  rows,
  stats,
  buckets,
  fields,
}: Props) {
  const metrics = [
    { value: publicCount(programs), label: "hand-checked programs" },
    { value: "$3,000+", label: "raised for students" },
    { value: "100+", label: "students mentored" },
  ];

  return (
    <section className="relative pt-32 pb-4 sm:pt-40 lg:pt-44">
      <div className="lp-wrap">
        <div className="flex flex-col items-center text-center">
          <p className="lp-eyebrow lp-rise">
            {states} states · {publicCount(online)} online · free to apply
          </p>

          <h1
            className="lp-display lp-rise mt-5 max-w-[16ch]"
            style={{ animationDelay: "60ms" }}
          >
            Opportunity in 50 states
          </h1>

          <p
            className="lp-rise mt-6 text-[clamp(1.05rem,1.7vw,1.3rem)] font-medium tracking-[-0.015em] text-ink/80"
            style={{ animationDelay: "120ms" }}
          >
            Stop scrolling. Start applying.
          </p>

          <p
            className="lp-rise mt-3 max-w-[52ch] text-[15px] leading-relaxed text-ink/55"
            style={{ animationDelay: "160ms" }}
          >
            A hand-checked index of {publicCount(programs)} internships,
            scholarships and competitions for high school students — every
            deadline read at the source, every listing free to enter.
          </p>

          <div
            className="lp-rise mt-8 w-full max-w-[52rem]"
            style={{ animationDelay: "220ms" }}
          >
            <HeroSearch />
          </div>

          <div
            className="lp-rise mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[13px]"
            style={{ animationDelay: "280ms" }}
          >
            <Link
              href="/opportunities"
              className="inline-flex items-center gap-1.5 font-medium text-ink transition-colors duration-200 ease-out hover:text-brand"
            >
              Browse all programs
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
            </Link>
            <span aria-hidden className="h-3 w-px bg-line" />
            <Link
              href="/#how"
              className="text-ink/50 transition-colors duration-200 ease-out hover:text-ink"
            >
              How it works
            </Link>
          </div>
        </div>

        {/* The product, framed like a document rather than a floating blob. */}
        <div className="mt-14 sm:mt-16">
          <div className="flex items-center gap-3">
            <span className="lp-eyebrow">The actual index</span>
            <span aria-hidden className="h-px flex-1 bg-line" />
            <span className="lp-eyebrow hidden sm:inline">
              Figures measured from the live dataset
            </span>
          </div>
          <div className="lp-rise mt-4" style={{ animationDelay: "340ms" }}>
            <HeroPanel rows={rows} stats={stats} buckets={buckets} fields={fields} />
          </div>
        </div>

        <dl className="mt-10 grid grid-cols-1 gap-px overflow-hidden rounded-md border border-line bg-line sm:grid-cols-3">
          {metrics.map((metric) => (
            <div
              key={metric.label}
              className="flex flex-col-reverse bg-paper px-5 py-5 sm:px-6"
            >
              <dt className="lp-eyebrow mt-2">{metric.label}</dt>
              <dd className="font-display text-[2rem] leading-none text-ink">
                {metric.value}
              </dd>
            </div>
          ))}
        </dl>

        <div aria-hidden className="mx-auto mt-12 h-16 w-px bg-gradient-to-b from-ink/15 to-transparent" />
      </div>

      <p className="sr-only">
        {programs} programs across {states} states, {online} of them online.
      </p>
    </section>
  );
}

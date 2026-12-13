import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { publicCount } from "@/lib/format";
import { slugify } from "@/lib/slug";

/* Landing blocks: the directory, the field bento, and the three steps. Every
   surface is a white hairline card; the only icon language is 1.5px SVG. */

export type FeaturedItem = {
  name: string;
  slug: string;
  field: string;
  category: string;
  deadline: string;
  location: string;
  blurb: string;
};

export type FieldItem = { label: string; count: number };

/** One 1.5px-stroke glyph per field family. No emoji, no coloured icon boxes. */
export function FieldGlyph({ label }: { label: string }) {
  const common = {
    width: 20,
    height: 20,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.5,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
  };

  if (/computer|engineer|technolog|math|physic|robot|data|cyber/i.test(label)) {
    return (
      <svg {...common}>
        <rect x="6.5" y="6.5" width="11" height="11" rx="1.5" />
        <path d="M10 3v3.5M14 3v3.5M10 17.5V21M14 17.5V21M3 10h3.5M3 14h3.5M17.5 10H21M17.5 14H21" />
      </svg>
    );
  }
  if (/medic|health|bio|neuro|science|nursing/i.test(label)) {
    return (
      <svg {...common}>
        <path d="M2.5 12h4l2-6 3.5 12 2.5-6h7" />
      </svg>
    );
  }
  if (/business|financ|econom|entrepreneur|law|politic|govern/i.test(label)) {
    return (
      <svg {...common}>
        <rect x="3" y="7.5" width="18" height="12" rx="1.5" />
        <path d="M9 7.5V6a1.5 1.5 0 0 1 1.5-1.5h3A1.5 1.5 0 0 1 15 6v1.5M3 13h18" />
      </svg>
    );
  }
  if (/art|design|humanit|writing|journal|music|theat|media/i.test(label)) {
    return (
      <svg {...common}>
        <path d="M12 3a9 9 0 1 0 0 18c1.4 0 2-1 2-2 0-1.4-1-1.7-1-3 0-1.1.9-2 2-2h2a4 4 0 0 0 4-4c0-4-4-7-9-7Z" />
        <circle cx="8" cy="10" r="1" />
        <circle cx="12" cy="7.5" r="1" />
        <circle cx="16" cy="10" r="1" />
      </svg>
    );
  }
  return (
    <svg {...common}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 3.5v17M3.5 12h17" />
    </svg>
  );
}

export function FeaturedPrograms({ items }: { items: FeaturedItem[] }) {
  return (
    <section id="featured" className="relative">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="lp-eyebrow">Selected from the index</p>
          <h2 className="lp-section-title mt-3">Open right now.</h2>
        </div>
        <Link
          href="/opportunities"
          className="group inline-flex w-fit items-center gap-1.5 text-[13px] font-medium text-ink/60 transition-colors duration-200 ease-out hover:text-ink"
        >
          See the full directory
          <ArrowUpRight
            className="h-3.5 w-3.5 transition-transform duration-200 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            strokeWidth={1.75}
          />
        </Link>
      </div>

      <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <article
            key={item.slug}
            className="lp-card lp-lift flex h-full flex-col p-5 sm:p-6"
          >
            <div className="flex items-center justify-between gap-3">
              <span className="lp-eyebrow min-w-0 truncate">
                {item.category}
              </span>
              <span className="max-w-[48%] shrink-0 truncate font-mono text-[10px] uppercase tracking-[0.1em] text-ink/35">
                {item.deadline}
              </span>
            </div>

            <h3 className="mt-5 text-[16.5px] font-semibold leading-snug tracking-[-0.01em] text-ink">
              <Link
                href={`/opportunity/${item.slug}`}
                className="line-clamp-2 transition-colors duration-200 ease-out hover:text-brand"
              >
                {item.name}
              </Link>
            </h3>

            <p className="mt-2.5 line-clamp-3 text-[13.5px] leading-relaxed text-ink/55">
              {item.blurb}
            </p>

            <div className="mt-6 flex items-center justify-between gap-3 border-t border-line pt-4">
              <span className="min-w-0 truncate text-[11.5px] text-ink/45">
                {item.location}
              </span>
              <Link
                href={`/opportunity/${item.slug}`}
                className="inline-flex shrink-0 items-center gap-1 text-[12px] font-medium text-ink/60 transition-colors duration-200 ease-out hover:text-brand"
              >
                Details
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

/** Asymmetrical bento: 7/5 then 5/7, numerals 01–04 set as watermarks. */
export function FieldBento({ fields }: { fields: FieldItem[] }) {
  const spans = [
    "md:col-span-7",
    "md:col-span-5",
    "md:col-span-5",
    "md:col-span-7",
  ];

  return (
    <section id="fields" className="relative">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="lp-eyebrow">Where students are looking</p>
          <h2 className="lp-section-title mt-3">Four fields, one index.</h2>
        </div>
        <p className="max-w-sm text-[13.5px] leading-relaxed text-ink/50 sm:text-right">
          Counts are live from the database. Field tags come from the listing
          itself, not from a category we invented.
        </p>
      </div>

      <div className="mt-7 grid gap-4 md:grid-cols-12">
        {fields.slice(0, 4).map((field, i) => (
          <Link
            key={field.label}
            href={`/field/${slugify(field.label)}`}
            className={`lp-card lp-lift group relative flex min-h-[11.5rem] flex-col justify-between overflow-hidden p-6 md:min-h-[13rem] ${spans[i] ?? "md:col-span-6"}`}
          >
            <span aria-hidden className="lp-watermark">
              {String(i + 1).padStart(2, "0")}
            </span>

            <span className="inline-flex h-10 w-10 items-center justify-center rounded-[4px] border border-line text-ink/60 transition-colors duration-200 ease-out group-hover:border-brand/30 group-hover:text-brand">
              <FieldGlyph label={field.label} />
            </span>

            <div className="mt-12 flex items-end justify-between gap-4">
              <div className="min-w-0">
                <h3 className="truncate font-display text-[1.6rem] leading-tight text-ink">
                  {field.label}
                </h3>
                <p className="mt-1.5 font-mono text-[10.5px] uppercase tracking-[0.12em] text-ink/40">
                  {publicCount(field.count)} programs
                </p>
              </div>
              <ArrowUpRight
                className="mb-1 h-4 w-4 shrink-0 text-ink/30 transition-all duration-200 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand"
                strokeWidth={1.5}
              />
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

const STEPS = [
  {
    n: "01",
    title: "Search a field, a city, a program",
    body: "Filter by grade, cost, format and deadline. No account and no onboarding form stand in the way.",
  },
  {
    n: "02",
    title: "Read the details that decide it",
    body: "Eligibility, cost, stipend, time commitment and selectivity appear on every listing, not buried in a PDF.",
  },
  {
    n: "03",
    title: "Apply before the window closes",
    body: "Save what fits and the deadline tracker counts down, so nothing slips while the term gets busy.",
  },
];

export function HowItWorks() {
  return (
    <section id="how" className="relative">
      <div className="max-w-2xl">
        <p className="lp-eyebrow">The three steps</p>
        <h2 className="lp-section-title mt-3">
          From &ldquo;what&rsquo;s out there&rdquo; to an application.
        </h2>
      </div>

      <div className="mt-7 grid gap-4 sm:grid-cols-3">
        {STEPS.map((step) => (
          <div key={step.n} className="lp-card flex h-full flex-col p-6">
            <div className="flex items-center gap-3">
              <span className="font-mono text-[10.5px] tracking-[0.16em] text-ink/40">
                {step.n}
              </span>
              <span aria-hidden className="h-px flex-1 bg-line" />
            </div>
            <h3 className="mt-5 text-[15.5px] font-semibold leading-snug tracking-[-0.01em] text-ink">
              {step.title}
            </h3>
            <p className="mt-2 text-[13px] leading-relaxed text-ink/55">
              {step.body}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

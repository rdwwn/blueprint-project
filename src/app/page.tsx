import { AnimatedNav } from "@/components/animated-nav";
import { ScrollProgress } from "@/components/scroll-progress";
import { Hero } from "@/components/hero";
import {
  FeaturedPrograms,
  FieldBento,
  HowItWorks,
  type FeaturedItem,
  type FieldItem,
} from "@/components/home-blocks";
import { WeavDivider } from "@/components/weav-divider";
import { RevealOnScroll } from "@/components/gsap-reveal";
import { DeadlineRadar, type DeadlineRow } from "@/components/deadline-radar";
import { HomepageMap } from "@/components/homepage-map";
import { FAQ } from "@/components/faq";
import { Contribute } from "@/components/contribute";
import { Footer } from "@/components/footer";
import { OPPORTUNITIES, type Opportunity } from "@/data/opportunities";
import { COVERAGE } from "@/lib/coverage";
import { FEATURED_NAMES } from "@/lib/featured-names";
import { slugify } from "@/lib/slug";
import type { PanelBucket, PanelStats } from "@/components/home-billow";

const MONTHS: Record<string, number> = {
  jan: 0, feb: 1, mar: 2, apr: 3, may: 4, jun: 5,
  jul: 6, aug: 7, sep: 8, oct: 9, nov: 10, dec: 11,
};

const DAY = 86_400_000;

function deadlineMs(raw?: string | null): number {
  if (!raw) return Infinity;
  const m = raw.match(/(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\s*(\d{1,2}),?\s*(\d{4})?/i);
  if (!m) return Infinity;
  const month = MONTHS[m[1].slice(0, 3).toLowerCase()];
  const day = parseInt(m[2], 10);
  const year = m[3] ? parseInt(m[3], 10) : new Date().getFullYear();
  return new Date(year, month, day).getTime();
}

/** Only the six soonest deadlines are resolved on the server and handed to the
 *  client — the rest of the dataset never leaves the server. */
function buildDeadlineRows(): DeadlineRow[] {
  const now = Date.now();
  return OPPORTUNITIES.map((o) => ({ o, ms: deadlineMs(o.deadline) }))
    .filter((x) => Number.isFinite(x.ms) && x.ms >= now)
    .sort((a, b) => a.ms - b.ms)
    .slice(0, 6)
    .map(({ o, ms }) => ({
      name: o.name,
      slug: slugify(o.name),
      deadlineAt: ms,
      deadline: o.deadline,
      org: o.org,
      host: o.host,
      field: o.field,
    }));
}

/** One or two clean sentences out of a listing description, for the cards. Many
 *  source rows repeat their own first sentence, so duplicates are dropped. */
function firstSentences(raw?: string | null, max = 190): string {
  const text = (raw ?? "")
    .replace(/\s+/g, " ")
    .replace(/\.{2,}/g, ".")
    .trim();
  if (!text) {
    return "Open to high school students — the details and the deadline are on the listing.";
  }

  const seen = new Set<string>();
  const unique = text
    .split(/(?<=[.!?])\s+/)
    .map((sentence) => sentence.trim())
    .filter((sentence) => {
      const key = sentence.toLowerCase();
      if (!sentence || seen.has(key)) return false;
      seen.add(key);
      return true;
    });

  let out = "";
  for (const sentence of unique) {
    if (out && out.length + sentence.length > max) break;
    out = `${out} ${sentence}`.trim();
  }
  if (!out) out = `${unique[0].slice(0, max).trimEnd()}…`;
  return out;
}

function buildFeatures(): FeaturedItem[] {
  const byName = new Map(OPPORTUNITIES.map((o) => [o.name, o]));
  const picked = FEATURED_NAMES.map((name) => byName.get(name))
    .filter((o): o is Opportunity => Boolean(o))
    .slice(0, 3);

  return picked.map((o) => ({
    name: o.name,
    slug: slugify(o.name),
    field: o.field ?? "All fields",
    category: o.category ?? "Program",
    deadline: o.deadline ?? "Rolling deadline",
    location: o.location ?? "Online",
    blurb: firstSentences(o.description),
  }));
}

/** Fields with the largest number of live listings. */
function buildFields(): FieldItem[] {
  const counts = new Map<string, number>();
  for (const o of OPPORTUNITIES) {
    if (!o.field) continue;
    counts.set(o.field, (counts.get(o.field) ?? 0) + 1);
  }
  return [...counts.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 8)
    .map(([label, count]) => ({ label, count }));
}

function buildFree(): number {
  return OPPORTUNITIES.filter((o) =>
    /free/i.test(`${o.cost ?? ""} ${o.cost_detail ?? ""}`),
  ).length;
}

/** The panel's bar chart: the six largest programme types in the catalogue,
 *  measured from the data rather than invented for the mock. */
const CATEGORY_LABELS: Record<string, string> = {
  "Summer Program": "Summer",
  Program: "Open",
  Competition: "Competition",
  Scholarship: "Scholarship",
  Internship: "Internship",
  Certificate: "Certificate",
  "School Year Program": "School year",
  Fellowship: "Fellowship",
  Research: "Research",
  Other: "Other",
};

function buildCategoryBuckets(): PanelBucket[] {
  const counts = new Map<string, number>();
  for (const o of OPPORTUNITIES) {
    const raw = o.category ?? "Other";
    const label = CATEGORY_LABELS[raw] ?? raw;
    counts.set(label, (counts.get(label) ?? 0) + 1);
  }
  return [...counts.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6)
    .map(([label, count]) => ({ label, count }));
}

function buildPanelStats(): PanelStats {
  const now = Date.now();
  const week = now + 7 * DAY;
  return {
    total: OPPORTUNITIES.length,
    closing7: OPPORTUNITIES.filter((o) => {
      const ms = deadlineMs(o.deadline);
      return ms >= now && ms <= week;
    }).length,
    free: buildFree(),
    online: COVERAGE.onlinePrograms,
  };
}

export default function Home() {
  const deadlineRows = buildDeadlineRows();
  const featured = buildFeatures();
  const fields = buildFields();
  const buckets = buildCategoryBuckets();
  const stats = buildPanelStats();
  const states = Math.min(50, COVERAGE.statesCovered);

  return (
    <>
      <ScrollProgress />
      <AnimatedNav />
      <main className="lp flex-1">
        <Hero
          programs={OPPORTUNITIES.length}
          states={states}
          online={COVERAGE.onlinePrograms}
          rows={deadlineRows}
          stats={stats}
          buckets={buckets}
          fields={fields}
        />

        <WeavDivider />

        <section className="pb-20 sm:pb-28">
          <div className="lp-wrap">
            <RevealOnScroll>
              <FeaturedPrograms items={featured} />
            </RevealOnScroll>

            <RevealOnScroll className="mt-16 sm:mt-24">
              <FieldBento fields={fields.slice(0, 4)} />
            </RevealOnScroll>

            <RevealOnScroll className="mt-16 sm:mt-24">
              <DeadlineRadar rows={deadlineRows} />
            </RevealOnScroll>

            <RevealOnScroll className="mt-16 sm:mt-24">
              <HomepageMap />
            </RevealOnScroll>

            <RevealOnScroll className="mt-16 sm:mt-24">
              <HowItWorks />
            </RevealOnScroll>

            <RevealOnScroll className="mt-16 sm:mt-24">
              <FAQ />
            </RevealOnScroll>

            <RevealOnScroll className="mt-16 sm:mt-24">
              <Contribute />
            </RevealOnScroll>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

import Link from "next/link";
import { ArrowUpRight, Globe2 } from "lucide-react";
import { COVERAGE } from "@/lib/coverage";
import { US_MAP } from "@/data/us-states";
import { CoverageMap, coverageScale } from "@/components/coverage-map";
import { publicCount } from "@/lib/format";

const { stateCounts, onlinePrograms, geocodedPrograms, cityCount, statesCovered, hubs, maxState } =
  COVERAGE;

const STATS = [
  { value: String(Math.min(50, statesCovered)), label: "States covered" },
  { value: geocodedPrograms.toLocaleString("en-US"), label: "In-person listings" },
  { value: cityCount.toLocaleString("en-US"), label: "Cities + towns" },
  { value: onlinePrograms.toLocaleString("en-US"), label: "Online & national" },
];

const NAME_BY_ID = new Map(
  US_MAP.locations.map((state) => [state.id.toUpperCase(), state.name]),
);

export function HomepageMap({ className }: { className?: string }) {
  const topHubs = hubs.slice(0, 7);
  const legend = coverageScale(maxState);

  const topStates = Object.entries(stateCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6)
    .map(([id, count]) => ({ id, count, name: NAME_BY_ID.get(id) ?? id }));

  const [busiestId, busiestCount] = Object.entries(stateCounts).sort(
    (a, b) => b[1] - a[1],
  )[0] ?? ["CA", 0];

  return (
    <section
      id="coverage"
      className={`relative border-t border-line pt-10 sm:pt-12 ${className ?? ""}`}
    >
      <div className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-xl">
          <p className="lp-eyebrow">Coverage</p>
          <h2 className="lp-section-title mt-3">Programs across the US</h2>
          <p className="mt-4 max-w-md text-[13.5px] leading-relaxed text-ink/50">
            A lab a bus ride away, or one you join from your bedroom. One hue,
            four weights: darker means more listings in that state.
          </p>
        </div>

        <dl className="grid grid-cols-2 gap-x-8 gap-y-5 sm:grid-cols-4 lg:gap-x-10">
          {STATS.map((stat) => (
            <div key={stat.label} className="flex flex-col-reverse">
              <dt className="lp-eyebrow mt-2">{stat.label}</dt>
              <dd className="text-[1.9rem] font-semibold leading-none tabular-nums tracking-[-0.03em] text-ink">
                {stat.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="lp-card mt-7 overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-5 py-3 sm:px-6">
          <p className="lp-eyebrow">State by state</p>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
            {legend.map((step) => (
              <span
                key={step.label}
                className="inline-flex items-center gap-1.5 font-mono text-[10px] tabular-nums tracking-[0.06em] text-ink/45"
              >
                <span
                  className="h-2.5 w-2.5 rounded-[2px] ring-1 ring-inset ring-ink/10"
                  style={{ backgroundColor: step.fill }}
                />
                {step.label}
              </span>
            ))}
          </div>
        </div>

        <div className="grid lg:grid-cols-[minmax(0,1fr)_16.5rem]">
          <div className="h-[18rem] px-4 py-5 sm:h-[24rem] sm:px-6 lg:h-[27rem]">
            <CoverageMap
              counts={stateCounts}
              max={maxState}
              busiest={{ id: busiestId, count: busiestCount }}
            />
          </div>

          <div className="border-t border-line px-5 py-5 lg:border-l lg:border-t-0">
            <p className="lp-eyebrow">Most listings</p>
            <ul className="mt-3 space-y-2.5">
              {topStates.map((state) => (
                <li key={state.id}>
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="truncate text-[12.5px] font-medium text-ink/80">
                      {state.name}
                    </span>
                    <span className="shrink-0 font-mono text-[11px] font-semibold tabular-nums text-brand">
                      {state.count.toLocaleString("en-US")}
                    </span>
                  </div>
                  <span className="mt-1.5 block h-1 overflow-hidden rounded-[2px] bg-ink/10">
                    <span
                      className="block h-full rounded-[2px] bg-brand"
                      style={{
                        width: `${Math.round(
                          (state.count / (topStates[0]?.count || 1)) * 100,
                        )}%`,
                      }}
                    />
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-line px-5 py-3 sm:px-6">
          <span className="lp-eyebrow">In-person hubs</span>
          <Link
            href="/opportunities"
            className="group ml-auto inline-flex items-center gap-1.5 text-[12px] font-medium text-ink/60 transition-colors duration-200 ease-out hover:text-brand"
          >
            Open the full index
            <ArrowUpRight
              className="h-3.5 w-3.5 transition-transform duration-200 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              strokeWidth={1.75}
            />
          </Link>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 border-t border-line bg-paper px-5 py-3 sm:px-6">
          {topHubs.map((hub) => (
            <span
              key={hub.label}
              className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-2.5 py-1 text-[11px] text-ink/65"
            >
              {hub.label}
              <span className="font-mono text-[10px] font-semibold tabular-nums text-brand">
                {hub.count}
              </span>
            </span>
          ))}
          <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-2.5 py-1 text-[11px] text-ink/65">
            <Globe2 className="h-3 w-3 text-brand" strokeWidth={1.5} />
            {publicCount(onlinePrograms)} you can do from anywhere
          </span>
        </div>
      </div>
    </section>
  );
}

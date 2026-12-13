import { US_MAP } from "@/data/us-states";

/**
 * Coverage map: the state silhouettes themselves, shaded by how many programs
 * we have in each one. Plain SVG, so it renders on any device with no tile
 * service, WebGL or API token — it cannot fail to load.
 */
/* A neutral ramp for most states and one cobalt step for the busiest, so the
   map reads as a single-hue data graphic rather than a colour patchwork. */
const FILLS = ["#e7e4dd", "#ded9d0", "#c4c7cb", "#93a0b1", "#2563eb"] as const;

function bucketOf(count: number, max: number): number {
  if (count <= 0) return 0;
  const ratio = count / max;
  if (ratio < 0.08) return 1;
  if (ratio < 0.2) return 2;
  if (ratio < 0.45) return 3;
  return 4;
}

/** Legend edges, derived from the real distribution instead of hard-coded. */
export function coverageScale(max: number) {
  const edge = (t: number) => Math.max(1, Math.round(max * t));
  return [
    { fill: FILLS[1], label: `1–${edge(0.08)}` },
    { fill: FILLS[2], label: `${edge(0.08) + 1}–${edge(0.2)}` },
    { fill: FILLS[3], label: `${edge(0.2) + 1}–${edge(0.45)}` },
    { fill: FILLS[4], label: `${edge(0.45) + 1}+` },
  ];
}

const STATES = US_MAP.locations.filter((state) => state.id !== "ak" && state.id !== "hi");
const INSETS = US_MAP.insets.map((inset) => ({
  ...inset,
  state: US_MAP.locations.find((state) => state.id === inset.id),
}));

export function CoverageMap({
  counts,
  max,
  busiest,
}: {
  counts: Record<string, number>;
  max: number;
  busiest: { id: string; count: number } | null;
}) {
  return (
    <div className="relative flex h-full w-full flex-col">
      <div className="relative min-h-0 flex-1">
        <svg
          viewBox={US_MAP.contiguousViewBox}
          role="img"
          aria-label="Map of the United States shaded by how many programs Blueprint lists in each state"
          className="coverage-map h-full w-full"
          preserveAspectRatio="xMidYMid meet"
        >
          {STATES.map((state) => {
            const count = counts[state.id.toUpperCase()] ?? 0;
            return (
              <path
                key={state.id}
                d={state.path}
                fill={FILLS[bucketOf(count, max)]}
                stroke="#ffffff"
                strokeWidth={1.4}
                strokeLinejoin="round"
                vectorEffect="non-scaling-stroke"
                className={count > 0 ? "cm-state" : "cm-state cm-state--empty"}
              >
                <title>{`${state.name} · ${count.toLocaleString("en-US")} program${count === 1 ? "" : "s"}`}</title>
              </path>
            );
          })}
        </svg>

        {busiest && (
          <div className="pointer-events-none absolute left-0 top-0 inline-flex items-center gap-2 rounded-full border border-ink/10 bg-white/95 px-3 py-1.5 backdrop-blur">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
            <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-foreground/70">
              busiest · {busiest.id}
            </span>
            <span className="font-mono text-[11px] font-semibold tabular-nums text-primary">
              {busiest.count.toLocaleString("en-US")}
            </span>
          </div>
        )}
      </div>

      <div className="mt-3 flex items-end gap-4 self-end">
        {INSETS.map((inset) =>
          inset.state ? (
            <div key={inset.id} className="flex items-center gap-2">
              <svg
                viewBox={inset.viewBox}
                role="img"
                aria-label={`${inset.state.name} coverage`}
                className="h-7 w-9"
                preserveAspectRatio="xMidYMid meet"
              >
                <path
                  d={inset.state.path}
                  fill={FILLS[bucketOf(counts[inset.id.toUpperCase()] ?? 0, max)]}
                  stroke="#ffffff"
                  strokeWidth={1.2}
                  className="cm-state"
                >
                  <title>{`${inset.state.name} · ${(counts[inset.id.toUpperCase()] ?? 0).toLocaleString("en-US")} programs`}</title>
                </path>
              </svg>
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                {inset.id}
                <span className="ml-1 font-semibold text-primary">
                  {counts[inset.id.toUpperCase()] ?? 0}
                </span>
              </span>
            </div>
          ) : null,
        )}
      </div>
    </div>
  );
}

import { OPPORTUNITIES } from "@/data/opportunities";
import { STATE_NAME_TO_ABBR, isOnlineLocation } from "@/lib/geocoded-locations";

const VALID_ABBRS = new Set(Object.values(STATE_NAME_TO_ABBR));
const NAME_KEYS = Object.keys(STATE_NAME_TO_ABBR);

/** Pull a two-letter state code out of a free-text location like "Cambridge, MA". */
export function stateOf(location?: string | null): string | null {
  if (!location) return null;
  const parts = location
    .split(",")
    .map((s) => s.trim().replace(/\.$/, ""))
    .filter(Boolean);
  if (parts.length === 0) return null;

  const last = parts[parts.length - 1];
  const abbrMatch = last.match(/\b([A-Za-z]{2})\b/);
  if (abbrMatch) {
    const upper = abbrMatch[1].toUpperCase();
    if (VALID_ABBRS.has(upper)) return upper;
  }
  const nameKey = NAME_KEYS.find((n) => n.toLowerCase() === last.toLowerCase());
  if (nameKey) return STATE_NAME_TO_ABBR[nameKey];
  return null;
}

const computeCoverage = () => {
  const stateCounts: Record<string, number> = {};
  const cityCounts = new Map<string, number>();
  let onlinePrograms = 0;
  let locatedPrograms = 0;

  for (const o of OPPORTUNITIES) {
    if (isOnlineLocation(o.location)) {
      onlinePrograms += 1;
      continue;
    }
    const state = stateOf(o.location);
    if (state) {
      stateCounts[state] = (stateCounts[state] ?? 0) + 1;
      locatedPrograms += 1;
    }
    const city = (o.location ?? "").replace(/,?\s*(USA|United States)$/i, "").trim();
    if (city) cityCounts.set(city, (cityCounts.get(city) ?? 0) + 1);
  }

  const hubs = [...cityCounts.entries()]
    .map(([label, count]) => ({ label, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 8);

  return {
    stateCounts,
    maxState: Math.max(1, ...Object.values(stateCounts)),
    statesCovered: Object.keys(stateCounts).length,
    onlinePrograms,
    geocodedPrograms: locatedPrograms,
    cityCount: cityCounts.size,
    hubs,
  };
};

export const COVERAGE = computeCoverage();

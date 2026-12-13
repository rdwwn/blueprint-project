/**
 * Public counts round down to a round hundred: "3,500+". The catalogue grows
 * every week, so an exact headline figure is stale the moment it ships.
 */
export function publicCount(n: number): string {
  if (!Number.isFinite(n) || n <= 0) return "0+";
  return `${(Math.floor(n / 100) * 100).toLocaleString("en-US")}+`;
}

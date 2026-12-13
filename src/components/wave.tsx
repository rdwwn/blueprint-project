import { cn } from "@/lib/utils";

/**
 * Straight hairline divider drawn between stacked colour bands.
 *
 * Both variants render a 1px solid rule pinned exactly to the section edge
 * (above it at the top, below it at the bottom), so the divider can never
 * overlap or clip the content of the section it touches.
 *
 * `fill` should match the colour of the section this divider belongs to.
 */
export function Wave({
  fill,
  flip = false,
  className,
}: {
  fill: string;
  /** Pin the line to the bottom edge of the section instead of the top. */
  flip?: boolean;
  className?: string;
}) {
  return (
    <div
      aria-hidden
      className={cn("wave-band", flip && "wave-band--flip", className)}
      style={{ background: fill }}
    />
  );
}

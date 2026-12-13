import { cn } from "@/lib/utils";

/**
 * The one seam on the page: hairlines that dissolve at both ends, so the rule
 * never stops dead at the edge of the content column. It is used once, between
 * the hero and the rest of the scroll; a label is optional and nothing on the
 * homepage passes one, so the seam stays a rule rather than a second heading.
 */
/** A full-width hairline between sections. It draws itself in from the left as
 *  the section enters the viewport, so the page reads as ruled sheets rather
 *  than a stack of cards. */
export function SectionRule({ className }: { className?: string }) {
  return (
    <div className={cn("mx-auto max-w-6xl px-6", className)}>
      <span className="rule-draw block h-px w-full bg-border" />
    </div>
  );
}

/**
 * The structural seam. A repeating rhythm of hairline ticks of three heights,
 * sitting on a continuous rule — one beat of geometry between the hero and
 * everything below it. It is decoration with intent: it orders the page
 * without drawing a second heading or a band of colour.
 */
export function GeometricRule({ className }: { className?: string }) {
  return (
    <div className={cn("mx-auto max-w-6xl px-6", className)} aria-hidden>
      <div className="relative flex h-7 items-end justify-between">
        <span className="absolute inset-x-0 bottom-0 h-px bg-border" />
        {Array.from({ length: 13 }, (_, i) => {
          const tall = i % 4 === 0;
          const mid = !tall && i % 2 === 0;
          return (
            <span
              key={i}
              className={cn(
                "relative w-px bg-ink/25",
                tall ? "h-7" : mid ? "h-3" : "h-1.5",
                (tall || mid) && "bg-ink/35",
              )}
            />
          );
        })}
      </div>
    </div>
  );
}

export function SectionDivider({
  label,
  index,
  className,
}: {
  label?: string;
  index?: string;
  className?: string;
}) {
  return (
    <div
      aria-hidden
      className={cn("mx-auto flex max-w-6xl items-center gap-4 px-6", className)}
    >
      <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[rgba(0,28,46,0.14)]" />
      {label && (
        <span className="flex items-center gap-2 whitespace-nowrap font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground/70">
          {index && <span className="tabular-nums text-primary/70">{index}</span>}
          {label}
        </span>
      )}
      <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[rgba(0,28,46,0.14)]" />
    </div>
  );
}

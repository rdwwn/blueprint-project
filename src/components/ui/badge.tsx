import { cn } from "@/lib/utils";

export type BadgeTone = "neutral" | "brand" | "positive" | "ink" | "outline";

const tones: Record<BadgeTone, string> = {
  neutral: "border-line bg-card text-ink-60",
  brand: "border-brand/25 bg-brand-soft text-brand-strong",
  positive: "border-success/25 bg-success/10 text-success",
  ink: "border-ink bg-ink text-paper",
  outline: "border-line-strong text-ink",
};

/**
 * A small status mark: programme type, cost, deadline state. Pills are the
 * only fully round shape in the system, so a badge always reads as a label.
 */
export function Badge({
  children,
  tone = "neutral",
  size = "md",
  mono = false,
  className,
}: {
  children: React.ReactNode;
  tone?: BadgeTone;
  size?: "sm" | "md";
  mono?: boolean;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border font-medium leading-none",
        sizes(size),
        tones[tone],
        mono && "font-mono uppercase tracking-[0.12em]",
        className,
      )}
    >
      {children}
    </span>
  );
}

function sizes(size: "sm" | "md") {
  return size === "sm" ? "h-6 px-2 text-[11px]" : "h-7 px-2.5 text-[12px]";
}

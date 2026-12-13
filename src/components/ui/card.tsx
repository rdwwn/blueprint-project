import { cn } from "@/lib/utils";

export type CardTone = "card" | "sunk" | "ink";
export type CardPadding = "none" | "sm" | "md" | "lg";

const tones: Record<CardTone, string> = {
  card: "border-line bg-card text-ink",
  sunk: "border-line bg-surface-sunk text-ink",
  ink: "border-ink bg-ink text-paper",
};

const paddings: Record<CardPadding, string> = {
  none: "",
  sm: "p-4",
  md: "p-5 sm:p-6",
  lg: "p-6 sm:p-8",
};

/**
 * A white surface with one hairline and 6px corners. Elevation is a hover
 * state, not the resting look, so a grid of cards stays flat and quiet.
 */
export function Card({
  children,
  tone = "card",
  padding = "md",
  interactive = false,
  className,
}: {
  children: React.ReactNode;
  tone?: CardTone;
  padding?: CardPadding;
  interactive?: boolean;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "relative rounded-md border transition-[border-color,box-shadow,transform] duration-[var(--duration-base)] ease-soft",
        tones[tone],
        paddings[padding],
        interactive &&
          "hover:-translate-y-0.5 hover:border-line-strong hover:shadow-card-hover",
        className,
      )}
    >
      {children}
    </div>
  );
}

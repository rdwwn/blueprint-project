import { cn } from "@/lib/utils";
import { Kicker } from "@/components/ui/kicker";

const tones = {
  paper: "bg-paper",
  card: "bg-card",
  sunk: "bg-surface-sunk",
  none: "",
} as const;

const spacing = {
  normal: "py-[var(--section-y)]",
  tight: "py-[var(--section-y-tight)]",
  none: "",
} as const;

const widths = {
  page: "max-w-[var(--page-max)]",
  wide: "max-w-[var(--page-max-wide)]",
  full: "max-w-none",
} as const;

/**
 * Page rhythm in one place: the same vertical space and the same gutters on
 * every section, at every width.
 */
export function Section({
  children,
  id,
  tone = "paper",
  space = "normal",
  width = "page",
  className,
}: {
  children: React.ReactNode;
  id?: string;
  tone?: keyof typeof tones;
  space?: keyof typeof spacing;
  width?: keyof typeof widths;
  className?: string;
}) {
  return (
    <section id={id} className={cn(tones[tone], spacing[space])}>
      <div
        className={cn(
          "mx-auto w-full px-[var(--page-gutter)]",
          widths[width],
          className,
        )}
      >
        {children}
      </div>
    </section>
  );
}

/**
 * Section header: mono label, serif title, one quiet paragraph, optional
 * action on the right. Never centred on mobile, centred only when asked.
 */
export function SectionHead({
  title,
  kicker,
  index,
  description,
  action,
  align = "left",
  className,
}: {
  title: React.ReactNode;
  kicker?: string;
  index?: string;
  description?: React.ReactNode;
  action?: React.ReactNode;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between",
        align === "center" && "sm:flex-col sm:items-center sm:text-center",
        className,
      )}
    >
      <div className={cn("max-w-2xl", align === "center" && "mx-auto")}>
        {kicker && <Kicker index={index}>{kicker}</Kicker>}
        <h2 className="type-title mt-3">{title}</h2>
        {description && <p className="type-lead mt-4">{description}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}

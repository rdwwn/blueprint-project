import { cn } from "@/lib/utils";

/**
 * The mono metadata label that sits above a heading: "01 · Deadlines",
 * "Free · No account". Uppercase, tracked, quiet.
 */
export function Kicker({
  children,
  index,
  className,
}: {
  children: React.ReactNode;
  index?: string;
  className?: string;
}) {
  return (
    <p
      className={cn(
        "flex items-center gap-2.5 font-mono text-meta uppercase text-ink-60",
        className,
      )}
    >
      {index && <span className="tabular-nums text-brand">{index}</span>}
      <span>{children}</span>
    </p>
  );
}

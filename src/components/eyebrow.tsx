import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Billow-style section label: a small sky pill above every heading. */
export function Eyebrow({
  children,
  icon,
  tone = "sky",
  className,
}: {
  children: ReactNode;
  icon?: ReactNode;
  tone?: "sky" | "white" | "plain";
  className?: string;
}) {
  return (
    <span
      className={cn(
        "mb-4 inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 font-mono text-[10.5px] font-medium uppercase tracking-[0.16em]",
        tone === "sky" && "pill-sky text-primary",
        tone === "white" &&
          "border border-primary/15 bg-white text-primary shadow-[0_1px_2px_rgba(0,28,46,0.05)]",
        tone === "plain" && "text-muted-foreground",
        className,
      )}
    >
      {icon}
      {children}
    </span>
  );
}

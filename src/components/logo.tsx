import { cn } from "@/lib/utils";

/**
 * The original brand mark: an eight-point compass with a diagonal needle and a
 * collared hub, redrawn as flat vector so it survives at 24px. It inherits
 * `currentColor`, so the nav, the footer and any dark surface share one file.
 */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      role="img"
      aria-label="Blueprint Project"
      fill="none"
      className={cn("h-8 w-8 shrink-0", className)}
    >
      <g stroke="currentColor" strokeWidth={2.05}>
        <path d="M32.942 21.223A13 13 0 0 1 21.223 32.942" />
        <path d="M18.777 32.942A13 13 0 0 1 7.058 21.223" />
        <path d="M7.058 18.777A13 13 0 0 1 18.777 7.058" />
        <path d="M21.223 7.058A13 13 0 0 1 32.942 18.777" />
      </g>
      <g fill="currentColor">
        <path d="M20 1.8 L21.75 6.4 L20 14.4 L18.25 6.4Z" />
        <path d="M20 38.2 L18.25 33.6 L20 25.6 L21.75 33.6Z" />
        <path d="M38.2 20 L33.6 21.75 L25.6 20 L33.6 18.25Z" />
        <path d="M1.8 20 L6.4 18.25 L14.4 20 L6.4 21.75Z" />
        <path d="M29.122 10.878 L24.985 17.066 L22.934 15.015Z" />
        <path d="M11.939 28.061 L15.368 23.288 L16.712 24.632Z" />
      </g>
      <circle cx="20" cy="20" r="2.85" fill="currentColor" />
      <circle cx="20" cy="20" r="4.1" stroke="currentColor" strokeWidth={1.25} />
    </svg>
  );
}

export function Logo({
  className,
  theme = "light",
  size = "md",
}: {
  className?: string;
  theme?: "light" | "dark";
  size?: "md" | "lg";
}) {
  const isDark = theme === "dark";
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2.5 text-foreground",
        isDark && "text-white",
        className,
      )}
    >
      <LogoMark className={size === "lg" ? "h-9 w-9" : "h-7 w-7"} />
      <span className="flex items-baseline gap-[0.28rem] leading-none">
        <span
          className={cn(
            "font-semibold leading-none tracking-[-0.035em] text-foreground",
            size === "lg" ? "text-[23px]" : "text-[19px]",
            isDark && "text-white",
          )}
        >
          Blueprint
        </span>
        <span
          className={cn(
            "font-semibold leading-none tracking-[-0.035em] text-primary",
            size === "lg" ? "text-[23px]" : "text-[19px]",
            isDark && "text-white/60",
          )}
        >
          Project
        </span>
      </span>
    </span>
  );
}

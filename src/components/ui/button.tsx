import Link from "next/link";
import { cn } from "@/lib/utils";

export type ButtonVariant = "primary" | "secondary" | "ghost" | "ink";
export type ButtonSize = "sm" | "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md border font-medium transition-[background-color,border-color,color,box-shadow,transform] duration-[var(--duration-base)] ease-soft active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40 focus-visible:ring-offset-2 focus-visible:ring-offset-paper disabled:pointer-events-none disabled:opacity-50";

const variants: Record<ButtonVariant, string> = {
  primary:
    "border-brand bg-brand text-white shadow-card hover:border-brand-strong hover:bg-brand-strong",
  secondary:
    "border-line-strong bg-card text-ink hover:border-ink/30 hover:bg-surface-sunk",
  ghost: "border-transparent text-ink-60 hover:bg-ink/5 hover:text-ink",
  ink: "border-ink bg-ink text-paper hover:border-brand hover:bg-brand",
};

const sizes: Record<ButtonSize, string> = {
  sm: "h-9 px-3.5 text-[13px]",
  md: "h-10 px-4 text-small",
  lg: "h-12 px-5 text-[15px]",
};

type ButtonProps = {
  children: React.ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  href?: string;
  className?: string;
  onClick?: () => void;
  disabled?: boolean;
  type?: "button" | "submit";
  ariaLabel?: string;
};

/**
 * The one action component. Primary is cobalt and appears only once per view;
 * secondary is a hairline on white; ghost is text; ink is the inverted choice
 * for a final call to action.
 */
export function Button({
  children,
  variant = "primary",
  size = "md",
  href,
  className,
  onClick,
  disabled,
  type = "button",
  ariaLabel,
}: ButtonProps) {
  const classes = cn(base, sizes[size], variants[variant], className);

  if (href && !disabled) {
    return (
      <Link
        href={href}
        onClick={onClick}
        aria-label={ariaLabel}
        className={classes}
      >
        {children}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      className={classes}
    >
      {children}
    </button>
  );
}

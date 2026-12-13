import Link from "next/link";
import { cn } from "@/lib/utils";

/**
 * The floating glass pill. One height, one radius, one blur at every width;
 * the homepage and every inner page reuse it so navigation never drifts.
 */
export function NavShell({
  children,
  position = "fixed",
  className,
}: {
  children: React.ReactNode;
  position?: "fixed" | "static";
  className?: string;
}) {
  return (
    <header
      className={cn(
        "inset-x-0 z-50 px-[var(--nav-top)]",
        position === "fixed"
          ? "fixed top-[var(--nav-top)]"
          : "relative top-0",
        className,
      )}
    >
      <nav
        aria-label="Main"
        className="mx-auto flex h-[var(--nav-height)] w-full max-w-[var(--nav-max)] items-center justify-between gap-2 rounded-full border border-line bg-nav-glass px-2.5 shadow-nav backdrop-blur-xl"
      >
        {children}
      </nav>
    </header>
  );
}

export function NavBrand({
  href = "/",
  label = "Blueprint",
  mark,
}: {
  href?: string;
  label?: string;
  mark?: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className="flex items-center gap-2 rounded-full py-1 pl-1.5 pr-2 text-small font-semibold tracking-tight text-ink"
    >
      {mark}
      <span>{label}</span>
    </Link>
  );
}

export function NavLinks({ children }: { children: React.ReactNode }) {
  return <div className="hidden items-center gap-0.5 md:flex">{children}</div>;
}

export function NavLink({
  href,
  children,
  active = false,
}: {
  href: string;
  children: React.ReactNode;
  active?: boolean;
}) {
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={cn(
        "rounded-full px-3 py-2 text-small transition-colors duration-[var(--duration-base)] ease-soft",
        active
          ? "bg-ink/5 text-ink"
          : "text-ink-60 hover:bg-ink/5 hover:text-ink",
      )}
    >
      {children}
    </Link>
  );
}

export function NavActions({ children }: { children: React.ReactNode }) {
  return <div className="flex items-center gap-1.5">{children}</div>;
}

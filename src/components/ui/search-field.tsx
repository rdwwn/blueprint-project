import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

/**
 * The search field, shared by every page that offers one. It is a plain GET
 * form, so it works without JavaScript and keeps the existing `/opportunities`
 * query contract (`q`, `field`, `cat`, ...).
 */
export function SearchField({
  action = "/opportunities",
  name = "q",
  placeholder = "Search 3,500+ opportunities",
  defaultValue = "",
  label = "Search opportunities",
  hint = "⌘K",
  className,
}: {
  action?: string;
  name?: string;
  placeholder?: string;
  defaultValue?: string;
  label?: string;
  hint?: string | null;
  className?: string;
}) {
  return (
    <form
      action={action}
      method="get"
      role="search"
      className={cn(
        "flex w-full items-center gap-2 rounded-md border border-line bg-card p-1.5 pl-4 shadow-card transition-[border-color,box-shadow] duration-[var(--duration-base)] ease-soft focus-within:border-brand/45 focus-within:shadow-focus",
        className,
      )}
    >
      <SearchGlyph />
      <label className="flex min-w-0 flex-1 items-center">
        <span className="sr-only">{label}</span>
        <input
          name={name}
          type="search"
          defaultValue={defaultValue}
          placeholder={placeholder}
          autoComplete="off"
          className="w-full min-w-0 bg-transparent py-2 text-[15px] text-ink placeholder:text-ink/40 focus:outline-none"
        />
      </label>
      {hint && (
        <kbd className="hidden shrink-0 rounded-sm border border-line bg-surface-sunk px-1.5 py-0.5 font-mono text-[10px] text-ink-60 sm:inline-block">
          {hint}
        </kbd>
      )}
      <Button type="submit" size="md" className="shrink-0">
        Search
      </Button>
    </form>
  );
}

function SearchGlyph() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      className="size-4 shrink-0 text-ink-60"
    >
      <circle cx="8.5" cy="8.5" r="5.25" />
      <path d="m12.5 12.5 4 4" />
    </svg>
  );
}

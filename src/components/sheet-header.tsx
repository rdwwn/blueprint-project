import type { ReactNode } from "react";

/**
 * Every inner page starts on the same drafting sheet: a mono sheet number, a
 * scale, the title in the site's display voice, a deck, then whatever controls
 * the page needs. This is what carries the homepage's language to the rest of
 * the site.
 */
export function SheetHeader({
  sheet,
  title,
  deck,
  children,
}: {
  sheet: string;
  title: string;
  deck?: string;
  children?: ReactNode;
}) {
  return (
    <header className="relative">
      <div className="mx-auto max-w-[90rem] px-6 pb-8 pt-10 lg:px-12">
        <div className="flex items-center gap-3">
          <span className="font-mono text-[10px] uppercase tracking-[0.26em] text-muted-foreground">
            {sheet}
          </span>
          <span className="h-px flex-1 bg-[linear-gradient(90deg,rgba(0,28,46,0.14),rgba(0,28,46,0.02))]" />
          <span className="font-mono text-[10px] uppercase tracking-[0.26em] text-muted-foreground/70">
            scale 1:1
          </span>
        </div>

        <h1 className="mt-5 max-w-3xl text-[2.4rem] font-semibold leading-[1.02] tracking-[-0.04em] sm:text-[3.25rem]">
          {title}
        </h1>
        {deck && (
          <p className="mt-3.5 max-w-2xl text-[15px] leading-relaxed text-muted-foreground sm:text-[17px]">
            {deck}
          </p>
        )}
        {children && <div className="mt-7">{children}</div>}
      </div>
    </header>
  );
}

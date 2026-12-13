"use client";

import { useEffect, useState, type MouseEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { PixelCompass } from "@/components/pixel-compass";
import { alwaysOpenQuiz, maybeOpenQuiz } from "@/lib/quiz-trigger";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { name: "Explore", href: "/opportunities" },
  { name: "Dashboard", href: "/dashboard" },
  { name: "About", href: "/mission" },
  { name: "Resources", href: "/resources" },
];

/**
 * One floating glass pill, centred at `top-5`: pixel compass and wordmark on
 * the left, four plain links on the page's own axis, one cobalt action on the
 * right. Links answer in 200ms — no pill behind a resting link.
 */
export function AnimatedNav() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    const id = setTimeout(() => setMenuOpen(false), 0);
    return () => clearTimeout(id);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  const onBrowse = (event: MouseEvent<HTMLAnchorElement>) => {
    maybeOpenQuiz(event);
    setMenuOpen(false);
  };

  const onQuiz = (event: MouseEvent<HTMLAnchorElement>) => {
    alwaysOpenQuiz(event);
    setMenuOpen(false);
  };

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-5 z-50 px-4">
        <div
          className={cn(
            "pointer-events-auto mx-auto flex w-full max-w-4xl items-center gap-2 rounded-full border border-[rgba(15,23,42,0.1)] bg-white/80 py-2 pl-3 pr-2 backdrop-blur-xl transition-shadow duration-300 ease-out sm:pl-4",
            scrolled
              ? "shadow-[0_16px_40px_-28px_rgba(15,23,42,0.55)]"
              : "shadow-[0_2px_10px_-8px_rgba(15,23,42,0.4)]",
          )}
        >
          <Link
            href="/"
            aria-label="The Blueprint Project — home"
            className="group flex shrink-0 items-center gap-2.5 rounded-full pr-1 transition-opacity duration-200 ease-out hover:opacity-75"
          >
            <PixelCompass className="h-[26px] w-[26px]" />
            <span className="hidden text-[15px] font-semibold leading-none tracking-[-0.02em] text-ink sm:inline">
              Blueprint
            </span>
          </Link>

          <nav
            aria-label="Main navigation"
            className="mx-auto hidden items-center gap-1 md:flex"
          >
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={item.href === "/opportunities" ? onBrowse : undefined}
                aria-current={isActive(item.href) ? "page" : undefined}
                className={cn(
                  "rounded-full px-3 py-1.5 text-[13.5px] font-medium transition-colors duration-200 ease-out",
                  isActive(item.href)
                    ? "text-ink"
                    : "text-ink/55 hover:text-ink",
                )}
              >
                {item.name}
              </Link>
            ))}
          </nav>

          <div className="ml-auto flex items-center gap-1.5 md:ml-0">
            <Link
              href="/opportunities"
              onClick={onBrowse}
              className="hidden items-center gap-1.5 rounded-full bg-brand px-4 py-2 text-[13px] font-medium text-white transition-colors duration-200 ease-out hover:bg-[#1d4ed8] sm:inline-flex"
            >
              Browse programs
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
            </Link>
            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              className="grid h-9 w-9 place-items-center rounded-full border border-[rgba(15,23,42,0.1)] text-ink/70 transition-colors duration-200 ease-out hover:border-ink/25 hover:text-ink md:hidden"
            >
              {menuOpen ? (
                <X className="h-4 w-4" strokeWidth={1.75} />
              ) : (
                <Menu className="h-4 w-4" strokeWidth={1.75} />
              )}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.24, ease: [0.21, 0.47, 0.32, 1] }}
            className="fixed inset-0 z-40 overflow-y-auto border-b border-line bg-paper pt-28 pb-12 md:hidden"
          >
            <div className="lp-wrap">
              <nav aria-label="Menu" className="flex flex-col">
                {NAV_ITEMS.map((item, i) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={
                      item.href === "/opportunities"
                        ? onBrowse
                        : () => setMenuOpen(false)
                    }
                    className="group flex items-center justify-between gap-6 border-b border-line py-5"
                  >
                    <span className="font-display text-[2rem] leading-none">
                      {item.name}
                    </span>
                    <span className="flex items-center gap-3 font-mono text-[10px] tracking-[0.16em] text-ink/35">
                      0{i + 1}
                      <ArrowUpRight
                        className="h-4 w-4 text-ink/45 transition-transform duration-200 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        strokeWidth={1.5}
                      />
                    </span>
                  </Link>
                ))}
              </nav>

              <div className="mt-8 flex flex-col gap-2">
                <Link
                  href="/opportunities"
                  onClick={onQuiz}
                  className="inline-flex items-center justify-center gap-2 rounded-md bg-brand px-5 py-3 text-[14px] font-medium text-white"
                >
                  Find your path
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
                </Link>
                <button
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  className="inline-flex items-center justify-center gap-2 rounded-md border border-line bg-white px-5 py-3 text-[14px] font-medium text-ink"
                >
                  Close
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { OrgFavicon } from "@/components/org-favicon";

/**
 * The program plate. No stock photography: 17 field photos reused across 1,400
 * pages made every program look identical, and a full-bleed image meeting the
 * white nav drew a hard line across the top of the page. This is generated from
 * the program's own field colour, so it is instant, honest and always distinct.
 */
const FIELD_COLORS: Record<string, string> = {
  "CS & Engineering": "bg-[#2563eb]",
  "Medicine & Health": "bg-[#0f766e]",
  "Business & Finance": "bg-[#b45309]",
  "Law, Politics & Public": "bg-[#5b21b6]",
  "Arts, Design & Music": "bg-[#9d174d]",
  "Space, Earth & Environment": "bg-[#0e7490]",
  "Journalism & Media": "bg-[#be123c]",
  "Education & Teaching": "bg-[#0f766e]",
  "Humanities & Social Science": "bg-[#4338ca]",
  "Math, Physics & Materials": "bg-[#1d4ed8]",
  "Foreign Languages & Linguistics": "bg-[#7c3aed]",
  "Psychology & Neuroscience": "bg-[#c2410c]",
  "Gaming & Esports": "bg-[#7c2d12]",
  "Sports & Athletics": "bg-[#166534]",
  "Agriculture & Food": "bg-[#3f6212]",
  "Theater, Film & Writing": "bg-[#9333ea]",
  International: "bg-[#0369a1]",
};

export function OpportunityBanner({
  url,
  field,
  category,
  org,
  name,
}: {
  url: string;
  field: string | null;
  category: string | null;
  org: string | null;
  name: string;
}) {
  const [faviconError, setFaviconError] = useState(false);
  const hostname = (() => {
    try {
      return new URL(url).hostname;
    } catch {
      return null;
    }
  })();
  const faviconUrl = hostname
    ? `https://www.google.com/s2/favicons?domain=${hostname}&sz=128`
    : null;

  return (
    <div className="px-3 pt-3 sm:px-5 sm:pt-4">
      <div
        className={cn(
          "relative isolate overflow-hidden rounded-[1.4rem] ring-1 ring-[rgba(0,28,46,0.08)]",
          FIELD_COLORS[field ?? ""] ?? "bg-[#2563eb]",
        )}
      >
        <div
          aria-hidden
          className="absolute inset-0 bg-[radial-gradient(130%_130%_at_50%_-25%,rgba(255,255,255,0.32),rgba(255,255,255,0.04)_45%,rgba(0,20,40,0.42)_100%)]"
        />
        <div aria-hidden className="blueprint-grid absolute inset-0 opacity-[0.18]" />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-[linear-gradient(180deg,rgba(255,255,255,0.16),rgba(255,255,255,0))]"
        />

        <div className="relative mx-auto flex max-w-3xl flex-col items-center gap-4 px-6 pb-11 pt-9 text-center sm:pb-14 sm:pt-12">
          <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-white/15 ring-1 ring-white/25 backdrop-blur-sm">
            {faviconUrl && !faviconError ? (
              <img
                src={faviconUrl}
                alt=""
                className="h-9 w-9 rounded-lg"
                onError={() => setFaviconError(true)}
              />
            ) : (
              <OrgFavicon host={null} name={org ?? name} size={36} />
            )}
          </div>

          <div className="max-w-2xl">
            <h1 className="text-[1.6rem] font-semibold leading-[1.12] tracking-[-0.025em] text-white drop-shadow-sm sm:text-[2.1rem]">
              {name}
            </h1>
            {org && <p className="mt-2 text-sm text-white/75 sm:text-[15px]">{org}</p>}
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2">
            {field && (
              <span className="inline-flex rounded-full bg-white/15 px-3 py-1 text-[11px] font-semibold text-white ring-1 ring-white/20 backdrop-blur-sm">
                {field}
              </span>
            )}
            {category && (
              <span className="inline-flex rounded-full bg-white px-3 py-1 text-[11px] font-semibold text-foreground">
                {category}
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

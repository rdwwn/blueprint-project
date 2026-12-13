import fs from "node:fs";
const log = [];
const edit = (p, fn) => {
  const before = fs.readFileSync(p, "utf8");
  const after = fn(before);
  if (after === before) { log.push("MISS " + p); return; }
  fs.writeFileSync(p, after);
  log.push("ok   " + p);
};
const rep = (s, from, to, tag, multi = false) => {
  if (!s.includes(from)) { log.push("  miss: " + tag); return s; }
  log.push("  hit: " + tag);
  return multi ? s.split(from).join(to) : s.replace(from, to);
};

/* ---------------- 1. hero: seamless wash, stats, CTA ---------------- */
edit("src/components/hero.tsx", (s) => {
  s = rep(s,
    '<section className="relative -mt-16 overflow-hidden bg-white pt-16 sm:-mt-[4.5rem] sm:pt-[4.5rem]">',
    '<section className="home-hero relative isolate -mt-16 overflow-x-clip bg-white pt-16 sm:-mt-[4.5rem] sm:pt-[4.5rem]">',
    "hero section: no clip + display scope");

  s = rep(s, `          <div className="mx-auto mt-4 flex max-w-2xl flex-wrap items-center justify-center gap-x-4 gap-y-1 text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-primary" />
              A working preview of the index — every row opens the real listing
            </span>
            <Link href="/opportunities" className="font-semibold text-primary hover:underline">
              Open the full app
            </Link>
          </div>
`, "", "caption removed");

  s = rep(s, `          <p className="mt-3 text-xs text-muted-foreground">
            {programs} listings · {states} states · {online} online &amp; national · last checked{" "}
            {lastVerified}
          </p>`, `          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-3.5 gap-y-1.5 text-[12.5px] text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <span className="font-semibold tabular-nums text-foreground/85">
                {programs.toLocaleString("en-US")}
              </span>
              listings
            </span>
            <span aria-hidden className="h-3.5 w-px bg-[rgba(0,28,46,0.12)]" />
            <span className="inline-flex items-center gap-1.5">
              <span className="font-semibold tabular-nums text-foreground/85">{states}</span>
              states
            </span>
            <span aria-hidden className="h-3.5 w-px bg-[rgba(0,28,46,0.12)]" />
            <span className="inline-flex items-center gap-1.5">
              <span className="font-semibold tabular-nums text-foreground/85">
                {online.toLocaleString("en-US")}
              </span>
              online &amp; national
            </span>
          </div>
          <p className="mt-3 inline-flex items-center justify-center gap-1.5 text-[11px] font-medium text-muted-foreground/80">
            <span className="h-1.5 w-1.5 rounded-full bg-success" />
            Last checked {lastVerified}
          </p>`, "segmented stats");

  s = rep(s, `              Why free`, `              About the project`, "secondary CTA label");
  return s;
});

/* ---------------- 2. steps, tab strip, audience tabs ---------------- */
edit("src/components/home-billow.tsx", (s) => {
  s = rep(s, `          <span className="ml-auto hidden items-center gap-1.5 rounded-full border border-border bg-card px-2.5 py-1 text-[11px] text-muted-foreground sm:flex">
            <Search className="h-3 w-3" />
            blueprintproject.app
          </span>`, `          <Link
            href="/opportunities"
            className="ml-auto hidden items-center gap-1.5 rounded-full border border-border bg-white px-3 py-1 text-[11px] font-semibold text-primary transition hover:border-primary/40 hover:bg-primary/[0.06] sm:flex"
          >
            Open the full app
            <ArrowUpRight className="h-3 w-3" />
          </Link>`, "panel: open app in title bar");

  s = rep(s, `            className="group relative flex flex-col rounded-2xl border border-border bg-card p-5 shadow-[0_1px_2px_rgba(0,28,46,0.03)] transition duration-300 hover:-translate-y-1 hover:border-primary/25 hover:shadow-[0_24px_50px_-34px_rgba(0,28,46,0.5)]"
          >
            <div className="mb-5 flex items-center gap-2">`, `            className="group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-card p-5 shadow-[0_1px_2px_rgba(0,28,46,0.03)] transition duration-300 hover:-translate-y-1 hover:border-primary/25 hover:shadow-[0_24px_50px_-34px_rgba(0,28,46,0.5)]"
          >
            <span
              aria-hidden
              className="pointer-events-none absolute -right-1.5 -top-7 select-none text-[6.5rem] font-semibold leading-none tracking-tighter text-primary/[0.06]"
            >
              {s.n}
            </span>
            <div className="relative mb-5 flex items-center gap-2">`, "steps: ghost numeral");

  s = rep(s, "h-[104px]", "h-[118px]", "steps: taller mock");
  s = rep(s, `text-[11px] text-muted-foreground">robotics, boston…`, `text-[12.5px] text-muted-foreground">robotics, boston…`, "steps: search mock size");
  s = rep(s, "truncate text-[10px] font-medium text-foreground/80", "truncate text-[11.5px] font-medium text-foreground/85", "steps: row text size");
  s = rep(s, "text-[10px] font-semibold text-foreground/85", "text-[11.5px] font-semibold text-foreground/85", "steps: detail label size", true);
  s = rep(s, "text-[9px] tabular-nums text-muted-foreground", "text-[10px] tabular-nums text-muted-foreground", "steps: countdown size");
  s = rep(s, `rounded-full bg-muted px-1.5 text-[9px] text-muted-foreground`, `rounded-full bg-muted px-2 text-[10px] text-muted-foreground`, "steps: open chip size");

  s = rep(s, `        <div className="mb-8 flex flex-wrap justify-center gap-1">`, `        <div className="mx-auto mb-8 flex w-fit flex-wrap justify-center gap-1 rounded-full bg-[#eaf4ff] p-1 ring-1 ring-[rgba(0,128,252,0.12)]">`, "audience: segmented track");
  s = rep(s, `                  ? "bg-foreground text-background shadow-[0_10px_20px_-14px_rgba(0,28,46,0.8)]"\n                  : "text-muted-foreground hover:bg-white hover:text-foreground",`, `                  ? "bg-white text-foreground shadow-[0_2px_8px_-2px_rgba(0,28,46,0.28)]"\n                  : "text-muted-foreground hover:text-foreground",`, "audience: white active pill");
  s = rep(s, `                Browse opportunities`, `                Search programs`, "audience: CTA verb");
  s = rep(s, `rounded-2xl border border-border bg-[#fbfdff] p-5`, `rounded-2xl border border-border bg-[#f7fbff] p-5`, "audience: panel tint");
  return s;
});

/* ---------------- 3. page: 50 states + scallop seam ---------------- */
edit("src/app/page.tsx", (s) => {
  s = rep(s, "states={COVERAGE.statesCovered}", "states={Math.min(50, COVERAGE.statesCovered)}", "50 states");
  s = rep(s, `<div className="seam" />`, `<div className="scallop-seam" />`, "scallop seam");
  return s;
});

/* ---------------- 4. layout: display face ---------------- */
edit("src/app/layout.tsx", (s) => {
  s = rep(s, `import { Geist, Geist_Mono } from "next/font/google";`, `import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";`, "instrument serif import");
  s = rep(s, `const geistMono = Geist_Mono({`, `const instrumentSerif = Instrument_Serif({
  variable: "--font-display",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

const geistMono = Geist_Mono({`, "display font config");
  s = rep(s, 'className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}', 'className={`${geistSans.variable} ${geistMono.variable} ${instrumentSerif.variable} h-full antialiased`}', "display font variable");
  return s;
});

/* ---------------- 5. nav: one logo ---------------- */
edit("src/components/animated-nav.tsx", (s) => {
  s = rep(s, `import { LogoMark } from "@/components/logo-mark";`, `import { Logo } from "@/components/logo";`, "nav logo import");
  s = rep(s, `          <Link href="/" className="group flex items-center gap-2.5" aria-label="Blueprint home">
            <LogoMark classN

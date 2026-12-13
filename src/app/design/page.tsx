import type { Metadata } from "next";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Kicker } from "@/components/ui/kicker";
import { NavBrand, NavLink, NavLinks, NavShell } from "@/components/ui/nav";
import { SearchField } from "@/components/ui/search-field";
import { Section, SectionHead } from "@/components/ui/section";

export const metadata: Metadata = {
  title: "Design foundation",
  description: "Internal reference for the Blueprint Project design system.",
  robots: { index: false, follow: false },
};

const palette = [
  { token: "--color-paper", value: "#f7f5f0", note: "Canvas" },
  { token: "--color-card", value: "#ffffff", note: "Raised surface" },
  { token: "--color-surface-sunk", value: "#fbfaf6", note: "Inset" },
  { token: "--color-ink", value: "#0f172a", note: "Ink" },
  { token: "--color-ink-60", value: "#5b6474", note: "Secondary ink" },
  { token: "--color-brand", value: "#2563eb", note: "Accent" },
  { token: "--color-brand-strong", value: "#1d4ed8", note: "Accent pressed" },
  { token: "--color-line", value: "rgba(15,23,42,0.08)", note: "Hairline" },
];

const space = ["2xs", "xs", "sm", "md", "lg", "xl", "2xl", "3xl", "4xl"];

const motionRows = [
  { name: "fast", value: "140ms", use: "Colour and small state changes" },
  { name: "base", value: "200ms", use: "Hover, focus, buttons" },
  { name: "slow", value: "420ms", use: "Panels, sheets, accordions" },
  { name: "reveal", value: "700ms", use: "Scroll entrances" },
];

export default function DesignPage() {
  return (
    <main className="pb-24">
      <div className="pt-4">
        <NavShell position="static">
          <NavBrand
            mark={
              <span className="grid size-7 place-items-center rounded-sm bg-brand text-[11px] font-semibold text-white">
                B
              </span>
            }
          />
          <NavLinks>
            <NavLink href="/opportunities">Opportunities</NavLink>
            <NavLink href="/design" active>
              Foundation
            </NavLink>
          </NavLinks>
          <Button href="/opportunities" size="sm">
            Browse
          </Button>
        </NavShell>
      </div>

      <Section space="tight">
        <Kicker index="00">Design foundation · v1</Kicker>
        <h1 className="type-display mt-4 max-w-3xl">
          One canvas, one accent, one voice.
        </h1>
        <p className="type-lead mt-6 max-w-xl">
          Every value on this page comes from{" "}
          <code className="font-mono text-small text-ink">design-tokens.css</code>
          . Components read the tokens; they do not invent values.
        </p>
        <div className="mt-8 flex flex-wrap gap-2">
          <Button href="/opportunities">Browse programs</Button>
          <Button href="/mission" variant="secondary">
            Our mission
          </Button>
          <Button variant="ghost">Ghost action</Button>
          <Button variant="ink">Final call</Button>
        </div>
      </Section>

      <Section tone="card" space="normal">
        <SectionHead
          kicker="01 · Colour"
          title="Warm paper, near-black ink, one cobalt."
          description="Surfaces are paper or white. Cobalt is a mark: an action, an active state, a data bar. It is never a page background."
        />
        <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {palette.map((swatch) => (
            <div key={swatch.token} className="rounded-md border border-line">
              <div
                className="h-14 rounded-t-md"
                style={{ background: swatch.value }}
              />
              <div className="border-t border-line px-3 py-2">
                <p className="font-mono text-[10px] text-ink">{swatch.token}</p>
                <p className="mt-1 text-[11px] text-ink-60">{swatch.note}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <SectionHead
          kicker="02 · Typography"
          title="Serif display, sans body, mono metadata."
          description="Instrument Serif for headlines at weight 400. Inter for body and UI. Geist Mono for labels, counts and keyboard hints."
        />
        <div className="mt-10 space-y-8">
          <div>
            <Kicker>Display · clamp(3.05rem, 9vw, 7.25rem)</Kicker>
            <p className="type-display mt-3">Opportunity in 50 states</p>
          </div>
          <div>
            <Kicker>Title · clamp(2.05rem, 4.4vw, 3.35rem)</Kicker>
            <p className="type-title mt-3">Deadlines you can plan around</p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <Kicker>Lead · 17–19px</Kicker>
              <p className="type-lead mt-3">
                Hand-checked programs, real deadlines, direct links to the
                sponsor.
              </p>
            </div>
            <div>
              <Kicker>Body · 16px / 1.65</Kicker>
              <p className="mt-3 text-body">
                The platform stays free and needs no account. Every listing is
                reviewed before it goes live.
              </p>
            </div>
            <div>
              <Kicker>Small · 14px</Kicker>
              <p className="mt-3 text-small text-ink-60">
                Used for card metadata and secondary actions.
              </p>
            </div>
            <div>
              <Kicker>Meta · 11px · 0.18em</Kicker>
              <p className="mt-3 font-mono text-meta uppercase text-ink-60">
                Free · Online · Rolling
              </p>
            </div>
          </div>
        </div>
      </Section>

      <Section tone="sunk">
        <SectionHead
          kicker="03 · Space and layout"
          title="One rhythm at every width."
          description="Sections use the same vertical space; the page column is 74rem with 20 / 32 / 40px gutters. Spacing has nine steps and no other values."
        />
        <div className="mt-10 grid gap-10 md:grid-cols-2">
          <div className="space-y-2">
            {space.map((step) => (
              <div key={step} className="flex items-center gap-3">
                <span className="w-10 font-mono text-[10px] uppercase text-ink-60">
                  {step}
                </span>
                <span
                  className="h-2 rounded-xs bg-brand/25"
                  style={{ width: `var(--space-${step})` }}
                />
              </div>
            ))}
          </div>
          <div className="grid grid-cols-2 gap-3">
            <Card padding="sm">
              <p className="font-mono text-[10px] text-ink-60">SECTION-Y</p>
              <p className="mt-1 text-small text-ink">
                clamp(3.5rem, 6vw, 5.5rem)
              </p>
            </Card>
            <Card padding="sm">
              <p className="font-mono text-[10px] text-ink-60">PAGE-MAX</p>
              <p className="mt-1 text-small text-ink">74rem</p>
            </Card>
            <Card padding="sm">
              <p className="font-mono text-[10px] text-ink-60">GUTTER</p>
              <p className="mt-1 text-small text-ink">20 / 32 / 40px</p>
            </Card>
            <Card padding="sm">
              <p className="font-mono text-[10px] text-ink-60">NAV</p>
              <p className="mt-1 text-small text-ink">52px pill, 20px inset</p>
            </Card>
          </div>
        </div>
      </Section>

      <Section tone="card">
        <SectionHead
          kicker="04 · Shape and elevation"
          title="Square corners, quiet shadows."
          description="Containers are 4px or 6px. Only pills and dots are round. Elevation appears on hover, never at rest."
        />
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <div>
            <Kicker>Radii</Kicker>
            <div className="mt-4 flex items-end gap-3">
              {[
                { label: "xs · 3", cls: "rounded-xs" },
                { label: "sm · 4", cls: "rounded-sm" },
                { label: "md · 6", cls: "rounded-md" },
                { label: "pill", cls: "rounded-full" },
              ].map((item) => (
                <div key={item.label} className="text-center">
                  <div
                    className={`size-16 border border-line-strong bg-surface-sunk ${item.cls}`}
                  />
                  <p className="mt-2 font-mono text-[10px] text-ink-60">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
          <div>
            <Kicker>Shadows</Kicker>
            <div className="mt-4 grid grid-cols-3 gap-3">
              {[
                { label: "card", cls: "shadow-card" },
                { label: "hover", cls: "shadow-card-hover" },
                { label: "panel", cls: "shadow-panel" },
              ].map((item) => (
                <div
                  key={item.label}
                  className={`grid h-16 place-items-center rounded-md border border-line bg-card ${item.cls}`}
                >
                  <span className="font-mono text-[10px] text-ink-60">
                    {item.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Section>

      <Section>
        <SectionHead
          kicker="05 · Controls"
          title="Four buttons, five badges, one field."
          description="Primary appears once per view. Everything else is a hairline, a ghost or an inverted surface."
        />
        <div className="mt-10 space-y-8">
          <div>
            <Kicker>Sizes and variants</Kicker>
            <div className="mt-4 flex flex-wrap items-center gap-2.5">
              <Button size="sm">Small</Button>
              <Button>Primary</Button>
              <Button size="lg">Large</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="ink">Ink</Button>
              <Button disabled>Disabled</Button>
            </div>
          </div>
          <div>
            <Kicker>Badges</Kicker>
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <Badge>Summer Program</Badge>
              <Badge tone="brand">Free</Badge>
              <Badge tone="positive">Verified</Badge>
              <Badge tone="ink" mono>
                Rolling
              </Badge>
              <Badge tone="outline" mono size="sm">
                50 states
              </Badge>
            </div>
          </div>
          <div className="max-w-2xl">
            <Kicker>Search field</Kicker>
            <div className="mt-4">
              <SearchField
                label="Preview search"
                placeholder="Search 3,500+ opportunities"
              />
            </div>
          </div>
        </div>
      </Section>

      <Section tone="sunk">
        <SectionHead
          kicker="06 · Navigation"
          title="A floating glass pill."
          description="White at 80%, heavy blur, one hairline, one soft shadow. It stays centred at 56rem on desktop and full width minus the gutter on mobile."
        />
        <div className="mt-10">
          <NavShell position="static" className="px-0">
            <NavBrand
              mark={
                <span className="grid size-7 place-items-center rounded-sm bg-brand text-[11px] font-semibold text-white">
                  B
                </span>
              }
            />
            <NavLinks>
              <NavLink href="/opportunities">Opportunities</NavLink>
              <NavLink href="/scholarships">Scholarships</NavLink>
              <NavLink href="/mission">Mission</NavLink>
            </NavLinks>
            <Button href="/opportunities" size="sm">
              Browse programs
            </Button>
          </NavShell>
        </div>
      </Section>

      <Section tone="card">
        <SectionHead
          kicker="07 · Cards"
          title="White surface, one hairline, no resting shadow."
          description="Hover lifts 2px and darkens the border. Cards never stack shadows."
        />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { title: "Summer Program", meta: "Free · Online", body: "Eight weeks of mentored research with a real sponsor." },
            { title: "Scholarship", meta: "Up to $5,000", body: "One page of writing and a transcript. Rolling review." },
            { title: "Competition", meta: "Deadline 12 Jan", body: "Team of four, one weekend, a working prototype." },
          ].map((card) => (
            <Card key={card.title} interactive>
              <Kicker>{card.meta}</Kicker>
              <h3 className="mt-3 font-display text-2xl text-ink">
                {card.title}
              </h3>
              <p className="mt-2 text-small text-ink-60">{card.body}</p>
              <div className="mt-5">
                <Button variant="secondary" size="sm">
                  View program
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </Section>

      <Section>
        <SectionHead
          kicker="08 · Motion"
          title="Short hovers, long reveals."
          description="Four durations and four curves, shared by CSS, Motion and GSAP. Entrances respect prefers-reduced-motion."
        />
        <div className="mt-10 overflow-hidden rounded-md border border-line">
          {motionRows.map((row) => (
            <div
              key={row.name}
              className="grid grid-cols-[6rem_5rem_1fr] items-center gap-4 border-b border-line px-4 py-3 last:border-b-0 sm:grid-cols-[8rem_6rem_1fr]"
            >
              <span className="font-mono text-[11px] text-ink">{row.name}</span>
              <span className="font-mono text-[11px] text-brand-strong">
                {row.value}
              </span>
              <span className="text-small text-ink-60">{row.use}</span>
            </div>
          ))}
        </div>
        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          <Card padding="sm">
            <p className="font-mono text-[10px] text-ink-60">EASING</p>
            <p className="mt-1 text-small text-ink">
              standard · soft · swift · spring
            </p>
          </Card>
          <Card padding="sm">
            <p className="font-mono text-[10px] text-ink-60">JS TOKENS</p>
            <p className="mt-1 text-small text-ink">
              <code className="font-mono text-[12px]">@/lib/design</code> ·{" "}
              <code className="font-mono text-[12px]">motion.ease.soft</code>
            </p>
          </Card>
        </div>
      </Section>
    </main>
  );
}

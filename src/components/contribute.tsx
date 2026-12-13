import Link from "next/link";
import { ArrowUpRight, ClipboardList, Flag, MessageSquare } from "lucide-react";

const ACTIONS = [
  {
    index: "01",
    icon: ClipboardList,
    title: "Create a list",
    desc: "Curate your own collection of programs and share it with the community.",
    href: "/contribute/list",
    cta: "Start a list",
  },
  {
    index: "02",
    icon: MessageSquare,
    title: "Share feedback",
    desc: "Help us improve by sharing your experience and suggestions.",
    href: "/contribute/feedback",
    cta: "Send feedback",
  },
  {
    index: "03",
    icon: Flag,
    title: "Flag incorrect info",
    desc: "Spot a dead link or an outdated deadline? Tell us and we'll fix it fast.",
    href: "/contribute/flag",
    cta: "Report issue",
  },
];

export function Contribute() {
  return (
    <section id="contribute" className="relative border-t border-line pt-10 sm:pt-12">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="lp-eyebrow">Keep it accurate</p>
          <h2 className="lp-section-title mt-3">Keep the database honest.</h2>
        </div>
        <p className="max-w-sm text-[13.5px] leading-relaxed text-ink/50 sm:text-right">
          Three ways to make the index better for everyone using it. No account
          needed for any of them.
        </p>
      </div>

      <div className="mt-7 grid gap-4 sm:grid-cols-3">
        {ACTIONS.map((action) => (
          <Link
            key={action.title}
            href={action.href}
            className="lp-card lp-lift group flex h-full flex-col p-6"
          >
            <div className="flex items-start justify-between gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-[4px] border border-line text-ink/60 transition-colors duration-200 ease-out group-hover:border-brand/30 group-hover:text-brand">
                <action.icon className="h-4 w-4" strokeWidth={1.5} />
              </span>
              <span className="font-mono text-[10.5px] tabular-nums tracking-[0.14em] text-ink/30">
                {action.index}
              </span>
            </div>

            <h3 className="mt-5 text-[15.5px] font-semibold leading-snug tracking-[-0.01em] text-ink">
              {action.title}
            </h3>
            <p className="mt-2 text-[13px] leading-relaxed text-ink/55">
              {action.desc}
            </p>

            <span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-[12.5px] font-medium text-ink/60 transition-colors duration-200 ease-out group-hover:text-brand">
              {action.cta}
              <ArrowUpRight
                className="h-3.5 w-3.5 transition-transform duration-200 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                strokeWidth={1.75}
              />
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}

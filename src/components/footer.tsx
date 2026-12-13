import Link from "next/link";
import { Mail } from "lucide-react";
import { SiInstagram, SiTiktok } from "react-icons/si";
import { Logo } from "@/components/logo";
import { OPPORTUNITIES } from "@/data/opportunities";
import { COVERAGE } from "@/lib/coverage";
import { publicCount } from "@/lib/format";

const SOCIAL = [
  { label: "instagram", href: "https://instagram.com/blueprintproject.app", Icon: SiInstagram },
  { label: "tiktok", href: "https://tiktok.com/@blueprintproject.app", Icon: SiTiktok },
  { label: "email", href: "mailto:contact@blueprintproject.app", Icon: Mail },
];

const PRIMARY = [
  { label: "Opportunities", href: "/opportunities" },
  { label: "Deadline radar", href: "/#deadlines" },
  { label: "Coverage map", href: "/#coverage" },
  { label: "Fields", href: "/#fields" },
  { label: "Student reviews", href: "/reviews" },
];

const SECONDARY = [
  { label: "About the project", href: "/mission" },
  { label: "Blog", href: "/blog" },
  { label: "Resources", href: "/resources" },
  { label: "Submit a program", href: "/contribute/list" },
  { label: "Contact", href: "mailto:contact@blueprintproject.app" },
];

const LEGAL = [
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
  { label: "Cookies", href: "/cookies" },
];

/**
 * The reference's footer: a deep block with rounded top corners, the mark
 * alone on the left, two columns of oversized links on the right, then a
 * socials row and a legal line.
 */
export function Footer() {
  return (
    <footer className="eco-footer">
      <div className="eco-container">
        <div className="eco-grid">
          <div className="col-span-12 flex flex-col gap-8 lg:col-span-6">
            <Link href="/" aria-label="Blueprint home" className="w-fit">
              <Logo theme="dark" />
            </Link>
            <p className="t-p3 max-w-[30ch] text-paper/60">
              {publicCount(OPPORTUNITIES.length)} programs across{" "}
              {Math.min(50, COVERAGE.statesCovered)} states — hand-checked,
              deadline-tracked, free to browse.
            </p>
            <ul className="flex flex-wrap items-center gap-x-6 gap-y-2">
              {SOCIAL.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target={social.href.startsWith("http") ? "_blank" : undefined}
                    rel={social.href.startsWith("http") ? "noreferrer" : undefined}
                    className="inline-flex items-center gap-2 text-[13px] font-medium tracking-[0.06em] text-paper/60 transition-colors duration-200 hover:text-paper"
                  >
                    <social.Icon className="h-3.5 w-3.5" />
                    {social.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <nav className="col-span-12 flex flex-col gap-2 sm:col-span-6 lg:col-span-3" aria-label="Footer">
            {PRIMARY.map((item) => (
              <Link key={item.label} href={item.href} className="eco-footer__link">
                {item.label}
              </Link>
            ))}
          </nav>

          <nav
            className="col-span-12 flex flex-col gap-2 sm:col-span-6 lg:col-span-3"
            aria-label="Footer secondary"
          >
            {SECONDARY.map((item) => (
              <Link key={item.label} href={item.href} className="eco-footer__link">
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="mt-14 border-t border-white/15 pt-6">
          <div className="eco-footer__legal">
            <span>
              © {new Date().getFullYear()} The Blueprint Project
            </span>
            {LEGAL.map((item) => (
              <Link key={item.label} href={item.href} className="transition-colors">
                {item.label}
              </Link>
            ))}
            <span className="ml-auto">
              Built by students · Every deadline checked against the source
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}

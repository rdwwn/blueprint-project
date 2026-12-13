import type { Metadata } from "next";
import { Geist_Mono, Instrument_Serif, Inter } from "next/font/google";
import "./globals.css";
import "./eco-layout.css";
import "./landing.css";
import { OPPORTUNITIES } from "@/data/opportunities";
import { FindYourPath } from "@/components/find-your-path";
import { PageAtmosphere } from "@/components/page-atmosphere";

const DISPLAY_COUNT = `${Math.floor(OPPORTUNITIES.length / 100) * 100}+`;

/* Three voices, each with one job: Instrument Serif for display, Inter for
   body and UI, Geist Mono for metadata, counts and keyboard hints. */
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://theblueprintproject.vercel.app"),
  title: {
    default: "The Blueprint Project",
    template: "%s · The Blueprint Project",
  },
  description:
    "Discover, track, and win internships, scholarships, and competitions built for high school students.",
  openGraph: {
    title: "The Blueprint Project",
    description:
      `${DISPLAY_COUNT} free internships, scholarships & competitions for high school students, verified by hand.`,
    url: "https://theblueprintproject.vercel.app",
    siteName: "The Blueprint Project",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "The Blueprint Project",
    description:
      `${DISPLAY_COUNT} free internships, scholarships & competitions for high school students, verified by hand.`,
  },
  alternates: {
    canonical: "/",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${instrumentSerif.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        {/* Fast path for the image and favicon services used across the site. */}
        <link rel="preconnect" href="https://images.unsplash.com" />
        <link rel="dns-prefetch" href="https://images.unsplash.com" />
        <link rel="preconnect" href="https://www.google.com" />
        <link rel="dns-prefetch" href="https://www.google.com" />
      </head>
      <body className="min-h-full flex flex-col">
        <PageAtmosphere />
        <div className="relative z-10 flex flex-1 flex-col">{children}</div>
        <FindYourPath />
      </body>
    </html>
  );
}

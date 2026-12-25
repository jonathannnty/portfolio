import type { Metadata } from "next";
import localFont from "next/font/local";
import { Nunito_Sans, JetBrains_Mono } from "next/font/google";

import "./globals.css";
import MainMenuBar from "./components/menubar";
import SiteFooter from "./components/site-footer";
import ReadingProgress from "./components/reading-progress";
import { site } from "@/content/site";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";

const nunito = Nunito_Sans({
  variable: "--font-nunito",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  display: "swap",
});

const knoll = localFont({
  src: [
    { path: "./fonts/KnollHand-Regular.woff2", weight: "400", style: "normal" },
    { path: "./fonts/KnollHand-Bold.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-knoll",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.jonathan-ty.com"),
  // A page's title is its own name and nothing more (no template). This one is
  // for a page that sets none.
  title: site.name,
  description: site.tagline,
  openGraph: {
    title: site.name,
    description: site.tagline,
    type: "website",
    url: "https://www.jonathan-ty.com",
    images: [
      {
        url: "/images/assets/portfolio.png",
        width: 1200,
        height: 630,
        alt: `${site.name} — Portfolio`,
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${knoll.variable} ${nunito.variable} ${jetbrains.variable}`}
    >
      <body className="min-h-dvh flex flex-col" suppressHydrationWarning>
        {/* Global brushstroke filter — referenced by all .brushed* border pseudo-elements */}
        <svg aria-hidden="true" style={{ position: "absolute", width: 0, height: 0, overflow: "hidden" }}>
          <defs>
            <filter id="brushstroke-noise">
              <feTurbulence type="fractalNoise" baseFrequency="0.032" numOctaves="4" seed="7" result="n" />
              <feDisplacementMap in="SourceGraphic" in2="n" scale="5" xChannelSelector="R" yChannelSelector="G" />
            </filter>
          </defs>
        </svg>
        <ReadingProgress />
        <MainMenuBar />
        <main className="flex-1">{children}</main>
        <Analytics />
        <SpeedInsights />
        <SiteFooter />
      </body>
    </html>
  );
}

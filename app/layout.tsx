import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Inter } from "next/font/google";
import Script from "next/script";
import type { ReactNode } from "react";
import "./globals.css";

// All are variable fonts, so every weight in docs/DESIGN.md is included.
// `adjustFontFallback` is off because it would insert an Arial-based font ahead
// of the fallbacks listed there.
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  adjustFontFallback: false,
});
// The Geist pair is only for the product UI inside the stage.
const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  adjustFontFallback: false,
});
const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  adjustFontFallback: false,
});

const fontVariables = [inter, geist, geistMono]
  .map((font) => font.variable)
  .join(" ");

export const metadata: Metadata = {
  metadataBase: new URL("https://getagentdock.app"),
  title: "agentdock — Track your coding agent fleet from your desktop.",
  description:
    "A small desktop pill for Mac and Windows that follows every issue from queued to merged.",
  alternates: { canonical: "/" },
  // Next.js adds the title and description above, and app/opengraph-image.png.
  openGraph: { type: "website", url: "https://getagentdock.app" },
};

export const viewport: Viewport = {
  colorScheme: "dark",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={fontVariables}>
      <body>
        {children}
        <Script
          src="https://revlog-rho.vercel.app/t.js"
          data-product="agentdock-f22d0d3e"
          strategy="afterInteractive"
        />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}

import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Inter, JetBrains_Mono } from "next/font/google";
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
const jetBrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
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

const fontVariables = [inter, jetBrainsMono, geist, geistMono]
  .map((font) => font.variable)
  .join(" ");

export const metadata: Metadata = {
  title: "agentdock — See which agent needs you, without opening GitHub.",
  description:
    "A small Windows pill that follows every issue from queued to merged.",
};

export const viewport: Viewport = {
  colorScheme: "dark",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={fontVariables}>
      <body>{children}</body>
    </html>
  );
}

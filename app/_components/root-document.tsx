import type { ReactNode } from "react";
import { Geist, Geist_Mono, Slackey, Chelsea_Market } from "next/font/google";
import "../globals.css";
import type { Lang } from "../_i18n";
import SiteHeader from "./site-header";
import SiteFooter from "./site-footer";

// latin-ext carries ı, ş, ğ, İ: without it Turkish letters fall back to a system font.
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin", "latin-ext"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin", "latin-ext"],
});

// Slackey ships Latin only: labels draw İ with TagText.
const slackey = Slackey({
  variable: "--font-slackey",
  subsets: ["latin"],
  weight: "400",
});

const chelseaMarket = Chelsea_Market({
  variable: "--font-chelsea-market",
  subsets: ["latin", "latin-ext"],
  weight: "400",
});

/**
 * The <html> document shared by both root layouts, (tr) and en: each language
 * has its own root layout so the page carries the right lang attribute.
 */
export default function RootDocument({ lang, children }: { lang: Lang; children: ReactNode }) {
  return (
    <html
      lang={lang}
      className={`${geistSans.variable} ${geistMono.variable} ${slackey.variable} ${chelseaMarket.variable} h-full antialiased bg-paper text-ink`}
    >
      <body className="min-h-full flex flex-col bg-paper text-ink">
        <SiteHeader lang={lang} />
        <main className="flex-1 w-full">{children}</main>
        <SiteFooter lang={lang} />
      </body>
    </html>
  );
}

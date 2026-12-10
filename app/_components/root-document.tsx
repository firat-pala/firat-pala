import type { ReactNode } from "react";
import { Geist, Geist_Mono, Slackey, Chelsea_Market } from "next/font/google";
import "../globals.css";
import type { Lang } from "../_i18n";
import SiteHeader from "./site-header";
import SiteFooter from "./site-footer";
import SiteBehaviors from "./site-behaviors";

// The design's fonts, served from this site. globals.css reads the variables.
// latin-ext carries ı, ş, ğ, İ: without it Turkish letters fall back to a system font.
const geist = Geist({ variable: "--font-geist", subsets: ["latin", "latin-ext"], weight: ["400", "500", "700", "900"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin", "latin-ext"], weight: "500" });
// Slackey ships Latin only: labels draw İ with TagText.
const slackey = Slackey({ variable: "--font-slackey", subsets: ["latin"], weight: "400" });
const chelsea = Chelsea_Market({ variable: "--font-chelsea", subsets: ["latin", "latin-ext"], weight: "400" });

/**
 * The <html> document shared by both root layouts, (tr) and en: each language
 * has its own root layout so the page carries the right lang attribute.
 * Each page renders its own <main>, whose class (home, cat, about) the styles key on.
 */
export default function RootDocument({ lang, children }: { lang: Lang; children: ReactNode }) {
  return (
    <html lang={lang} className={`${geist.variable} ${geistMono.variable} ${slackey.variable} ${chelsea.variable}`}>
      <body>
        <SiteHeader lang={lang} />
        {children}
        <SiteFooter lang={lang} />
        <SiteBehaviors lang={lang} />
      </body>
    </html>
  );
}

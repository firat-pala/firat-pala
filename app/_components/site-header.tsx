"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import TagText from "./tag-text";
import { basePath, href, type Lang } from "../_i18n";

// The design's tabs, left to right: yellow and red tags take turns.
const TABS = [
  { path: "/illustration", tone: "y", label: { en: "Illustration", tr: "İLLÜSTRASYON" } },
  { path: "/design", tone: "r", label: { en: "Design", tr: "TASARIM" } },
  { path: "/video", tone: "y", label: { en: "Video", tr: "VİDEO" } },
  { path: "/about", tone: "r", label: { en: "About", tr: "HAKKIMDA" } },
] as const;

const COPY = {
  en: { home: "Fırat Pala, home", menu: "Primary", other: { lang: "tr", label: "TR", name: "Türkçe" } },
  tr: { home: "Fırat Pala, ana sayfa", menu: "Ana menü", other: { lang: "en", label: "EN", name: "English" } },
} as const;

export default function SiteHeader({ lang }: { lang: Lang }) {
  const path = basePath(usePathname());
  const t = COPY[lang];
  return (
    <header className="bar blue">
      <div className="pat"></div>
      <div className="bar-in">
        <Link className="logo" href={href(lang, "/")} aria-label={t.home}>
          <img src="/img/logo.webp" width={1400} height={466} alt="Fırat Pala" fetchPriority="high" />
        </Link>
        <nav className="nav" aria-label={t.menu}>
          {TABS.map((tab) => (
            <Link
              key={tab.path}
              className={`tag ${tab.tone}`}
              href={href(lang, tab.path)}
              aria-current={path === tab.path ? "page" : undefined}
            >
              <TagText text={tab.label[lang]} />
            </Link>
          ))}
        </nav>
        {/* The same page in the other language. The two languages have separate
            root layouts, so this is a plain link and a full page load. */}
        <a
          className="lang tag y"
          href={href(t.other.lang, path)}
          hrefLang={t.other.lang}
          lang={t.other.lang}
          aria-label={t.other.name}
        >
          {t.other.label}
        </a>
      </div>
    </header>
  );
}

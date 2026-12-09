"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import TagText from "./tag-text";
import { basePath, href, type Lang } from "../_i18n";

// Side-by-side tags lean opposite ways: red +2°, yellow −2°, red +2°.
const tabs = [
  { path: "/videos", label: { tr: "VİDEOLAR", en: "VIDEOS" }, tone: "tag--red" },
  { path: "/about", label: { tr: "HAKKIMDA", en: "ABOUT" }, tone: "tag--yellow" },
  { path: "/designs", label: { tr: "TASARIMLAR", en: "DESIGNS" }, tone: "tag--red" },
];

const copy = {
  tr: { eyebrow: "Portfolyo", home: "Fırat Pala — ana sayfa", menu: "Ana menü", language: "Dil" },
  en: { eyebrow: "Portfolio", home: "Fırat Pala — home", menu: "Main menu", language: "Language" },
};

const languages: { lang: Lang; label: string; name: string }[] = [
  { lang: "tr", label: "TR", name: "Türkçe" },
  { lang: "en", label: "EN", name: "English" },
];

export default function SiteHeader({ lang }: { lang: Lang }) {
  const path = basePath(usePathname());
  const t = copy[lang];

  return (
    <header className="band-top">
      <div className="pattern" />

      {/* Each language links to the same page in the other language. The two
          languages have separate root layouts, so this is a full page load. */}
      <nav aria-label={t.language} className="lang-switch">
        {languages.map((l) => (
          <a
            key={l.lang}
            href={href(l.lang, path)}
            hrefLang={l.lang}
            lang={l.lang}
            aria-label={l.name}
            aria-current={l.lang === lang ? "true" : undefined}
            className={`tag ${l.lang === lang ? "tag--yellow" : "lang-switch__other"}`}
          >
            {l.label}
          </a>
        ))}
      </nav>

      <div
        className="relative flex flex-col items-center px-4"
        style={{ paddingTop: 36, paddingBottom: "calc(34px + var(--cut))" }}
      >
        <Link href={href(lang, "/")} className="flex flex-col items-center gap-3 no-underline" aria-label={t.home}>
          <span className="eyebrow text-[11px] text-white/80">{t.eyebrow}</span>
          <Image
            src="/firat-pala-logo.png"
            alt="Fırat Pala"
            width={1194}
            height={792}
            priority
            className="anim-float block w-auto"
            style={{ height: "clamp(84px, 7vw, 124px)" }}
          />
        </Link>

        <nav aria-label={t.menu} className="mt-[34px]">
          <ul className="flex flex-wrap justify-center gap-[clamp(14px,1.6vw,24px)]">
            {tabs.map((tab) => {
              const active = path === tab.path || path.startsWith(tab.path + "/");
              return (
                <li key={tab.path}>
                  <Link
                    href={href(lang, tab.path)}
                    aria-current={active ? "page" : undefined}
                    className={`tag ${tab.tone} ${active ? "tag--current" : ""}`}
                    style={{
                      fontSize: "clamp(18px, 1.65vw, 30px)",
                      padding: "16px clamp(18px, 2vw, 36px)",
                    }}
                  >
                    <TagText text={tab.label[lang]} />
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </header>
  );
}

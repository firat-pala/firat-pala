import type { CSSProperties } from "react";
import type { Metadata } from "next";
import TagText from "./_components/tag-text";
import { tr } from "./_content/tr";

/** Turkish lives at the root (/design), English under /en (/en/design). */
export type Lang = "tr" | "en";

export const SITE_URL = "https://firatpala.com";

/** The address of `path` (written as the Turkish one, e.g. "/design#poster") in `lang`. */
export function href(lang: Lang, path: string): string {
  if (lang === "tr") return path;
  return path === "/" ? "/en" : `/en${path}`;
}

/** The pages that exist in both languages. */
export const ROUTES = ["/", "/illustration", "/design", "/video", "/about"] as const;

/**
 * The Turkish-style path of the current page: "/en/design" -> "/design".
 * Only known pages come back; anything else (a 404 address such as
 * "//other.site") becomes "/", so links built from it stay on this site.
 */
export function basePath(pathname: string): string {
  const path = pathname === "/en" ? "/" : pathname.startsWith("/en/") ? pathname.slice(3) : pathname;
  const clean = path.length > 1 ? path.replace(/\/+$/, "") : path;
  return (ROUTES as readonly string[]).includes(clean) ? clean : "/";
}

/**
 * Category headlines fill the width at a size set per word (--fs). The
 * Turkish words are a different length, so they carry their own size.
 */
const FIT_TR: Record<string, string> = {
  illustration: "0.1508", // İllüstrasyon
  design: "0.2151", // Tasarım
  // Video is the same word in both languages: the design's size stays.
};

/**
 * What a page needs to render in one language:
 * x  — the copy: English is the key, Turkish comes from _content/tr.ts
 * h  — an internal link in this language
 * tag — a label in Slackey / Chelsea Market (draws the Turkish İ)
 * fit — the category headline's style with its per-language size
 */
export function kit(lang: Lang) {
  const x = (en: string) => (lang === "tr" ? (tr[en] ?? en) : en);
  const h = (path: string) => href(lang, path);
  const tag = (text: string) => <TagText text={lang === "tr" ? text.toLocaleUpperCase("tr-TR") : text} />;
  const fit = (page: string, style: Record<string, string>) =>
    (lang === "tr" && FIT_TR[page] ? { ...style, "--fs": FIT_TR[page] } : style) as CSSProperties;
  return { x, h, tag, fit };
}

/** Title, description and the links search engines use to pair the two languages. */
export function pageMeta(lang: Lang, path: string, title: string, description: string): Metadata {
  return {
    title,
    description,
    alternates: {
      canonical: href(lang, path),
      languages: { tr: href("tr", path), en: href("en", path), "x-default": href("tr", path) },
    },
    openGraph: {
      title,
      description,
      url: href(lang, path),
      siteName: "Fırat Pala",
      locale: lang === "tr" ? "tr_TR" : "en_US",
      alternateLocale: lang === "tr" ? "en_US" : "tr_TR",
      type: "website",
      // Set on every page: a page's openGraph replaces the layout's whole object.
      images: [{ url: "/img/share.jpg", width: 1200, height: 630, alt: "Fırat Pala" }],
    },
    twitter: { card: "summary_large_image" },
  };
}

import type { Metadata } from "next";

/** Turkish lives at the root (/about), English under /en (/en/about). */
export type Lang = "tr" | "en";

/** One piece of copy in both languages. */
export type Text = Record<Lang, string>;

export const SITE_URL = "https://firatpala.com";

/** The address of `path` (written as the Turkish one, e.g. "/about#x") in `lang`. */
export function href(lang: Lang, path: string): string {
  if (lang === "tr") return path;
  return path === "/" ? "/en" : `/en${path}`;
}

/** The pages that exist in both languages. */
export const ROUTES = ["/", "/about", "/designs", "/videos"] as const;

/**
 * The Turkish-style path of the current page: "/en/about" -> "/about".
 * Only known pages come back; anything else (a 404 address such as
 * "//other.site") becomes "/", so links built from it stay on this site.
 */
export function basePath(pathname: string): string {
  const path = pathname === "/en" ? "/" : pathname.startsWith("/en/") ? pathname.slice(3) : pathname;
  const clean = path.length > 1 ? path.replace(/\/+$/, "") : path;
  return (ROUTES as readonly string[]).includes(clean) ? clean : "/";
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
      images: [
        {
          url: "/og-image.png",
          width: 1200,
          height: 630,
          alt: lang === "tr" ? "Fırat Pala — portfolyo" : "Fırat Pala — portfolio",
        },
      ],
    },
  };
}

import type { Metadata } from "next";
import Link from "next/link";
import RootDocument from "./_components/root-document";
import Shell from "./_components/shell";
import { SITE_URL } from "./_i18n";

// Two root layouts, (tr) and en, leave no single layout to wrap a 404 in, so
// unmatched addresses get this page; it speaks both languages.
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Sayfa bulunamadı · Page not found — Fırat Pala",
  robots: { index: false },
  other: { "darkreader-lock": "true" },
};

export default function GlobalNotFound() {
  return (
    <RootDocument lang="tr">
      <Shell>
        <div className="py-16 sm:py-20 md:py-24">
          <p className="font-mono text-[11px] sm:text-xs tracking-[0.4em] text-red uppercase">404</p>
          <h1 className="mt-3 text-3xl sm:text-4xl md:text-5xl font-black tracking-tight">
            Bu <span className="mark mark--pink">kare</span> boş.
          </h1>
          <p className="mt-4 text-muted">Aradığın sayfa yok ya da taşınmış.</p>
          <Link href="/" className="link-underline mt-2 inline-block font-medium">
            Ana sayfaya dön
          </Link>

          <p lang="en" className="mt-12 text-2xl sm:text-3xl font-black tracking-tight">
            This frame is empty.
          </p>
          <p lang="en" className="mt-3 text-muted">
            The page you were looking for doesn&apos;t exist or has moved.
          </p>
          <Link lang="en" href="/en" className="link-underline mt-2 inline-block font-medium">
            Back to the home page
          </Link>
        </div>
      </Shell>
    </RootDocument>
  );
}

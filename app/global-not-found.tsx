import type { Metadata } from "next";
import Link from "next/link";
import RootDocument from "./_components/root-document";
import PageHero from "./_components/page-hero";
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
      <PageHero eyebrow="404">
        Bu <span className="mark mark--pink">kare</span> boş.
      </PageHero>
      <div className="page -mt-6 grid gap-10 pb-[clamp(104px,7vw,140px)] text-center">
        <div>
          <p className="text-muted">Aradığın sayfa yok ya da taşınmış.</p>
          <Link href="/" className="link-underline mt-2 inline-block font-medium">
            Ana sayfaya dön
          </Link>
        </div>
        <div lang="en">
          <p className="text-2xl font-black tracking-tight">This frame is empty.</p>
          <p className="mt-2 text-muted">The page you were looking for doesn&apos;t exist or has moved.</p>
          <Link href="/en" className="link-underline mt-2 inline-block font-medium">
            Back to the home page
          </Link>
        </div>
      </div>
    </RootDocument>
  );
}

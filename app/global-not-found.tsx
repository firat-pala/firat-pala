import type { Metadata } from "next";
import Link from "next/link";
import RootDocument from "./_components/root-document";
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
      <main>
        <section className="open yellow">
          <div className="pat"></div>
          <div className="open-in">
            <p className="hello">404</p>
            <h2>
              Bu <span className="mark">kare</span> boş.
            </h2>
            <p className="lead">Aradığın sayfa yok ya da taşınmış.</p>
            <h2 lang="en" style={{ marginTop: "clamp(30px,3vw,60px)" }}>
              This <span className="mark">frame</span> is empty.
            </h2>
            <p className="lead" lang="en">
              The page you were looking for doesn&apos;t exist or has moved.
            </p>
            <ul className="strips">
              <li className="s-blue">
                <Link href="/">Ana sayfa</Link>
              </li>
              <li className="s-red">
                <Link href="/en" lang="en">
                  Home page
                </Link>
              </li>
            </ul>
          </div>
        </section>
      </main>
    </RootDocument>
  );
}

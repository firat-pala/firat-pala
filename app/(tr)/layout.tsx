import type { Metadata, Viewport } from "next";
import RootDocument from "../_components/root-document";
import { meta } from "../_content/meta";
import { SITE_URL } from "../_i18n";

// Root layout of the Turkish site, served at /. The English one is app/en/layout.tsx.
export const metadata: Metadata = {
  ...meta("tr", "/"),
  // Social preview images need an absolute address.
  metadataBase: new URL(SITE_URL),
  // The palette is part of the work on show: stop Dark Reader from recolouring it.
  other: { "darkreader-lock": "true" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#005199",
};

export default function Layout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <RootDocument lang="tr">{children}</RootDocument>;
}

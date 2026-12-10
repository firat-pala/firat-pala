import type { Metadata, Viewport } from "next";
import RootDocument from "../_components/root-document";
import { meta } from "../_content/meta";
import { SITE_URL } from "../_i18n";

// Root layout of the English site, served at /en. The Turkish one is app/(tr)/layout.tsx.
export const metadata: Metadata = {
  ...meta("en", "/"),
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
  return <RootDocument lang="en">{children}</RootDocument>;
}

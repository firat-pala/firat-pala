import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Slackey, Chelsea_Market } from "next/font/google";
import "./globals.css";
import SiteHeader from "./_components/site-header";
import SiteFooter from "./_components/site-footer";

// latin-ext carries ı, ş, ğ, İ: without it Turkish letters fall back to a system font.
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin", "latin-ext"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin", "latin-ext"],
});

// Slackey ships Latin only: use it for labels without Turkish letters.
const slackey = Slackey({
  variable: "--font-slackey",
  subsets: ["latin"],
  weight: "400",
});

const chelseaMarket = Chelsea_Market({
  variable: "--font-chelsea-market",
  subsets: ["latin", "latin-ext"],
  weight: "400",
});

const description =
  "Fırat Pala — 2D illüstratör, grafik, UI ve motion tasarımcı. Logo, afiş, sosyal medya tasarımı ve video portfolyosu.";

export const metadata: Metadata = {
  // Social preview images need an absolute address.
  metadataBase: new URL("https://firatpala.com"),
  title: "Fırat Pala — 2D İllüstratör ve Tasarımcı",
  description,
  openGraph: {
    title: "Fırat Pala — Portfolyo",
    description,
    locale: "tr_TR",
    type: "website",
  },
  // The palette is part of the work on show: stop Dark Reader from recolouring it.
  other: { "darkreader-lock": "true" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="tr"
      className={`${geistSans.variable} ${geistMono.variable} ${slackey.variable} ${chelseaMarket.variable} h-full antialiased bg-paper text-ink`}
    >
      <body className="min-h-full flex flex-col bg-paper text-ink">
        <SiteHeader />
        <main className="flex-1 w-full">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}

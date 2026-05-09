import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Slackey, Chelsea_Market } from "next/font/google";
import "./globals.css";
import SiteHeader from "./_components/site-header";
import Shell from "./_components/shell";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const slackey = Slackey({
  variable: "--font-slackey",
  subsets: ["latin"],
  weight: "400",
});

const chelseaMarket = Chelsea_Market({
  variable: "--font-chelsea-market",
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = {
  title: "Fırat Pala — 2D Illustrator & Designer",
  description:
    "Portfolio of Fırat Pala — 2D Illustrator, Graphic, UI and Motion Designer based in Istanbul.",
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
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${slackey.variable} ${chelseaMarket.variable} h-full antialiased bg-paper text-ink`}
    >
      <body className="min-h-full flex flex-col bg-paper text-ink">
        <SiteHeader />
        <main className="flex-1 w-full">{children}</main>
        <footer className="border-t border-ink/10 py-8">
          <Shell>
            <p className="text-center text-xs sm:text-sm text-ink/60">
              © {new Date().getFullYear()} Fırat Pala · Istanbul, Türkiye
            </p>
          </Shell>
        </footer>
      </body>
    </html>
  );
}

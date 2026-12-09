import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  // Two root layouts, (tr) and en: app/global-not-found.tsx serves the 404 page.
  experimental: { globalNotFound: true },
};

export default nextConfig;

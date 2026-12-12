import type { NextConfig } from "next";

// Statyczny eksport: `next build` zapisuje gotową stronę w out/ (bez Node na serwerze).
// Obrazy optymalizuje scripts/obrazy.mjs przed buildem, więc wbudowana optymalizacja Next jest wyłączona.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: false,
  images: { unoptimized: true },
  poweredByHeader: false,
  // Jedna strona 404 przy kilku root layoutach (app/(pl) i app/[lang]): app/global-not-found.tsx → out/404.html.
  experimental: { globalNotFound: true },
};

export default nextConfig;

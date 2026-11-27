import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Lets a production build go to a separate folder (NEXT_DIST_DIR=.next-qa npm run build)
  // so it never clashes with a running `npm run dev`, which uses .next.
  distDir: process.env.NEXT_DIST_DIR || ".next",
  images: { formats: ["image/avif", "image/webp"] },
  async rewrites() {
    // Browsers ask for /favicon.ico by default; serve the SVG app icon instead.
    return [{ source: "/favicon.ico", destination: "/icon.svg" }];
  },
};

export default nextConfig;

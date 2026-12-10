import type { NextConfig } from "next";

// On GitHub Pages the site lives in a subfolder named after the repo.
// The deploy workflow sets BASE_PATH (for example "/public") and SITE_ORIGIN.
const basePath = process.env.BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
    NEXT_PUBLIC_SITE_ORIGIN: process.env.SITE_ORIGIN ?? "http://localhost:3000",
  },
  // The portfolio and Elbturm have separate root layouts, so the 404 page
  // has to be a global one.
  experimental: { globalNotFound: true },
};

export default nextConfig;

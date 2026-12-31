import type { NextConfig } from "next";

// BASE_PATH is set by the GitHub Pages workflow (e.g. "/portfolio").
// It stays empty for a username.github.io repo, a custom domain or Cloudflare.
const config: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath: process.env.BASE_PATH || undefined,
  images: { unoptimized: true },
};

export default config;

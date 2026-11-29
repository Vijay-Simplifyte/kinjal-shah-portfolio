
import path from "path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  // Silence the "multiple lockfiles" warning — tell Next.js the tracing
  // root is this sub-project, not the outer monorepo root.
  outputFileTracingRoot: path.join(__dirname),
};

export default nextConfig;

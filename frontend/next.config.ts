import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  basePath: "/devanagari-learning",
  assetPrefix: "/devanagari-learning/",
};

export default nextConfig;

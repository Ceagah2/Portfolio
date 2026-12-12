import type { NextConfig } from "next";
export default {
  output: "export",
  experimental: { globalNotFound: true },
  trailingSlash: true,
  images: { unoptimized: true },
  devIndicators: false,
} satisfies NextConfig;

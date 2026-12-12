import type { NextConfig } from "next";
export default {
  output: "export",
  // Only the public form access key is mapped from the original .env name.
  env: {
    NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY:
      process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY?.trim() ||
      process.env.WEB3_FORMS_API_KEY?.trim() ||
      "",
  },
  experimental: { globalNotFound: true },
  trailingSlash: true,
  images: { unoptimized: true },
  devIndicators: false,
} satisfies NextConfig;

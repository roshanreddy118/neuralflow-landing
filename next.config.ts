import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Clean production output
  output: "standalone",

  // Compress responses
  compress: true,

  // Image optimization
  images: {
    formats: ["image/avif", "image/webp"],
  },

  // Security & performance headers are handled in vercel.json
  poweredByHeader: false,
};

export default nextConfig;

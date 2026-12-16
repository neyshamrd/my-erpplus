import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  images: {
    contentDispositionType: "inline",
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "plus.unsplash.com",
      },
    ],
  },
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  // Optional SWC config avoided to prevent UNC issue
  // swc: {
  //   jsc: {
  //     baseUrl: path.resolve(__dirname),
  //   },
  // },
  partialPrefetching: true,
  async headers() {
    return [
      {
        source: "/:path*.webp",
        headers: [
          { key: "Content-Disposition", value: "inline" },
          { key: "Content-Type", value: "image/webp" },
        ],
      },
      {
        source: "/:path*.png",
        headers: [
          { key: "Content-Disposition", value: "inline" },
          { key: "Content-Type", value: "image/png" },
        ],
      },
      {
        source: "/:path*.jpg",
        headers: [
          { key: "Content-Disposition", value: "inline" },
          { key: "Content-Type", value: "image/jpeg" },
        ],
      },
      {
        source: "/:path*.jpeg",
        headers: [
          { key: "Content-Disposition", value: "inline" },
          { key: "Content-Type", value: "image/jpeg" },
        ],
      },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;

import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [360, 640, 768, 1024, 1280, 1440, 1920],
  },
  webpack: (config, { dev }) => {
    // Use memory cache in dev on Windows to prevent PackFileCacheStrategy EPERM/ENOENT rename races
    if (dev) {
      config.cache = { type: "memory" };
    }
    return config;
  },
};

export default nextConfig;
